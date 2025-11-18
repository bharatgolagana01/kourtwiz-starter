// src/layout/TopToolbar.tsx
import React from "react";
import "./layout.css";

export const TopToolbar: React.FC = () => {
  return (
    <header className="top-toolbar">
      <div className="top-toolbar-left">
   
      </div>

      <nav className="top-nav">
        <button className="nav-link active">Home</button>
        <button className="nav-link">About Us</button>
        <button className="nav-link">Clubs</button>
        <button className="nav-link">Pricing</button>
        <button className="nav-link">Services</button>
      </nav>

      <div className="top-toolbar-right">
        <div className="user-avatar">
          {/* Replace with user image */}
          <span>BG</span>
        </div>
      </div>
    </header>
  );
};
