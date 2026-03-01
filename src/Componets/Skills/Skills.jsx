import React from "react";
import "./Skills.css";

export default function Skills() {
  return (
    <div className="Skill">
      <div className="title">
        <h2>Skills & Technologies</h2>
        <p>
          The tools and technologies I use to design and build modern web
          applications.
        </p>
      </div>
      <div className="skills flex">
        <div className="html skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
            alt="Html icon"
            width="40"
          />
          <h3>HTML5</h3>
          <p>Semantic, accessible markup and well-structured layouts.</p>
        </div>
        <div className="css skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
            alt="CSS3 icon"
            width="40"
          />
          <h3>CSS3</h3>
          <p>Responsive design, Flexbox, Grid, animations, and theming.</p>
        </div>
        <div className="javascribt skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
            alt="JavaScript logo"
            className="skill-icon"
            width="40"
          ></img>
          <h3>JavaScript</h3>
          <p>Interactive UIs, DOM manipulation, and client-side logic.</p>
        </div>
        <div className="skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            alt="React logo"
            className="skill-icon"
            width="40"
          ></img>
          <h3>React</h3>
          <p>Component-based architecture and modern SPA development.</p>
        </div>
        <div className="skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"
            alt="Tailwind CSS logo"
            className="skill-icon"
            width="40"
          ></img>
          <h3>Tailwind CSS</h3>
          <p>Utility-first styling for fast, consistent UI development.</p>
        </div>
        <div className="skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
            alt="Bootstrap logo"
            className="skill-icon"
            width="40"
          ></img>
          <h3>Bootstrap</h3>
          <p>Responsive layouts and components for rapid prototyping.</p>
        </div>
        <div className="skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
            alt="TypeScript logo"
            className="skill-icon"
            width="40"
          ></img>
          <h3>TypeScript</h3>
          <p>Typed JavaScript for safer, more maintainable code.</p>
        </div>
        <div className="skill-card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
            alt="Node.js logo"
            width="40"
          />
          <h3>Node JS</h3>
          <p>
            Server-side JavaScript runtime for building scalable, fast backend
            applications.
          </p>
        </div>
      </div>
    </div>
  );
}
