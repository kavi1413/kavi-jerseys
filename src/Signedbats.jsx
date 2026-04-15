import React, { useContext } from "react";
import "./Signedbats.css";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Signedbats() {
  const{addToCart}=useContext(CartContext)
  const navigate=useNavigate();

  const buyproduct=(name,price)=>{
    addToCart({name,price});

   navigate("/Shopenow");
  };
  return (
    <div className="signedbats-page">

      <h2 className="page-title">CSK Signed Cricket Bats 🏏</h2>

      <div className="bats-container">

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Dhoni Bat"/>
          <h3>Mahendra Sing Dhoni Signed Bat</h3>
          <p>₹45,000</p>
          <button onClick={ () => buyproduct("Mahendra Sing Dhoni Signed Bat",45000)}>Buy Now</button>
        </div>

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Jadeja Bat"/>
          <h3>Ravindra Jadeja Signed Bat</h3>
          <p>₹30,000</p>
          <button onClick={() => buyproduct("Ravindra Jadeja Signed Bat",30000)}>Buy Now</button>
        </div>

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Raina Bat"/>
          <h3>Suresh Raina Signed Bat</h3>
          <p>₹32,000</p>
          <button onClick={() =>buyproduct("Suresh Raina Signed Bat",32000)}>Buy Now</button>
        </div>

      </div>
      <br />
       <div className="bats-container">

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Dhoni Bat"/>
          <h3>Mahendra Sing Dhoni Signed Bat</h3>
          <p>₹45,000</p>
          <button onClick={() =>buyproduct("Mahendra Sing Dhoni Signed Bat",45000)}>Buy Now</button>
        </div>

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Jadeja Bat"/>
          <h3>Ravindra Jadeja Signed Bat</h3>
          <p>₹30,000</p>
          <button onClick={() =>buyproduct("Ravindra Jadeja Signed Bat",30000)}>Buy Now</button>
        </div>

        <div className="bat-card">
          <img src="/src/assets/bat.jpeg" alt="Raina Bat"/>
          <h3>Suresh Raina Signed Bat</h3>
          <p>₹32,000</p>
          <button onClick={() =>buyproduct("Suresh Raina Signed Bat",32000)}>Buy Now</button>
        </div>

      </div>

    </div>
  );
}

export default Signedbats;