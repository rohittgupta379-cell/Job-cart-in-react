import React from "react";
import JobCard from "./components/Jobcart";

const App = () => {
  return (
    <div className="container">
      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/5968/5968764.png"
        time="30 days ago"
        company="Facebook"
        role="Graphic Designer"
        type="Part-Time"
        schedule="Flexible"
        salary="$150k - 220k"
        location="Kochi, India"
      />

      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
        time="10 days ago"
        company="Amazon"
        role="UI/UX Designer"
        type="Full-Time"
        schedule="Remote"
        salary="$120/hr"
        location="Mumbai, India"
      />

      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/5969/5969044.png"
        time="5 days ago"
        company="Microsoft"
        role="Frontend Developer"
        type="Full-Time"
        schedule="Hybrid"
        salary="$140k - $200k"
        location="Bengaluru, India"
      />

      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/732/732221.png"
        time="2 days ago"
        company="Adobe"
        role="React Developer"
        type="Internship"
        schedule="On-Site"
        salary="$80k - $100k"
        location="Hyderabad, India"
      />

      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
        time="5 days ago"
        company="Netflix"
        role="UI/UX Designer"
        type="Half-Time"
        schedule="Remote"
        salary="$120k - $180k"
        location="Mumbai, India"
      />

      <JobCard
        logo="https://cdn-icons-png.flaticon.com/512/831/831276.png"
        time="6 days ago"
        company="Apple"
        role="Frontend Developer"
        type="Contract"
        schedule="Hybrid"
        salary="$200k"
        location="Delhi, India"
      />
    </div>
  );
};

export default App;
