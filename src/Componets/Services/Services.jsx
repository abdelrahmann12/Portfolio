import {
  FaNodeJs,
  FaHtml5,
  FaNode,
  FaReact,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaPlug
} from "react-icons/fa";



import { SiAngular, SiMongodb, SiTypescript, SiExpress } from "react-icons/si";

import "./Services.css";
export default function Services() {
  return (
    <div className="Services">
      <div className="title">
        {/* <p>What I Offer</p> */}
        <h3>My Services</h3>
      </div>
      <div className="services-cards">
        <div className="service-card">
          <div className="logo">
            <FaReact size={40} color="#61DAFB" />
          </div>
          <div className="info">
            <h2>Frontend Development</h2>
            <p>
              Building dynamic, responsive, and high-performance user interfaces
              using React js framework and modern frontend technologies.
            </p>
          </div>
          <ul>
            <li>React js Applications</li>
            <li>Responsive UI with Bootstrap</li>
            <li>TypeScript Development</li>
          </ul>
        </div>

        <div className="service-card">
          <div className="logo">
            <FaNodeJs size={40} color="#339933" /> {/* Node Green */}
          </div>
          <div className="info">
            <h2>Backend Development</h2>
            <p>
              Developing efficient, scalable, and secure backend systems with
              Node.js and Express.js.
            </p>
          </div>
          <ul>
            <li>Node.js / Express.js APIs</li>
            <li>RESTful API Design</li>
            <li>Authentication & Security</li>
          </ul>
        </div>

        <div className="service-card">
          <div className="logo">
            <FaServer size={40} color="#4B5563" /> {/* Neutral Gray */}
          </div>
          <div className="info">
            <h2>Full-Stack Web Apps</h2>
            <p>End-to-end web application development using the MEAN stack.</p>
          </div>
          <ul>
            <li>MEAN Stack Applications</li>
            <li>MongoDB Database Design</li>
            <li>Full Project Lifecycle</li>
          </ul>
        </div>

        <div className="service-card">
          <div className="logo">
            <FaDatabase size={40} color="#4DB33D" /> {/* Mongo Green */}
          </div>
          <div className="info">
            <h2>Database Management</h2>
            <p>Designing and managing efficient database schemas.</p>
          </div>
          <ul>
            <li>MongoDB / SQL Databases</li>
            <li>Schema Design & Optimization</li>
            <li>Data Modeling</li>
          </ul>
        </div>

        <div className="service-card">
          <div className="logo">
            <FaPlug size={40} color="#F59E0B" />
          </div>
          <div className="info">
            <h2>API Development</h2>
            <p>Designing and building well-structured RESTful APIs.</p>
          </div>
          <ul>
            <li>RESTful API Architecture</li>
            <li>TypeScript APIs</li>
            <li>Third-Party Integrations</li>
          </ul>
        </div>

        <div className="service-card">
          <div className="logo">
            <FaMobileAlt size={40} color="#2563EB" /> {/* Blue */}
          </div>
          <div className="info">
            <h2>Responsive Design</h2>
            <p>Ensuring every website works flawlessly on all devices.</p>
          </div>
          <ul>
            <li>Mobile-First Approach</li>
            <li>Bootstrap / CSS3 Layouts</li>
            <li>Cross-Browser Compatibility</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
