import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Header = ({ setSearchQuery, categories, cartItems }) => {
  const [query, setQuery] = useState('');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  
  // Total number of items in the cart (counting quantities)
  const cartCount = Array.isArray(cartItems)
    ? cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)
    : 0;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let lastScrollTop = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY; 
      setIsHeaderVisible(currentScroll <= lastScrollTop || currentScroll < 60);
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSearchChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    setSearchQuery(newQuery);
    navigate(newQuery ? '/search' : '/');
  };

  useEffect(() => {
    if (location.pathname !== '/search') {
      setQuery('');
      setSearchQuery('');
    }
  }, [location.pathname, setSearchQuery]);

  const handleCategorySelect = (category) => {
    setQuery(category.title);
    setSearchQuery(category.title);
    navigate('/search');
  };

  return (
    <section>
      <div className={`navbar navbar-expand-lg navbar-dark fixed-top header ${isHeaderVisible ? 'visible' : 'hidden'}`}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo Section */}
          <div className="logo-section">
            <Link className="nav-link text-light ms-3 cat logo-link" to="/">
              <img src="/images/af-mark.png" alt="Artisan Fusion logo" className="logo-img" />
              <span className="logo-wordmark">Artisan Fusion</span>
            </Link>
            <span className="logo-tooltip">Go to Home</span>
          </div>

          {/* Search Bar */}
          <div className="search-section">
            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control rounded-pill ps-4"
                type="search"
                placeholder="Search any item"
                value={query}
                onChange={handleSearchChange}
                aria-label="Search"
              />
            </form>
          </div>

          {/* Cart Icon */}
          <div className="favorite-section hover">
            <Link className="nav-link text-light fav" to="/cart" title="Your Cart">
              <i className="fas fa-shopping-cart"></i>
              <span>{cartCount}</span>
            </Link>
          </div>

          {/* Dropdown Menu */}
          <div className="dropdown-menu-right hover">
            <button
              className="btn btn-outline-light dropdown-toggle"
              type="button"
              id="menuButton"
              data-bs-toggle="dropdown"
              aria-expanded="false" title='Browse Categories'
            >
              <i className="fas fa-bars"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="menuButton">
              {categories.map((category) => (
                <li key={category.id}>
                  <button
                    className="dropdown-item"
                    onClick={() => handleCategorySelect(category)}
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* CSS for Header styling */}
      <style>{`
        .header {
          background-color: var(--af-green);
          color: white;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 90px;
          z-index: 1000;
          transition: transform 0.3s ease;
        }

        .header.hidden {
          transform: translateY(-100%);
        }

        .header.visible {
          transform: translateY(0);
        }

        .logo-tooltip {
          display: none;
          position: absolute;
          top: 100%;
          left: 8%;
          transform: translateX(-50%);
          background-color: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 12px;
          white-space: nowrap;
          margin-top: 5px;
        }

        .logo-section:hover .logo-tooltip {
          display: block;
        }

        .logo-link {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-img {
          width: 58px;
          height: 58px;
          border-radius: 50%;
        }

        .logo-wordmark {
          font-family: var(--af-font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--af-cream);
          letter-spacing: 0.5px;
          white-space: nowrap;
        }

        .search-section {
          flex-grow: 1;
          margin-left: 15px;
          max-width: 500px;
        }

        .search-form {
          position: relative;
        }

        .form-control {
          width: 100%;
          padding: 10px;
          border-radius: 25px;
          background-color: whitesmoke;
          border: none;
        }

        .form-control:hover,
        .form-control:focus {
          border: 2px var(--af-gold) solid;
          box-shadow: none;
        }

        .favorite-section {
          padding-right: 10px;
        }

        .favorite-count {
          background-color: rgb(255, 0, 0);
          color: white;
          border-radius: 50%;
          padding: 0 5px;
          margin-left: 5px;
          font-size: 0.8rem;
          position: relative;
          top: -5px;
        }

        .dropdown-item {
          background-color: rgb(255, 255, 255);
        }

        .dropdown-menu-right {
          margin-right: 30px;
        }

        .dropdown-item:hover {
          background-color: var(--af-sand);
        }

        .hover:hover {
          font-weight: bold;
        }

        .favorite-section {
          font-size: 40px;
          padding: 30px auto;
        }

        @media (max-width: 1024px) {
          .logo-section,
          .search-section,
          .favorite-section,
          .dropdown-menu-right {
            display: block;
          }
          .logo-tooltip {display:none;}
          .header {
            height: auto;
          }

          .logo-img {
            width: 50px;
            height: 50px;
          }

          .logo-wordmark {
            font-size: 1.25rem;
          }

          .search-section {
            padding: 0px;
          }

          .favorite-section {
            font-size: 30px;
            padding: 30px auto;
          }
        }

        @media (max-width: 768px) {
          .logo-section,
          .search-section,
          .favorite-section,
          .dropdown-menu-right {
            display: block;
            text-align: center;
            margin: 5px 0;
          }
            .logo-tooltip {display:none;}

          .header {
            font-size: 35px;
          }

          .logo-img {
            width: 52px;
            height: 52px;
          }

          .logo-link {
            justify-content: center;
          }

          .search-section {
            max-width: 300px;
          }

          .dropdown-menu-right {
            margin-right: 20px;
          }
        }

        @media (max-width: 480px) {
          .header {
            padding-top: 5px;
            font-size: 30px;
          }
          .logo-section {
            margin-left: -10px;
          }
          .logo-img {
            width: 46px;
            height: 46px;
          }

          .logo-wordmark {
            display: none;
          }
            .logo-tooltip {display:none;}
          .search-section {
            display: flex;
            justify-content: center;
            flex-grow: 1;
            order: 1;
            max-width: 60%;
            margin: 0 auto;
          }
          .form-control {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Header;
