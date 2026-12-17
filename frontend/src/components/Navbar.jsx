import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount, user, onLogout }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAiMode, setIsAiMode] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setShowProfileMenu(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}${isAiMode ? '&ai=true' : ''}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <div className="nav-top-row">
          <Link to="/" className="nav-brand">
            <img
              src="/images/banners/app logo.svg"
              alt="Foot Mart"
              className="nav-logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
              }}
            />
            <span className="nav-brand-text">
              FOOT<span className="nav-brand-accent">MART</span>
            </span>
          </Link>

          <div className="nav-content" id="nav-content">
            <ul id="nav-links">
              <li>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/men" className={location.pathname === '/men' ? 'active' : ''}>
                  Men
                </Link>
              </li>
              <li>
                <Link to="/women" className={location.pathname === '/women' ? 'active' : ''}>
                  Women
                </Link>
              </li>
              <li>
                <Link to="/kids" className={location.pathname === '/kids' ? 'active' : ''}>
                  Kids
                </Link>
              </li>
            </ul>
          </div>

          <form
            id="nav-search-form"
            className="nav-search nav-search-desktop"
            onSubmit={handleSearchSubmit}
            autoComplete="off"
          >
            <button
              type="button"
              className={`ai-mode-btn ${isAiMode ? 'active' : ''}`}
              onClick={() => setIsAiMode(!isAiMode)}
              title={isAiMode ? 'AI Search active (Natural Language)' : 'Normal Search active'}
            >
              {isAiMode ? '✨ AI' : '🔍'}
            </button>

            <input
              type="search"
              id="nav-search-input"
              placeholder={isAiMode ? "e.g. 'Running shoes under 2000'..." : 'Search footwear...'}
              aria-label="Search shoes"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="nav-search-submit">
              Search
            </button>
          </form>

          <div className="nav-right-group">
            {/* Nav Icons (Wishlist / Cart) */}
            <div className="nav-icons">
              <Link to="/wishlist" className="nav-icon" aria-label="Wishlist" title="Wishlist">
                ❤️
              </Link>
              <Link to="/cart" className="nav-icon" aria-label="Cart">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span id="cart-count" className="badge">
                  {cartCount || 0}
                </span>
              </Link>
            </div>

            {!user ? (
              <div id="auth-buttons" className="auth-buttons">
                <Link to="/login" className="sign-in-link">
                  Sign In
                </Link>
                <button
                  type="button"
                  className="sign-up-btn"
                  onClick={() => navigate('/login?mode=register')}
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div id="profile" className="nav-profile-wrap">
                <button
                  type="button"
                  id="profile-btn"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                  👤 <span className="profile-name-short">{user.name ? user.name.split(' ')[0] : 'Account'}</span> ▾
                </button>

                {showProfileMenu && (
                  <div id="profile-menu" className="profile-menu">
                    <p id="profile-name">{user.name || user.email}</p>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/account');
                        setShowProfileMenu(false);
                      }}
                    >
                      Account Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/wishlist');
                        setShowProfileMenu(false);
                      }}
                    >
                      My Wishlist
                    </button>
                    <button
                      type="button"
                      className="profile-logout-btn"
                      onClick={() => {
                        onLogout();
                        setShowProfileMenu(false);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <form
          className="nav-search nav-search-mobile"
          onSubmit={handleSearchSubmit}
          autoComplete="off"
        >
          <button
            type="button"
            className={`ai-mode-btn ${isAiMode ? 'active' : ''}`}
            onClick={() => setIsAiMode(!isAiMode)}
            title={isAiMode ? 'AI Search active' : 'Normal Search active'}
          >
            {isAiMode ? '✨ AI' : '🔍'}
          </button>
          <input
            type="search"
            placeholder={isAiMode ? 'Ask AI: shoes under 2000...' : 'Search footwear...'}
            aria-label="Search shoes"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="nav-search-submit">
            Go
          </button>
        </form>

        {/* Mobile Slide-Down Navigation Menu */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <ul className="mobile-nav-links">
              <li>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                  🏠 Home
                </Link>
              </li>
              <li>
                <Link to="/men" className={location.pathname === '/men' ? 'active' : ''}>
                  👞 Men's Collection
                </Link>
              </li>
              <li>
                <Link to="/women" className={location.pathname === '/women' ? 'active' : ''}>
                  👠 Women's Collection
                </Link>
              </li>
              <li>
                <Link to="/kids" className={location.pathname === '/kids' ? 'active' : ''}>
                  👟 Kids' Collection
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className={location.pathname === '/wishlist' ? 'active' : ''}>
                  ❤️ Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>
                  🛒 Shopping Cart ({cartCount || 0})
                </Link>
              </li>
            </ul>

            <div className="mobile-nav-footer">
              {!user ? (
                <div className="mobile-nav-auth">
                  <Link to="/login" className="mobile-auth-outline">
                    Sign In
                  </Link>
                  <button
                    type="button"
                    className="mobile-auth-solid"
                    onClick={() => navigate('/login?mode=register')}
                  >
                    Create Account
                  </button>
                </div>
              ) : (
                <div className="mobile-nav-auth">
                  <Link to="/account" className="mobile-auth-outline">
                    👤 {user.name ? user.name.split(' ')[0] : 'My Account'}
                  </Link>
                  <button
                    type="button"
                    className="mobile-auth-danger"
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
