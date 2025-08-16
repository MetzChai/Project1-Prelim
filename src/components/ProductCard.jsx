import React from "react";
import "../styles/ProductCard.css"; 

export default function ProductCard({ image, name, price, description }) {
  const handleBuy = () => {
    console.log(`You clicked Buy Now on: ${name}`);
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-price">₱{price}</p>
      <p className="product-description">{description}</p>
      <button className="buy-button" onClick={handleBuy}>
        Buy Now
      </button>
    </div>
  );
}
