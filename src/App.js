import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Products from './pages/Products';
import SinglePost from './pages/SinglePost';
import SearchResults from './pages/SearchResults';
import Contacts from './pages/Contacts';
import About from './pages/About';
import Cart from './pages/Cart';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import Layout from './layoutComponents/Layout';
import initialProducts from './variables/products';
import categories from './variables/categories';

const CART_STORAGE_KEY = 'cart';

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

function App() {
  const [cartItems, setCartItems] = useState(loadCart);
  const [searchQuery, setSearchQuery] = useState('');
  const [products] = useState(initialProducts);

  // Save the cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Storage can be unavailable (e.g. private browsing); the cart still works for this visit
    }
  }, [cartItems]);

  // Add a product to the cart, or remove it if it is already there
  const toggleCart = (product) => {
    setCartItems((prevItems) => {
      if (prevItems.some((item) => item.id === product.id)) {
        return prevItems.filter((item) => item.id !== product.id);
      }
      const fullProduct = products.find((p) => p.id === product.id) || product;
      return [...prevItems, { ...fullProduct, quantity: 1 }];
    });
  };

  // Set an item's quantity; a quantity below 1 removes it
  const updateQuantity = (productId, quantity) => {
    setCartItems((prevItems) =>
      quantity < 1
        ? prevItems.filter((item) => item.id !== productId)
        : prevItems.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  const cartPage = (
    <Cart
      cartItems={cartItems}
      updateQuantity={updateQuantity}
      removeFromCart={removeFromCart}
      clearCart={clearCart}
    />
  );

  return (
    <div className="app-container">
      <Router>
        <Layout
          products={products}
          cartItems={cartItems}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        >
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  products={products}
                  categories={categories}
                  toggleCart={toggleCart}
                  cartItems={cartItems}
                />
              }
            />
            <Route
              path="/products"
              element={<Products products={products} toggleCart={toggleCart} cartItems={cartItems} />}
            />
            <Route
              path="/search"
              element={<SearchResults products={products} searchQuery={searchQuery} toggleCart={toggleCart} cartItems={cartItems} categories={categories} />}
            />
            <Route
              path="/product/:id"
              element={<SinglePost products={products} toggleCart={toggleCart} cartItems={cartItems} categories={categories} />}
            />
            <Route path="/cart" element={cartPage} />
            {/* Old link kept so saved bookmarks still work */}
            <Route path="/favorites" element={cartPage} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </Router>
    </div>
  );
}

export default App;
