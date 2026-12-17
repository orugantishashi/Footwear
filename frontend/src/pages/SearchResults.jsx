import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { searchProducts, formatImgSrc } from '../utils/api.js';

export default function SearchResults({ onAddToCart, onToggleWishlist, wishlist = [] }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const isAiSearch = searchParams.get('ai') === 'true';

  const [products, setProducts] = useState([]);
  const [aiExplanation, setAiExplanation] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setAiExplanation('');

    searchProducts(query, isAiSearch)
      .then(result => {
        if (isMounted) {
          setProducts(result.products || []);
          if (result.aiExplanation) {
            setAiExplanation(result.aiExplanation);
          }
          setLoading(false);
        }
      })
      .catch(err => {
        console.error("Error performing search:", err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [query, isAiSearch]);

  return (
    <div className="catalog-page">
      <div className="search-header">
        <div className="catalog-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span className="current">Search</span>
        </div>

        <h2 className="catalog-title">
          {isAiSearch ? '✨ AI Smart Search' : 'Search Results'} {query ? `for "${query}"` : ''}
        </h2>

        {isAiSearch && aiExplanation && (
          <div className="ai-explanation-pill">
            {aiExplanation}
          </div>
        )}
      </div>

      {loading ? (
        <div className="page-loading-state">
          <div className="spinner"></div>
          <div>{isAiSearch ? '✨ AI is analyzing your search query & scanning catalog...' : 'Searching database...'}</div>
        </div>
      ) : products.length === 0 ? (
        <div className="page-empty-card">
          <h3>No shoes found matching "{query}".</h3>
          <p>Try searching with keywords like "Men running", "Women heels", "Kids sneakers", or "shoes under 2000".</p>
          <div className="catalog-chips" style={{ justifyContent: 'center', marginTop: '16px', marginBottom: 0 }}>
            <Link to="/men" className="catalog-chip">Men's</Link>
            <Link to="/women" className="catalog-chip">Women's</Link>
            <Link to="/kids" className="catalog-chip">Kids'</Link>
          </div>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => {
            const isWishlisted = wishlist.some(item => item.id === product.id);
            const imgSrc = formatImgSrc(product.image);

            return (
              <div className="home-product-card" key={product._id || product.id}>
                <button
                  type="button"
                  className={`home-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                  onClick={() => onToggleWishlist(product)}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  {isWishlisted ? '❤️' : '🤍'}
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
                  <div className="card-meta">
                    <span className={`category-tag category-${product.category}`}>{product.category}</span>
                  </div>
                  <h4 className="card-title">{product.name}</h4>
                  <p className="card-desc">{product.description}</p>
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
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    className="view-details-btn"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    View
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
