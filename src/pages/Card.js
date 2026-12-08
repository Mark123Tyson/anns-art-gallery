import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ id, image, title, description, price, toggleCart, isInCart, isAvailable }) => {
  const navigate = useNavigate();

  const handleCartClick = (event) => {
    event.stopPropagation();
    toggleCart({ id, image, title, description, price, isAvailable });
  };

  return (
    <div className='singleProduct' onClick={() => navigate(`/product/${id}`)}>
      <style>
        {`
          .singleProduct {
            display: flex;
            flex-direction: column;
            width: 100%;
            background-color: var(--af-card);
            border-radius: 16px;
            overflow: hidden;
            border: 1px solid var(--af-line);
            box-shadow: var(--af-shadow);
            position: relative;
            text-align: left;
            cursor: pointer;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
          }

          .singleProduct:hover {
            transform: translateY(-4px);
            box-shadow: 0 14px 32px rgba(42, 37, 34, 0.16);
          }

          /* Every photo gets the same square frame so the grid lines up */
          .card-image-wrap {
            position: relative;
            margin: 8px 8px 0;
            aspect-ratio: 1 / 1;
            overflow: hidden;
            border-radius: 12px;
            background-color: var(--af-sand);
          }

          .general-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
          }

          .singleProduct:hover .general-image {
            transform: scale(1.05);
          }

          .availability-badge {
            position: absolute;
            top: 10px;
            left: 10px;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 0.72rem;
            font-weight: 600;
            letter-spacing: 0.3px;
            background-color: rgba(255, 255, 255, 0.92);
            color: var(--af-green);
          }

          .availability-badge.on-order {
            color: var(--af-terracotta);
          }

          .cart-toggle {
            position: absolute;
            right: 10px;
            bottom: 10px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: none;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            background-color: rgba(255, 255, 255, 0.95);
            color: var(--af-green);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
            transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
            z-index: 1;
          }

          .cart-toggle:hover {
            transform: scale(1.08);
          }

          .cart-toggle.in-cart {
            background-color: var(--af-green);
            color: #fff;
          }

          .card-body-text {
            padding: 12px 14px 14px;
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .card-title {
            margin: 0;
            font-family: var(--af-font-body);
            font-size: 0.95rem;
            font-weight: 600;
            color: var(--af-ink);
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }

          .card-price {
            margin: 0;
            font-weight: 700;
            color: var(--af-terracotta);
          }

          @media (max-width: 480px) {
            .card-image-wrap {
              margin: 6px 6px 0;
              border-radius: 10px;
            }

            .card-body-text {
              padding: 10px;
            }

            .card-title {
              font-size: 0.85rem;
            }

            .cart-toggle {
              width: 36px;
              height: 36px;
              font-size: 14px;
            }
          }
        `}
      </style>

      <div className="card-image-wrap">
        <img src={image} alt={title} className='general-image' loading="lazy" decoding="async" />
        <span className={`availability-badge ${isAvailable ? '' : 'on-order'}`}>
          {isAvailable ? 'Available' : 'Made On Order'}
        </span>
        <button
          type="button"
          className={`cart-toggle ${isInCart ? 'in-cart' : ''}`}
          onClick={handleCartClick}
          title={isInCart ? 'Remove from cart' : 'Add to cart'}
          aria-label={isInCart ? `Remove ${title} from cart` : `Add ${title} to cart`}
        >
          <i className={`fas ${isInCart ? 'fa-check' : 'fa-cart-plus'}`}></i>
        </button>
      </div>
      <div className="card-body-text">
        <p className="card-title" title={title}>{title}</p>
        <p className="card-price">${price}</p>
      </div>
    </div>
  );
};

export default Card;
