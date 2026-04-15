import React from "react";
import "./Aboutus.css";

function Aboutus() {
  return (
    <div className="about-container">

      <h1 className="about-title">About CSK Memorabilia 💛</h1>

      {/* Image Section */}
      <div className="about-image">
        <img src="/src/assets/chepak.jpg" alt="CSK Memorabilia"/>
      </div>

      <p className="about-text">
        Welcome to <strong>CSK Memorabilia</strong>, the ultimate destination
        for Chennai Super Kings fans. Our website offers exclusive cricket
        collectibles including signed bats, signed balls, and official CSK
        jerseys from legendary players.
      </p>

      <p className="about-text">
        We created this platform for true CSK supporters who want to own a
        piece of their favourite team's history. Every product represents
        unforgettable moments from the IPL and the legacy of Chennai
        Super Kings.
      </p>

      <p className="about-text">
        Whether you are a passionate collector or a die-hard fan, CSK
        Memorabilia helps you celebrate the spirit of the Yellow Army.
      </p>

      <div className="about-highlight">
        <h3>Why Choose Us?</h3>
        <ul>
          <li>🏏 Authentic CSK Signed Memorabilia</li>
          <li>💛 Trusted Store for Cricket Fans</li>
          <li>🚚 Safe Packaging & Delivery</li>
          <li>⭐ Exclusive Limited Edition Items</li>
        </ul>
      </div>

    </div>
  );
}

export default Aboutus;