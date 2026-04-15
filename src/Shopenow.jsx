import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import "./Shopenow.css";

function Shopenow() {
  const { cart, setCart } = useContext(CartContext);
  const totalAmount = cart.reduce((total, item) => {
  return total + item.price * item.qty;
}, 0);

  const increase = (index) => {
    const newCart = [...cart];
    newCart[index].qty++;
    setCart(newCart);
  };

  const decrease = (index) => {
    const newCart = [...cart];
    if (newCart[index].qty > 1) {
      newCart[index].qty--;
    }
    setCart(newCart);
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };
  const handlePurchase = () => {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  alert("Order placed successfully 🎉");
  setCart([]);
};

  return (
    <div className="cart-container">
      <h1 className="cart-title">SHOP NOW 🛒</h1>

      {cart.length === 0 && <p>Your cart is empty 😔</p>}

      <div className="cart-grid">
        {cart.map((item, index) => (
          <div className="cart-card" key={index}>
            <img src={item.img} alt={item.name} className="cart-img" />
            <h3>{item.name}</h3>
            <p>Price ₹{item.price}</p>

            <div className="qty-box">
              <button className="qty-btn" onClick={() => decrease(index)}>
                -
              </button>
              <span className="qty-number">{item.qty}</span>
              <button className="qty-btn" onClick={() => increase(index)}>
                +
              </button>
            </div>

            <p>Total ₹{item.price * item.qty}</p>
            <button className="remove-btn" onClick={() => removeItem(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="checkout-box">
  <h2 id="total">Total Amount: ₹{totalAmount}</h2>

  <select className="payment-option">
    <option>Online Payment</option>
    <option>Cash on Delivery</option>
  </select>

  <button className="purchase-btn" onClick={handlePurchase}>
    Purchase Now
  </button>
</div>
    </div>
  );
}

export default Shopenow;