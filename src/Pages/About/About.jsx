import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      
      <h1 className="about-title">
        About This Project
      </h1>

      <p className="about-text">
        This project is a Minecraft-inspired web application built to demonstrate
        my frontend development skills using modern React tools.
      </p>

      <div className="about-section">
        <h2>🧱 What is this project?</h2>
        <p>
          It is a shop-style website inspired by Minecraft UI, including inventory,
          cart system, and minimal game-like atmosphere.
        </p>
      </div>

      <div className="about-section">
        <h2>⚒️ Technologies Used</h2>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>Zustand (State Management)</li>
          <li>LocalStorage (Persist)</li>
          <li>Pure CSS</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>📚 What I Learned</h2>
        <ul>
          <li>Global state management with Zustand</li>
          <li>Component-based architecture</li>
          <li>Conditional rendering</li>
          <li>Clean project structure</li>
        </ul>
      </div>

      <p className="about-quote">
        “Just like in Minecraft, every project starts with one block.”
      </p>

    </div>
  );
};

export default About;
