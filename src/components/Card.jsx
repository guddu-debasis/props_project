import React from "react";


const Card = ({ logo, company, posted, title, tags, salary, location, isSaved }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div className="logo-container">
          <img src={logo} alt={company} />
        </div>
        <div className="save-container">
          <span>{isSaved ? "Saved" : "Save"}</span>
          {/* Using a simple emoji if you don't have FontAwesome installed yet */}
          <span>{isSaved ? "🔖" : "📑"}</span>
        </div>
      </div>

      <div className="card-body">
        <div className="company-info">
          <span className="company-name">{company}</span>
          <span className="posted">{posted}</span>
        </div>
        <h2 className="job-title">{title}</h2>
        <div className="tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <div className="salary-group">
          <h3 className="salary">{salary}</h3>
          <p className="location">{location}</p>
        </div>
        <button className="apply-btn">Apply now</button>
      </div>
    </div>
  );
};

export default Card;
