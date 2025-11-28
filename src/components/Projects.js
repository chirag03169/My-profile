import React from "react";
import LazyImage from "./LazyImage";

const Projects = () => {
  return (
    <section className="section">
      <h2>Projects</h2>

      <div className="project-card">
        <LazyImage
          src="/images/project1.png"
          alt="Project 1"
          className="project-img"
        />
        <h3>Fruit Disease Detection App</h3>
        <p>Uses YOLOv5 + EfficientNet to detect fruit diseases from images.</p>
      </div>

      <div className="project-card">
        <LazyImage
          src="/images/project2.png"
          alt="Project 2"
          className="project-img"
        />
        <h3>Employee Management System</h3>
        <p>Full-stack system using Angular + .NET + MS SQL.</p>
      </div>
    </section>
  );
};

export default Projects;
