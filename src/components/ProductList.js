import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import './ProductList.css'; // Fichier CSS associé

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Chargement...</div>;
  if (error) return <div className="error">Erreur : {error}</div>;

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          {product.image && (
            <img src={product.image} alt={product.title} className="product-image" />
          )}
          <h3 className="product-title">
            {product.title.length > 40 ? product.title.substring(0, 40) + '…' : product.title}
          </h3>
          <p className="product-description">
            {product.description
              ? product.description.substring(0, 80) + '…'
              : 'Aucune description'}
          </p>
          {product.price && (
            <div className="product-price">{product.price.toFixed(2)} €</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ProductList;