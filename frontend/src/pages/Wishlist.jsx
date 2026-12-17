import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatImgSrc } from '../utils/api.js';

export default function Wishlist({ wishlist, onToggleWishlist, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <div className="catalog-page">
      <div className="catalog-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span className="current">Wishlist</span>
      </div>

      <h2 className="catalog-title" style={{ marginBottom: '20px' }}>My Wishlist ({wishlist.length})</h2>

      {wishlist.length === 0 ? (
        <div className="page-empty-card">
          <p>Your wishlist is currently empty.</p>
          <Link to="/" className="btn-primary-link">
            Discover Footwear
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(product => {
            const imgSrc = formatImgSrc(product.image);

            return (
              <div className="home-product-card" key={product._id || product.id}>
                <button
                  type="button"
                  className="home-wishlist-btn active"
                  onClick={() => onToggleWishlist(product)}
                  title="Remove from wishlist"
                >
                  ❤️
                </button>

                <div className="card-img-wrapper" onClick={() => navigate(`/product/${product.id}`)}>
                  <img
                    src={imgSrc}
                    alt={product.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = '/images/banners/mens one.webp'; }}
                    loading="lazy"
                  />
                </div>

                <div className="card-content" onClick={() => navigate(`/product/${product.id}`)}>
                  <h4 className="card-title">{product.name}</h4>
                  <div className="price-row">
                    <span className="current-price">₹{product.price}</span>
                  </div>
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="add-cart-btn"
                    onClick={() => onAddToCart(product)}
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
