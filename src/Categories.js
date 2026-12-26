
import React from "react";
import "./Categories.css";

const categories = [
  { name: "IT & Software", icon: "💻", description: "Developer, Programmer, Web Designer" },
  { name: "Data Entry", icon: "📊", description: "Data Entry, Computer Operator" },
  { name: "Customer Support", icon: "📞", description: "Telecaller, Customer Care" },
  { name: "Office & Admin", icon: "🏢", description: "Receptionist, Office Assistant" },
  { name: "Sales & Marketing", icon: "📢", description: "Sales, Marketing Executive" },
  { name: "Design & Creative", icon: "🎨", description: "Graphic Designer, UI Designer" },
  { name: "Finance & Accounting", icon: "💰", description: "Accountant, Finance Executive" },
  { name: "Education & Training", icon: "📚", description: "Teacher, Trainer, Tutor" }
];

function Categories({ onSelectCategory, onGoHome }) {
  return (
    <div className="categories-page">
      <nav className="categories-nav">
        <h2>LocalJobs</h2>
        <button onClick={onGoHome}>← Back to Home</button>
      </nav>

      <div className="categories-heading">
        <h1>Explore All Categories</h1>
        <p>Choose your preferred field and find the right job for you.</p>
      </div>

      <div className="all-categories-grid">
        {categories.map((category) => (
          <div
            className="category-card"
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
          >
            <span className="category-icon">{category.icon}</span>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
            <span className="explore-link">Explore Jobs →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
