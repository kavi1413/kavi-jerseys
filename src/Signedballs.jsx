import React, { useContext } from "react";
import "./Signedballs.css";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Signedballs() {
const{addToCart}=useContext(CartContext)
const navigate=useNavigate();

const buyproduct=(name,price)=>{
  addToCart({name,price});

  navigate("/Shopenow");
}
  return (
    <div className="signedballs-page">

      <h2 className="page-title">CSK Signed Cricket Balls 🏏</h2>

      <div className="balls-container">

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Dhoni Ball"/>
          <h3>Mahendra Sing Dhoni Signed Ball</h3>
          <p>₹12,000</p>
          <button onClick={() =>buyproduct("Mahendra Sing Dhoni Signed Ball",12000)}>Buy Now</button>
        </div>

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Jadeja Ball"/>
          <h3>Ravindra Jadeja Signed Ball</h3>
          <p>₹8,500</p>
          <button onClick={() =>buyproduct("Ravindra Jadeja Signed Ball",8500)}>Buy Now</button>
        </div>

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Raina Ball"/>
          <h3>Suresh Raina Signed Ball</h3>
          <p>₹9,000</p>
          <button onClick={() =>buyproduct("Suresh Raina Signed Ball",9000)}>Buy Now</button>
        </div>

      </div>
      <br />
       <div className="balls-container">

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Dhoni Ball"/>
          <h3>Mahendra Sing Dhoni Signed Ball</h3>
          <p>₹12,000</p>
          <button onClick={() =>buyproduct("Mahendra Sing Dhoni Signed Ball",12000)}>Buy Now</button>
        </div>

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Jadeja Ball"/>
          <h3>Ravindra Jadeja Signed Ball</h3>
          <p>₹8,500</p>
          <button onClick={() =>buyproduct("Ravindra Jadeja Signed Ball",8500)}>Buy Now</button>
        </div>

        <div className="ball-card">
          <img src="/src/assets/balls.jpeg" alt="Raina Ball"/>
          <h3>Suresh Raina Signed Ball</h3>
          <p>₹9,000</p>
          <button onClick={() =>buyproduct("Suresh Raina Signed Ball",9000)}>Buy Now</button>
        </div>

      </div>

    </div>
  );
}

export default Signedballs;