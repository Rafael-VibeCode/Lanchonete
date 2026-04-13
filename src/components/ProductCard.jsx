import React from "react";
import "./ProductCard.css"; // Este é o import que estava dando erro!

const ProductCard = ({ product }) => {
  return (
    <article className="urban-card">
      <div className="card-image-container">
        <img src={product.image} alt={product.name} />
        <div className="category-overlay">{product.category}</div>
      </div>

      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        
        <div className="card-footer">
          <div className="price-tag">
            <small>R$</small>
            <span>{product.price.toFixed(2)}</span>
          </div>
          <button className="order-btn">Adicionar</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;