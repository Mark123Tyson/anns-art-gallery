import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';

const Header = ({ setSearchQuery, categories = [], cartItems }) => {
  const [query, setQuery] = useState('');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const shopRef = useRef(null);
  const mobileSearchRef = useRef(null);

  // Total number of items in the cart (counting quantities)
  const cartCount = Array.isArray(cartItems)
    ? cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)
    : 0;

  const navigate = useNavigate();
  const location = useLocation();

  // Hide the header when scrolling down, show it again when scrolling up
  useEffect(() => {
    let lastScrollTop = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsHeaderVisible(currentScroll <= lastScrollTop || currentScroll < 80);
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clear the search box when leaving the search page; close menus on every page change
  useEffect(() => {
    if (location.pathname !== '/search') {
      setQuery('');
      setSearchQuery('');
    }
    setIsShopOpen(false);
    setIsMenuOpen(false);
  }, [location.pathname, setSearchQuery]);

  // Close the Shop dropdown when clicking elsewhere
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shopRef.current && !shopRef.current.contains(event.target)) {
        setIsShopOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Stop the page scrolling behind the open phone menu; close it with Escape
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsShopOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [isMenuOpen]);

  // Focus the phone search box when it opens, and push the page down so nothing hides under it
  useEffect(() => {
    if (isMobileSearchOpen && mobileSearchRef.current) {
      mobileSearchRef.current.focus();
    }
    document.documentElement.style.setProperty('--af-search-row-h', isMobileSearchOpen ? '56px' : '0px');
    return () => document.documentElement.style.setProperty('--af-search-row-h', '0px');
  }, [isMobileSearchOpen]);

  const handleSearchChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    setSearchQuery(newQuery);
    navigate(newQuery ? '/search' : '/');
  };

  const handleCategorySelect = (category) => {
    setQuery(category.title);
    setSearchQuery(category.title);
    navigate('/search');
    setIsShopOpen(false);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const searchInput = (inputRef, className) => (
    <form className={`header-search ${className}`} onSubmit={(e) => e.preventDefault()} role="search">
      <i className="fas fa-search header-search-icon" aria-hidden="true"></i>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search bead bags, tyre stools, mats…"
        value={query}
        onChange={handleSearchChange}
        aria-label="Search products"
      />
    </form>
  );

  return (
    <>
      <header className={`site-header ${isHeaderVisible || isMenuOpen ? 'is-visible' : 'is-hidden'}`}>
        <div className="header-inner">
          {/* Phone: menu button */}
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <i className="fas fa-bars"></i>
          </button>

          {/* Logo */}
          <Link to="/" className="brand" aria-label="Artisan Fusion home">
            <img src="/images/af-mark.png" alt="" className="brand-mark" />
            <span className="brand-name">Artisan Fusion</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="main-nav" aria-label="Main">
            <NavLink to="/" end className="nav-item">Home</NavLink>
            <div className="nav-dropdown" ref={shopRef}>
              <button
                type="button"
                className={`nav-item nav-dropdown-toggle ${location.pathname === '/products' || location.pathname === '/search' ? 'active' : ''}`}
                onClick={() => setIsShopOpen((open) => !open)}
                aria-expanded={isShopOpen}
                aria-haspopup="true"
              >
                Shop <i className={`fas fa-chevron-down chevron ${isShopOpen ? 'open' : ''}`}></i>
              </button>
              {isShopOpen && (
                <div className="dropdown-panel">
                  <Link to="/products" className="dropdown-link dropdown-all">
                    All products <i className="fas fa-arrow-right"></i>
                  </Link>
                  <div className="dropdown-divider-line"></div>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      className="dropdown-link"
                      onClick={() => handleCategorySelect(category)}
                    >
                      {category.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/about" className="nav-item">About</NavLink>
            <NavLink to="/contacts" className="nav-item">Contact</NavLink>
          </nav>

          {/* Desktop search */}
          {searchInput(null, 'desktop-search')}

          {/* Actions */}
          <div className="header-actions">
            <button
              type="button"
              className="icon-btn mobile-search-toggle"
              onClick={() => setIsMobileSearchOpen((open) => !open)}
              aria-label={isMobileSearchOpen ? 'Close search' : 'Open search'}
              aria-expanded={isMobileSearchOpen}
            >
              <i className={`fas ${isMobileSearchOpen ? 'fa-times' : 'fa-search'}`}></i>
            </button>
            <Link to="/cart" className="icon-btn cart-link" aria-label={`Cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}>
              <i className="fas fa-shopping-bag"></i>
              {cartCount > 0 && <span className="cart-badge">{cartCount > 99 ? '99+' : cartCount}</span>}
            </Link>
          </div>
        </div>

        {/* Phone search row */}
        {isMobileSearchOpen && (
          <div className="mobile-search-row">
            {searchInput(mobileSearchRef, 'mobile-search')}
          </div>
        )}
      </header>

      {/* Phone slide-in menu */}
      <div
        className={`menu-overlay ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      ></div>
      <aside className={`side-menu ${isMenuOpen ? 'open' : ''}`} aria-label="Menu" aria-hidden={!isMenuOpen}>
        <div className="side-menu-head">
          <Link to="/" className="brand">
            <img src="/images/af-mark.png" alt="" className="brand-mark" />
            <span className="brand-name side-brand-name">Artisan Fusion</span>
          </Link>
          <button type="button" className="icon-btn side-close" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <nav className="side-nav" aria-label="Mobile">
          <NavLink to="/" end className="side-link">Home</NavLink>
          <NavLink to="/products" className="side-link">All products</NavLink>
          <p className="side-label">Shop by category</p>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="side-link side-sub"
              onClick={() => handleCategorySelect(category)}
            >
              {category.title}
            </button>
          ))}
          <div className="side-divider"></div>
          <NavLink to="/about" className="side-link">About</NavLink>
          <NavLink to="/contacts" className="side-link">Contact</NavLink>
          <NavLink to="/cart" className="side-link">
            Cart {cartCount > 0 && <span className="side-count">{cartCount}</span>}
          </NavLink>
        </nav>
      </aside>

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background-color: var(--af-green);
          box-shadow: 0 2px 14px rgba(0, 0, 0, 0.15);
          transition: transform 0.3s ease;
        }

        .site-header.is-hidden {
          transform: translateY(-100%);
        }

        .header-inner {
          max-width: 1280px;
          height: var(--af-header-h);
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          gap: 24px;
        }

        /* Brand */
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .brand-mark {
          width: 44px;
          height: 44px;
          border-radius: 50%;
        }

        .brand-name {
          font-family: var(--af-font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--af-cream);
          white-space: nowrap;
        }

        /* Desktop navigation */
        .main-nav {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nav-item {
          position: relative;
          padding: 8px 12px;
          border: none;
          background: none;
          color: rgba(251, 246, 239, 0.85);
          font-weight: 500;
          font-size: 0.95rem;
          text-decoration: none;
          cursor: pointer;
          border-radius: 8px;
          transition: color 0.2s ease, background-color 0.2s ease;
        }

        .nav-item:hover {
          color: #fff;
          background-color: rgba(255, 255, 255, 0.08);
        }

        .nav-item.active {
          color: #fff;
        }

        .nav-item.active::after {
          content: '';
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 2px;
          height: 2px;
          border-radius: 2px;
          background-color: var(--af-gold);
        }

        .chevron {
          font-size: 0.65rem;
          margin-left: 4px;
          transition: transform 0.2s ease;
        }

        .chevron.open {
          transform: rotate(180deg);
        }

        .nav-dropdown {
          position: relative;
        }

        .dropdown-panel {
          position: absolute;
          top: calc(100% + 10px);
          left: 0;
          min-width: 240px;
          padding: 8px;
          background-color: #fff;
          border: 1px solid var(--af-line);
          border-radius: 14px;
          box-shadow: 0 16px 40px rgba(42, 37, 34, 0.25);
          display: flex;
          flex-direction: column;
          animation: dropIn 0.15s ease-out;
        }

        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .dropdown-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 9px 12px;
          border: none;
          background: none;
          border-radius: 8px;
          color: var(--af-ink);
          font-size: 0.92rem;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
        }

        .dropdown-link:hover {
          background-color: var(--af-sand);
          color: var(--af-ink);
        }

        .dropdown-all {
          font-weight: 600;
          color: var(--af-terracotta);
        }

        .dropdown-divider-line {
          height: 1px;
          margin: 4px 8px;
          background-color: #eee;
        }

        /* Search */
        .header-search {
          position: relative;
          flex: 1;
          max-width: 360px;
          margin-left: auto;
        }

        .header-search input {
          width: 100%;
          height: 42px;
          padding: 0 16px 0 40px;
          border: 2px solid transparent;
          border-radius: 999px;
          background-color: rgba(255, 255, 255, 0.95);
          font-size: 0.92rem;
          color: var(--af-ink);
          outline: none;
          transition: border-color 0.2s ease;
        }

        .header-search input:focus {
          border-color: var(--af-gold);
        }

        .header-search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--af-muted);
          font-size: 0.85rem;
          pointer-events: none;
        }

        /* Icons and cart */
        .header-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .icon-btn {
          position: relative;
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: none;
          color: var(--af-cream);
          font-size: 1.2rem;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .icon-btn:hover {
          background-color: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .cart-badge {
          position: absolute;
          top: 2px;
          right: 0;
          min-width: 20px;
          height: 20px;
          padding: 0 5px;
          border-radius: 999px;
          background-color: var(--af-terracotta);
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--af-green);
        }

        .menu-toggle,
        .mobile-search-toggle {
          display: none;
        }

        .mobile-search-row {
          height: 56px;
          padding: 0 16px 12px;
        }

        @media (min-width: 901px) {
          .mobile-search-row {
            display: none;
          }
        }

        .mobile-search-row .header-search {
          max-width: none;
          margin: 0;
        }

        /* Slide-in menu (phones) */
        .menu-overlay {
          position: fixed;
          inset: 0;
          z-index: 1001;
          background-color: rgba(42, 37, 34, 0.45);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease;
        }

        .menu-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }

        .side-menu {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          z-index: 1002;
          width: min(320px, 85vw);
          background-color: var(--af-cream);
          transform: translateX(-100%);
          visibility: hidden;
          transition: transform 0.3s ease, visibility 0.3s;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        .side-menu.open {
          transform: translateX(0);
          visibility: visible;
          box-shadow: 8px 0 30px rgba(0, 0, 0, 0.2);
        }

        .side-menu-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 16px;
          background-color: var(--af-green);
        }

        .side-brand-name {
          font-size: 1.15rem;
        }

        .side-nav {
          display: flex;
          flex-direction: column;
          padding: 12px;
        }

        .side-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border: none;
          background: none;
          border-radius: 10px;
          color: var(--af-ink);
          font-weight: 600;
          font-size: 1rem;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
        }

        .side-link:hover,
        .side-link.active {
          background-color: #fff;
          color: var(--af-ink);
        }

        .side-sub {
          font-weight: 400;
          font-size: 0.95rem;
          padding: 9px 14px 9px 24px;
        }

        .side-label {
          margin: 14px 14px 4px;
          font-size: 0.72rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--af-terracotta);
        }

        .side-divider {
          height: 1px;
          margin: 10px 14px;
          background-color: var(--af-sand);
        }

        .side-count {
          min-width: 24px;
          height: 24px;
          padding: 0 7px;
          border-radius: 999px;
          background-color: var(--af-terracotta);
          color: #fff;
          font-size: 0.75rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        /* Tablets: tighter spacing */
        @media (max-width: 1100px) {
          .header-inner {
            gap: 14px;
          }

          .header-search {
            max-width: 260px;
          }
        }

        /* Phones and small tablets: hamburger, centred logo, search icon */
        @media (max-width: 900px) {
          .header-inner {
            padding: 0 8px;
            gap: 4px;
          }

          .menu-toggle,
          .mobile-search-toggle {
            display: inline-flex;
          }

          .main-nav,
          .desktop-search {
            display: none;
          }

          .brand {
            margin: 0 auto;
          }

          .brand-mark {
            width: 38px;
            height: 38px;
          }

          .brand-name {
            font-size: 1.15rem;
          }

          .header-actions {
            gap: 0;
          }
        }

        @media (max-width: 360px) {
          .brand-name {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
