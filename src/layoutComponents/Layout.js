import React from 'react';
import { Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, setSearchQuery, cartItems, categories }) => {
  return (
    <section className="layout-section">
      {/* Large screen header */}
      <div className="large-screen-header">
        <Header 
          setSearchQuery={setSearchQuery} 
          categories={categories} 
          cartItems={cartItems} 
        />
      </div>

      <div className="layout-container">
        <div className="main-content">
          <main>{children}</main>
          <Outlet />
        </div>
      </div>

      <Footer />

      <style>
        {`
          /* General styles */
          .layout-section {
            display: flex;
            flex-direction: column;
            min-height: 100vh; /* Ensure the layout takes up the full height of the viewport */
            background-color: var(--af-cream);
          }
          .layout-container {
            display: flex;
            flex-direction: column;
            flex-grow: 1;
            margin: 0;
            padding: 0;
          }

          /* Remove unnecessary space between footer and the bottom */
          footer {
            margin: 0;
            padding: 0;
          }

          /* Leave room for the fixed header (its height is set in index.css) */
          .layout-container {
            padding-top: calc(var(--af-header-h) + var(--af-search-row-h, 0px));
            transition: padding-top 0.2s ease;
          }
        `}
      </style>
    </section>
  );
};

export default Layout;
