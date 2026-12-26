
const readline = require("readline");
const bcrypt = require("bcryptjs");
const db = require("./db");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function createAdmin() {
  try {
    console.log("\n===== CREATE ADMIN ACCOUNT =====\n");

    const name = await ask("Admin Name: ");
    const username = await ask("Admin Username: ");
    const email = await ask("Admin Email: ");
    const password = await ask("Admin Password: ");

    if (!name || !username || !email || !password) {
      console.log("All fields are required.");
      return;
    }

    if (password.length < 8) {
      console.log("Password must be at least 8 characters.");
      return;
    }

    db.query(
      "SELECT COUNT(*) AS total FROM users WHERE role = 'admin'",
      async (err, results) => {
        if (err) {
          console.log("Database error:", err.message);
          rl.close();
          return;
        }

        if (results[0].total >= 2) {
          console.log("Maximum 2 Admin accounts are allowed.");
          rl.close();
          return;
        }

        try {
          const hashedPassword = await bcrypt.hash(password, 10);

          const sql = `
            INSERT INTO users (name, username, email, password, role)
            VALUES (?, ?, ?, ?, 'admin')
          `;

          db.query(
            sql,
            [name, username, email, hashedPassword],
            (insertErr) => {
              if (insertErr) {
                console.log("Admin creation failed:", insertErr.message);
              } else {
                console.log("\nAdmin account created successfully!");
              }

              rl.close();
            }
          );
        } catch (error) {
          console.log("Error:", error.message);
          rl.close();
        }
      }
    );
  } catch (error) {
    console.log("Error:", error.message);
    rl.close();
  }
}

createAdmin();
