import React from "react";
import LazyImage from "./LazyImage";

const About = () => {
  return (
    <section className="section">
      <h2>About Me</h2>

      <LazyImage
        src="/images/profile.jpg"
        alt="Profile"
        className="profile-img"
      />

      <p>
        Hi, I'm Chirag Rane ,Graudte in — a passionate full-stack developer currently working
        with Java, .NET, React, and machine learning-based projects.
      </p>
    </section>
  );
};

export default About;
