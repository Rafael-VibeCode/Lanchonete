import React from 'react';

export default function ProdutosCard({ product }) {
  return (
    <div className="urban-card">
      <div className="card-image-container">
        {/* Se a imagem falhar, o CSS segura o tamanho */}
        <img src={product.image} alt={product.name} />
        {product.promotion && <span className="promo-badge">PROMO</span>}
      </div>
      
      <div className="card-body">
        <div>
          <span className="category-tag">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        
        <div className="card-footer">
          <div className="price-tag">
            <small>R$</small>
            <span>{product.price.toFixed(2)}</span>
          </div>
          <button className="order-btn">ADICIONAR</button>
        </div>
      </div>
    </div>
  );
}