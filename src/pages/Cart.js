import React from 'react';
import { useNavigate } from 'react-router-dom';

const WHATSAPP_NUMBER = '256775469680';

const formatPrice = (amount) => `$${amount.toFixed(2)}`;

const Cart = ({ cartItems, updateQuantity, removeFromCart, clearCart }) => {
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const buildOrderMessage = () => {
    const lines = cartItems.map(
      (item, index) =>
        `${index + 1}. ${item.title} (item #${item.id}) x ${item.quantity} = ${formatPrice(item.price * item.quantity)}${item.isAvailable ? '' : ' [made on order]'}`
    );
    return [
      "Hello Anne, I'd like to order the following from your website:",
      '',
      ...lines,
      '',
      `Total: ${formatPrice(total)}`,
      '',
      'Please confirm availability, payment and delivery. Thank you!',
    ].join('\n');
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;

  return (
    <section className="cart-page">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <i className="fas fa-shopping-cart"></i>
          <p>Your cart is empty.</p>
          <button onClick={() => navigate('/products')} className="load-more-btn">
            Browse Products
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  onClick={() => navigate(`/product/${item.id}`)}
                />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-meta">
                    {formatPrice(item.price)} &middot; {item.isAvailable ? 'Available' : 'Made On Order'}
                  </p>
                  <div className="qty-control" aria-label={`Quantity for ${item.title}`}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <p className="cart-item-subtotal">{formatPrice(item.price * item.quantity)}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    <i className="fas fa-trash-alt"></i> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <a
              className="whatsapp-order-btn"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp"></i> Send Order on WhatsApp
            </a>
            <p className="cart-note">
              Your order is sent to Anne on WhatsApp to confirm availability, payment and delivery.
              Items marked "Made On Order" are made upon request.
            </p>
            <button className="clear-cart-btn" onClick={clearCart}>
              Clear cart
            </button>
          </aside>
        </div>
      )}

      <style>
        {`
          .cart-page {
            width: 90%;
            max-width: 1100px;
            margin: 40px auto 60px;
          }

          .cart-page h1 {
            text-align: center;
            margin: 20px auto 30px;
          }

          .cart-empty {
            text-align: center;
            background: #fff;
            border-radius: 16px;
            padding: 50px 20px;
            border: 1px solid var(--af-line);
            box-shadow: var(--af-shadow);
          }

          .cart-empty .fa-shopping-cart {
            font-size: 48px;
            opacity: 0.4;
            margin-bottom: 10px;
          }

          .cart-layout {
            display: grid;
            grid-template-columns: 1fr 320px;
            gap: 24px;
            align-items: start;
          }

          .cart-items {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .cart-item {
            display: grid;
            grid-template-columns: 90px 1fr auto;
            gap: 16px;
            align-items: center;
            background: #fff;
            border-radius: 16px;
            padding: 14px;
            border: 1px solid var(--af-line);
            box-shadow: var(--af-shadow);
          }

          .cart-item img {
            width: 90px;
            height: 90px;
            object-fit: cover;
            border-radius: 12px;
            cursor: pointer;
          }

          .cart-item-title {
            font-weight: 600;
            margin: 0 0 4px;
          }

          .cart-item-meta {
            margin: 0 0 8px;
            font-size: 0.9rem;
            opacity: 0.75;
          }

          .qty-control {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            border: 1px solid #ddd;
            border-radius: 999px;
            padding: 4px 10px;
          }

          .qty-control button {
            border: none;
            background: none;
            cursor: pointer;
            font-size: 0.8rem;
            padding: 4px;
          }

          .cart-item-end {
            text-align: right;
          }

          .cart-item-subtotal {
            font-weight: 600;
            margin: 0 0 8px;
          }

          .remove-btn,
          .clear-cart-btn {
            border: none;
            background: none;
            color: #dc3545;
            cursor: pointer;
            font-size: 0.85rem;
          }

          .remove-btn:hover,
          .clear-cart-btn:hover {
            text-decoration: underline;
          }

          .cart-summary {
            background: #fff;
            border-radius: 16px;
            padding: 20px;
            border: 1px solid var(--af-line);
            box-shadow: var(--af-shadow);
            position: sticky;
            top: 110px;
          }

          .cart-summary h2 {
            font-size: 1.25rem;
            margin-bottom: 16px;
          }

          .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
          }

          .summary-total {
            font-weight: 700;
            font-size: 1.15rem;
            border-top: 1px solid #eee;
            padding-top: 10px;
          }

          .cart-summary .whatsapp-order-btn {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
            width: 100%;
            margin: 16px 0 12px;
            padding: 12px 16px;
            border-radius: 999px;
            background-color: #25D366;
            color: #fff;
            font-weight: 600;
            text-decoration: none;
            box-shadow: 0 6px 16px rgba(37, 211, 102, 0.35);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }

          .cart-summary .whatsapp-order-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 22px rgba(37, 211, 102, 0.45);
          }

          .cart-summary .whatsapp-order-btn .fab.fa-whatsapp {
            color: #fff;
            font-size: 1.3rem;
          }

          .cart-note {
            font-size: 0.85rem;
            opacity: 0.75;
          }

          .load-more-btn {
            margin: 20px;
            padding: 10px 20px;
            background-color: var(--af-terracotta);
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }

          .load-more-btn:hover {
            background-color: var(--af-terracotta-dark);
          }

          @media (max-width: 860px) {
            .cart-layout {
              grid-template-columns: 1fr;
            }

            .cart-summary {
              position: static;
            }
          }

          @media (max-width: 480px) {
            .cart-page {
              width: 95%;
            }

            .cart-item {
              grid-template-columns: 70px 1fr;
            }

            .cart-item img {
              width: 70px;
              height: 70px;
            }

            .cart-item-end {
              grid-column: 1 / -1;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }

            .cart-item-subtotal {
              margin: 0;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Cart;
