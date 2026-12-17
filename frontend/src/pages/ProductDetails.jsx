import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById, formatImgSrc } from '../utils/api.js';

export default function ProductDetails({ onAddToCart, onToggleWishlist, wishlist = [] }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('8');
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getProductById(id)
      .then(item => {
        if (isMounted) {
          setProduct(item || null);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error("Error fetching product details:", err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="page-loading-state">
        <div className="spinner"></div>
        <div>Loading footwear details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-empty-card">
        <h2>Product Not Found</h2>
        <p>The product you are looking for is currently unavailable or does not exist.</p>
        <Link to="/" className="btn-primary-link">
          Back to Home
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const imgSrc = formatImgSrc(product.image);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, quantity);
    setAddedMessage('✓ Added to cart successfully!');
    setTimeout(() => setAddedMessage(''), 3000);
  };

  return (
    <div className="product-details-page">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="back-nav-btn"
      >
        &larr; Back
      </button>

      <div className="product-details-card">
        <div className="product-details-media">
          <img
            src={imgSrc}
            alt={product.name}
            onError={(e) => { e.target.onerror = null; e.target.src = '/images/banners/mens one.webp'; }}
          />
        </div>

        <div className="product-details-body">
          <div>
            <span className="product-details-category">
              {product.category} Footwear
            </span>
            <h1 className="product-details-title">{product.name}</h1>
            <p className="product-details-price">₹{product.price}</p>
            <p className="product-details-desc">{product.description}</p>

            {/* Size Selector */}
            <div className="product-option-group">
              <label className="product-option-label">Select Size (UK):</label>
              <div className="size-selector-grid">
                {['6', '7', '8', '9', '10', '11'].map(size => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-option-btn ${selectedSize === size ? 'active' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="product-qty-row">
              <label className="product-option-label">Quantity:</label>
              <div className="cart-qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="cart-qty-btn"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="cart-qty-val">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="cart-qty-btn"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {addedMessage && (
            <div className="added-cart-banner">
              {addedMessage}
            </div>
          )}

          <div className="product-details-actions">
            <button
              type="button"
              onClick={handleAddToCart}
              className="product-add-btn"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              className="product-wish-btn"
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              {isWishlisted ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
