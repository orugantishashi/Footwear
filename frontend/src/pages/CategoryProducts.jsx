import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getCategoryProducts, formatImgSrc } from '../utils/api.js';

export default function CategoryProducts({ categoryName, onAddToCart, onToggleWishlist, wishlist = [] }) {
  const { categoryParam } = useParams();
  const activeCategory = categoryName || categoryParam || 'mens';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('default');
  const navigate = useNavigate();

  const titleMap = {
    mens: "Men's Collection",
    men: "Men's Collection",
    womens: "Women's Collection",
    women: "Women's Collection",
    kids: "Kids' Collection",
    kid: "Kids' Collection"
  };

  const dbCategory = activeCategory.toLowerCase().startsWith('men') && !activeCategory.toLowerCase().startsWith('women') ? 'mens' :
                     activeCategory.toLowerCase().startsWith('women') ? 'womens' : 'kids';

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getCategoryProducts(dbCategory)
      .then(items => {
        if (isMounted) {
          setProducts(items || []);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error(`Error loading category ${dbCategory}:`, err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [dbCategory]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="catalog-page">
      {/* Breadcrumb */}
      <div className="catalog-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span className="current">{titleMap[dbCategory] || `${activeCategory} Collection`}</span>
      </div>

      {/* Category Selection Tabs */}
      <div className="catalog-chips">
        <Link to="/men" className={`catalog-chip ${dbCategory === 'mens' ? 'active' : ''}`}>
          Men's ({dbCategory === 'mens' ? products.length : 'Explore'})
        </Link>
        <Link to="/women" className={`catalog-chip ${dbCategory === 'womens' ? 'active' : ''}`}>
          Women's ({dbCategory === 'womens' ? products.length : 'Explore'})
        </Link>
        <Link to="/kids" className={`catalog-chip ${dbCategory === 'kids' ? 'active' : ''}`}>
          Kids' ({dbCategory === 'kids' ? products.length : 'Explore'})
        </Link>
      </div>

      <div className="catalog-header">
        <div>
          <h2 className="catalog-title">{titleMap[dbCategory] || `${activeCategory} Collection`}</h2>
          <p className="catalog-subtitle">Showing {sortedProducts.length} premium designs</p>
        </div>

        <div className="catalog-sort">
          <label htmlFor="sort-select">Sort By:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured / Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="page-loading-state">
          <div className="spinner"></div>
          <div>Loading {titleMap[dbCategory]}...</div>
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="page-empty-card">
          <h3>No products found in this category.</h3>
          <p>Try browsing another category above or search for your favorite styles.</p>
          <Link to="/" className="btn-primary-link">
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {sortedProducts.map(product => {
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
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/banners/mens one.webp';
                    }}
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
