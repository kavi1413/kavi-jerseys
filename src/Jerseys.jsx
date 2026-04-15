import React, { useContext } from "react";
import "./Jerseys.css";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Jerseys() {

const { addToCart } = useContext(CartContext);
const navigate = useNavigate();

const buyProduct = (name, price) => {

addToCart({
name: name,
price: price
});

navigate("/Shopenow");

};

  return (
    <div className="jersey-container">
      <h1 className="title">CSK Jerseys 🏏💛</h1>

      <div className="jersey-grid">

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 1" />
          <h3>CSK 2023 Jersey</h3>
          <p>₹1499</p>
          <button onClick={()=>buyProduct("CSK 2023 Jersey",1499)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 2" />
          <h3>CSK Retro Jersey</h3>
          <p>₹1799</p>
          <button onClick={()=>buyProduct("CSK Retro Jersey",1799)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 3" />
          <h3>Signed Jersey</h3>
          <p>₹4999</p>
          <button onClick={()=>buyProduct("Signed Jersey",4999)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 4" />
          <h3>Limited Jersey</h3>
          <p>₹4999</p>
          <button onClick={()=>buyProduct("Limited Edition Jersey",4999)}>
            Buy Now
          </button>
        </div>

      </div>

      <br />
      <br />

      <div className="jersey-grid">

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 5" />
          <h3>CSK Fan Jersey</h3>
          <p>₹1499</p>
          <button onClick={()=>buyProduct("CSK Fan Jersey",1499)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 6" />
          <h3>CSK Special Jersey</h3>
          <p>₹1799</p>
          <button onClick={()=>buyProduct("CSK Special Jersey",1799)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 7" />
          <h3>Signed Jersey</h3>
          <p>₹4999</p>
          <button onClick={()=>buyProduct("Signed Collector Jersey",4999)}>
            Buy Now
          </button>
        </div>

        <div className="card">
          <img src="/src/assets/csk2.jpg" alt="Jersey 8" />
          <h3>CSK Premium Jersey</h3>
          <p>₹4999</p>
          <button onClick={()=>buyProduct("CSK Premium Jersey",4999)}>
            Buy Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Jerseys;