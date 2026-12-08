import React, { useEffect, useRef } from 'react';
import Card from './Card';
import { useNavigate } from 'react-router-dom';
import Contacts from './Contacts';
import About from './About';

const HERO_IMAGE = '/images/tyre-table-bottle-showcase.jpg';
const STORY_IMAGE = '/images/workshop-tyre-kitenge-table-stools.jpg';

const HomePage = ({ products, categories = [], setSearchQuery, toggleCart, cartItems }) => {
  const navigate = useNavigate();
  const imageContainerRef = useRef(null);
  const scrollSpeed = 1.3; // Speed of the workshop photo strip

  useEffect(() => {
    const totalImages = products.length;
    const totalWidth = totalImages * 300;
    let offset = 0;
    let frameId;

    const animate = () => {
      offset -= scrollSpeed;
      if (Math.abs(offset) >= totalWidth) {
        offset = 0;
      }
      if (imageContainerRef.current) {
        imageContainerRef.current.style.transform = `translateX(${offset}px)`;
      }
      frameId = requestAnimationFrame(animate);
    };

    if (products.length > 0) {
      frameId = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(frameId);
  }, [products]);

  const goToProducts = () => {
    navigate('/products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategory = (category) => {
    if (setSearchQuery) {
      setSearchQuery(category.title);
    }
    navigate('/search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToStory = () => {
    const story = document.getElementById('our-story');
    if (story) story.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className='products-section'>
      {/* Hero */}
      <div className='hero'>
        <div className='hero-text'>
          <p className='hero-eyebrow'>Handmade in Kampala, Uganda</p>
          <h1 className='hero-title'>Old tyres, bottles and beads, reborn as art for your home</h1>
          <p className='hero-subtitle'>
            Tyre tables and seats, decorated bottles, bead bags, jewellery, table mats and more,
            each piece made by hand by Anne.
          </p>
          <div className='hero-actions'>
            <button onClick={goToProducts} className='hero-btn hero-btn-primary'>
              Shop Now
            </button>
            <button onClick={scrollToStory} className='hero-btn hero-btn-secondary'>
              Meet Anne
            </button>
          </div>
        </div>
        <div className='hero-image-wrap'>
          <img src={HERO_IMAGE} alt="Anne with a tyre table and decorated bottles she made" className='hero-image' />
        </div>
      </div>

      {/* Shop by category */}
      {categories.length > 0 && (
        <div className='home-block'>
          <h2 className='section-title'>Shop by Category</h2>
          <div className='category-grid'>
            {categories.map((category) => (
              <button
                key={category.id}
                type='button'
                className='category-tile'
                onClick={() => openCategory(category)}
              >
                <img
                  src={category.images && category.images[0]}
                  alt={category.title}
                  loading='lazy'
                  decoding='async'
                />
                <span className='category-tile-label'>{category.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Featured products */}
      <div className='home-block'>
        <h2 className='section-title'>Featured Products</h2>
        <div className='product-div'>
          {products.slice(0, 12).map(product => (
            <Card
              key={product.id}
              id={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
              isAvailable={product.isAvailable}
              toggleCart={toggleCart}
              isInCart={cartItems.some(p => p.id === product.id)}
            />
          ))}
        </div>

        <div className='button-container'>
          <button onClick={goToProducts} className="load-more-btn">
            View All Products
          </button>
        </div>
      </div>

      {/* Workshop photo strip */}
      <div className='banner'>
        <h2 className='banner-h2'>Fresh from the workshop</h2>
        <div className='image-banner'>
          {products.length > 0 ? (
            <div className='image-container' ref={imageContainerRef}>
              {products.concat(products).map((product, index) => (
                <img
                  key={`${product.id}-${index}`}
                  src={product.image}
                  alt={product.title}
                  className='featured-image'
                  loading='lazy'
                  decoding='async'
                />
              ))}
            </div>
          ) : (
            <p>No products available</p>
          )}
        </div>
      </div>

      {/* Meet Anne */}
      <div className='story' id='our-story'>
        <div className='story-image-wrap'>
          <img src={STORY_IMAGE} alt="Anne at work in her workshop" className='story-image' loading='lazy' />
        </div>
        <div className='story-text'>
          <p className='hero-eyebrow'>Our Story</p>
          <h2>Meet Anne</h2>
          <p>
            Esther Anne is the founder of Artisan Fusion. From her workshop in Kawaala, Kampala, she
            gives everyday materials a second life: old tyres become tables and seats, empty bottles
            become decor, and worn shoes, bags and books are revamped into new pieces.
          </p>
          <p>
            She also makes bead bags, jewellery, table mats, lampshades and wall hangings. Items
            marked "Made On Order" are made specially for you.
          </p>
          <button onClick={goToProducts} className='hero-btn hero-btn-primary'>
            See Her Work
          </button>
        </div>
      </div>

      <style>
        {`
          .products-section {
            padding: 20px;
          }

          /* Hero */
          .hero {
            display: grid;
            grid-template-columns: 1.1fr 1fr;
            gap: 40px;
            align-items: center;
            max-width: 1200px;
            margin: 20px auto 10px;
            padding: 40px;
            background-color: var(--af-green);
            border-radius: 28px;
            box-shadow: var(--af-shadow);
          }

          .hero .hero-title {
            color: #fff;
          }

          .hero .hero-subtitle {
            color: rgba(251, 246, 239, 0.85);
          }

          .hero .hero-eyebrow {
            color: var(--af-gold);
          }

          .hero .hero-btn-secondary {
            color: var(--af-cream);
            border-color: var(--af-cream);
          }

          .hero .hero-btn-secondary:hover {
            background-color: var(--af-cream);
            color: var(--af-green);
          }

          .hero-eyebrow {
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--af-terracotta);
            margin-bottom: 10px;
          }

          .hero-title {
            font-size: clamp(2rem, 4vw, 3.2rem);
            line-height: 1.15;
            margin-bottom: 16px;
          }

          .hero-subtitle {
            font-size: 1.05rem;
            color: var(--af-muted);
            max-width: 520px;
            margin-bottom: 24px;
          }

          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
          }

          .hero-btn {
            padding: 13px 30px;
            border-radius: 999px;
            font-weight: 600;
            border: 2px solid transparent;
            cursor: pointer;
            transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
          }

          .hero-btn:hover {
            transform: translateY(-2px);
          }

          .hero-btn-primary {
            background-color: var(--af-terracotta);
            color: #fff;
          }

          .hero-btn-primary:hover {
            background-color: var(--af-terracotta-dark);
          }

          .hero-btn-secondary {
            background-color: transparent;
            color: var(--af-green);
            border-color: var(--af-green);
          }

          .hero-btn-secondary:hover {
            background-color: var(--af-green);
            color: #fff;
          }

          .hero-image-wrap {
            border-radius: 24px;
            overflow: hidden;
            aspect-ratio: 1 / 1;
            box-shadow: var(--af-shadow);
          }

          .hero-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          /* Sections */
          .home-block {
            max-width: 1200px;
            margin: 50px auto;
          }

          .section-title {
            text-align: center;
            margin-bottom: 28px;
            font-size: clamp(1.6rem, 3vw, 2.2rem);
          }

          /* Category tiles */
          .category-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }

          .category-tile {
            position: relative;
            border: none;
            padding: 0;
            border-radius: 18px;
            overflow: hidden;
            aspect-ratio: 4 / 3;
            cursor: pointer;
            box-shadow: var(--af-shadow);
            background-color: var(--af-sand);
          }

          .category-tile img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
          }

          .category-tile::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(42, 37, 34, 0.75), rgba(42, 37, 34, 0) 60%);
          }

          .category-tile:hover img {
            transform: scale(1.06);
          }

          .category-tile-label {
            position: absolute;
            left: 14px;
            right: 14px;
            bottom: 12px;
            z-index: 1;
            color: #fff;
            font-weight: 600;
            text-align: left;
            font-size: 1rem;
          }

          /* Featured products grid */
          .product-div {
            display: grid;
          }

          .button-container {
            display: flex;
            justify-content: center;
            margin: 40px 0;
          }

          .load-more-btn {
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

          /* Workshop photo strip */
          .banner {
            max-width: 1200px;
            margin: 20px auto 50px;
            background-color: var(--af-green);
            border-radius: 28px;
            position: relative;
            padding: 24px 10px 10px;
            overflow: hidden;
          }

          .banner-h2 {
            text-align: center;
            padding: 5px 10px;
            color: var(--af-cream);
          }

          .image-banner {
            display: flex;
            justify-content: center;
            margin: 20px auto;
            align-items: center;
          }

          .image-container {
            display: flex;
            transition: transform 0.1s linear;
          }

          .featured-image {
            border-radius: 50%;
            object-fit: cover;
            margin-left: -40px;
            border: 4px solid var(--af-green);
          }

          /* Meet Anne */
          .story {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: 40px;
            align-items: center;
            max-width: 1100px;
            margin: 60px auto;
            padding: 30px;
            background-color: var(--af-card);
            border: 1px solid var(--af-line);
            border-radius: 28px;
            box-shadow: var(--af-shadow);
          }

          .story-image-wrap {
            border-radius: 20px;
            overflow: hidden;
            aspect-ratio: 1 / 1;
          }

          .story-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .story-text p {
            color: var(--af-muted);
            line-height: 1.7;
          }

          .story-text .hero-eyebrow {
            color: var(--af-terracotta);
          }

          .story-text h2 {
            font-size: clamp(1.8rem, 3vw, 2.4rem);
            margin-bottom: 16px;
          }

          /* Media Queries */
          @media (max-width: 480px) {
            .product-div {
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
            }
          }

          .featured-image {
            width: 150px;
            height: 150px;
          }

          @media (min-width: 481px) and (max-width: 768px) {
            .product-div {
              grid-template-columns: repeat(3, 1fr);
              gap: 14px;
            }
            .featured-image {
              width: 200px;
              height: 200px;
            }
          }

          @media (min-width: 769px) and (max-width: 1024px) {
            .product-div {
              grid-template-columns: repeat(3, 1fr);
              gap: 24px;
            }
            .featured-image {
              width: 220px;
              height: 220px;
            }
          }

          @media (min-width: 1025px) {
            .product-div {
              grid-template-columns: repeat(4, 1fr);
              gap: 24px;
            }
            .featured-image {
              width: 220px;
              height: 220px;
            }
          }

          @media (max-width: 860px) {
            .hero,
            .story {
              grid-template-columns: 1fr;
              padding: 24px;
              gap: 24px;
            }

            .hero-image-wrap {
              order: -1;
              aspect-ratio: 4 / 3;
            }

            .category-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
            }
          }

          @media (max-width: 480px) {
            .products-section {
              padding: 12px;
            }

            .hero,
            .story {
              padding: 18px;
              border-radius: 20px;
            }

            .category-tile-label {
              font-size: 0.85rem;
              left: 10px;
              bottom: 8px;
            }
          }
        `}
      </style>

      <Contacts />
      <About />
    </section>
  );
};

export default HomePage;
