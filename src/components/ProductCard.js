import React from "react";
import "./ProductCard.css";

function ProductCard({ img, title, price, oldPrice, rating }) {
  return (
    <div className="product-card">
      <img src={img} alt="" />
      <h3>{title}</h3>

      <div className="price-section">
        <span className="new-price">₹ {price}</span>
        {oldPrice && <span className="old-price">₹ {oldPrice}</span>}
      </div>

      <p className="rating">{rating} ★</p>
      <button>Add to cart</button>
    </div>
  );
}

export default ProductCard;
