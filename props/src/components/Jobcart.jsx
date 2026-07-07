import React from "react";
import { Bookmark } from "lucide-react";

const JobCard = ({
  logo,
  time,
  company,
  role,
  type,
  schedule,
  salary,
  location,
}) => {
  return (
    <div className="job-card">
      <div className="card-header">
        <img
          src={logo}
          alt={company}
          className="logo"
        />

        <button className="save-btn">
          Save <Bookmark size={18} />
        </button>
      </div>

      <p className="time">{time}</p>

      <h3>{company}</h3>

      <h2>{role}</h2>

      <div className="tags">
        <span>{type}</span>
        <span>{schedule}</span>
      </div>

      <div className="bottom">
        <div>
          <h3>{salary}</h3>
          <small>{location}</small>
        </div>

        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
};

export default JobCard;