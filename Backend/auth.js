const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("./db");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const router = express.Router();
// Verify Login Token
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  const token = authHeader && authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  }
  catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}

// Allow Only Admin
function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access only"
    });
  }

  next();
}
// Resume Upload Setup

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + ".pdf";
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,

  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },

  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

// User Signup API
router.post("/signup", async (req, res) => {
  try {
    const {
      name,
      username,
      email,
      password,
      role,
      companyName,
      companyEmail,
      designation,
      website,
      businessId,
      phone,
      address
    } = req.body;

    if (!name || !username || !email || !password || !role) {
      return res.status(400).json({
        message: "All required fields must be filled"
      });
    }

    if (!["employer", "user"].includes(role)) {
      return res.status(403).json({
        message: "Invalid signup role"
      });
    }

    // Employer details validation
    if (role === "employer") {
      if (
        !companyName ||
        !companyEmail ||
        !designation ||
        !businessId ||
        !phone ||
        !address
      ) {
        return res.status(400).json({
          message: "Please fill all employer and company details"
        });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userSql = `
      INSERT INTO users (name, username, email, password, role)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      userSql,
      [name, username, email, hashedPassword, role],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              message: "Username or email already exists"
            });
          }

          return res.status(500).json({
            message: "Signup failed"
          });
        }

        const userId = result.insertId;

        // Job Seeker Signup
        if (role === "user") {
          return res.status(201).json({
            message: "Job Seeker signup successful",
            userId
          });
        }

        // Employer Company Details
        const employerSql = `
          INSERT INTO employer_profiles
          (user_id, company_name, company_email, designation,
           website, business_id, phone, address)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
          employerSql,
          [
            userId,
            companyName,
            companyEmail,
            designation,
            website || null,
            businessId,
            phone,
            address
          ],
          (employerErr) => {
            if (employerErr) {
              // Remove incomplete employer account
              return db.query(
                "DELETE FROM users WHERE id = ?",
                [userId],
                () => {
                  return res.status(500).json({
                    message: "Employer registration failed. Please try again."
                  });
                }
              );
            }

            return res.status(201).json({
              message: "Employer registration submitted! Waiting for Admin approval.",
              userId,
              approvalStatus: "pending"
            });
          }
        );
      }
    );
  }
  catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

// User Login API
router.post("/login", (req, res) => {
  const { username, password, expectedRole } = req.body;
  if (!["user", "employer", "admin"].includes(expectedRole)) {
    return res.status(400).json({
      message: "Please select a valid login type."
    });
  }

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required"
    });
  }

  const sql = `
    SELECT * FROM users
    WHERE username = ? OR email = ?
  `;

  db.query(sql, [username.trim(), username.trim()], async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        code: "USER_NOT_FOUND",
        message: "User not found. Please sign up."
      });
    }

    const user = results[0];

    // Check login role
    if (user.role !== expectedRole) {
      return res.status(403).json({
        message: "This account cannot login from this portal."
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        code: "INVALID_PASSWORD",
        message: "Password is incorrect."
      });
    }

    // Check employer approval
    if (user.role === "employer") {
      const approvalSql = `
        SELECT approval_status
        FROM employer_profiles
        WHERE user_id = ?
      `;

      return db.query(approvalSql, [user.id], (approvalErr, approvalResults) => {
        if (approvalErr) {
          return res.status(500).json({
            message: "Approval status check failed"
          });
        }

        if (approvalResults.length === 0) {
          return res.status(403).json({
            message: "Employer profile not found."
          });
        }

        if (approvalResults[0].approval_status !== "approved") {
          return res.status(403).json({
            approvalStatus: approvalResults[0].approval_status,
            message: approvalResults[0].approval_status === "rejected"
              ? "Your employer registration was rejected."
              : "Your account is waiting for Admin approval."
          });
        }

        return res.json({
          message: "Login successful",
          token: jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
          ),
          user: {
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            role: user.role
          }
        });
      });
    }

    res.json({
      message: "Login successful",

      token: jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      ),

      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  });
});
// Get User Profile API
router.get("/profile/:id", (req, res) => {
  console.log("PROFILE GET API CALLED:", req.params.id);
  const userId = req.params.id;

  const sql = `
    SELECT id, name, username, email, phone, address, education, skills, resume
    FROM users
    WHERE id = ?
`;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(results[0]);
  });
});


// Update User Profile API
router.put("/profile/:id", (req, res) => {
  const userId = req.params.id;

  const { name, phone, address, education, skills } = req.body;

  if (!name || !phone || !address || !education || !skills) {
    return res.status(400).json({
      message: "Please fill all profile fields"
    });
  }

  const sql = `
        UPDATE users
        SET name = ?, phone = ?, address = ?, education = ?, skills = ?
        WHERE id = ?
    `;

  db.query(
    sql,
    [name, phone, address, education, skills, userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Profile update failed"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      res.json({
        message: "Profile updated successfully"
      });
    }
  );
});

// Resume Upload API

router.post("/resume/:id", upload.single("resume"), (req, res) => {

  const userId = req.params.id;

  if (!req.file) {
    return res.status(400).json({
      message: "Please select a PDF resume"
    });
  }

  const resumeName = req.file.filename;

  const sql = "UPDATE users SET resume = ? WHERE id = ?";

  db.query(sql, [resumeName, userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Resume upload failed"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Resume uploaded successfully",
      resume: resumeName
    });

  });

});
console.log(
  "AUTH ROUTES:",
  router.stack.map(r =>
    `${Object.keys(r.route.methods).join(",")} ${r.route.path}`
  )
);
// Get Pending Employers API
router.get("/pending-employers", verifyToken, requireAdmin, (req, res) => {

  const sql = `
    SELECT
      u.id AS user_id,
      u.name,
      u.username,
      u.email,
      ep.id AS employer_id,
      ep.company_name,
      ep.company_email,
      ep.designation,
      ep.website,
      ep.business_id,
      ep.phone,
      ep.address,
      ep.approval_status,
      ep.created_at
    FROM employer_profiles ep
    JOIN users u ON ep.user_id = u.id
    WHERE ep.approval_status = 'pending'
    ORDER BY ep.created_at DESC
  `;

  db.query(sql, (err, results) => {

    if (err) {
      return res.status(500).json({
        message: "Failed to load employer requests"
      });
    }

    res.json(results);

  });
});
// Approve / Reject Employer API
router.put("/update-employer-status/:id", verifyToken, requireAdmin, (req, res) => {

  const employerId = req.params.id;
  const { status } = req.body;

  if (!["approved", "rejected"].includes(status)) {
    return res.status(400).json({
      message: "Invalid approval status"
    });
  }

  const sql = `
    UPDATE employer_profiles
    SET approval_status = ?
    WHERE id = ?
  `;

  db.query(sql, [status, employerId], (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Status update failed"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Employer not found"
      });
    }

    res.json({
      message: status === "approved"
        ? "Employer approved successfully!"
        : "Employer rejected successfully!",
      status
    });

  });
});
module.exports = router;