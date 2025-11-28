import React from "react";

const Resume = () => {
  return (
    <section className="section">
      <h2>Resume</h2>
      <a
        href="/resume.pdf"
        download
        className="resume-btn"
      >
        Download My Resume
      </a>
    </section>
  );
};

export default Resume;
