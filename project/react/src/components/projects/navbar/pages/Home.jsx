
import { NavLink, useLoaderData } from "react-router-dom";
import "../style/home.css";

const Home = () => {
  useLoaderData();
  return (
    <>
      <main className="home-page">

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">NEW COLLECTION 2026</span>

            <h1>
              Discover the Latest
              <span> Gadgets & Electronics</span>
            </h1>

            <p>
              Explore the latest technology and discover
              amazing products at unbeatable prices.
            </p>

            <NavLink to="/products" className="shop-btn">
              Shop Now →
            </NavLink>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
            />
          </div>
        </section>

        {/* Categories */}
        <section className="category-section">
          <div className="section-heading">
            <h2>Shop By Category</h2>
            <p>Explore our popular categories</p>
          </div>

          <div className="category-container">

            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" alt="Laptop" />
              <h3>Laptops</h3>
            </div>

            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" alt="Headphones" />
              <h3>Headphones</h3>
            </div>

            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" alt="Mobile" />
              <h3>Mobiles</h3>
            </div>

            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" alt="Watch" />
              <h3>Smart Watches</h3>
            </div>

          </div>
        </section>

        {/* Featured Products */}
        <section className="featured-section">
          <div className="section-heading">
            <h2>Featured Products</h2>
            <p>Check out our latest products</p>
          </div>

          <div className="featured-container">

            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" alt="Headphones" />
              <h3>Wireless Headphones</h3>
              <p className="product-price">₹2,499</p>
              <NavLink to="/products" className="product-btn">
                View Product
              </NavLink>
            </div>

            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" alt="Watch" />
              <h3>Smart Watch</h3>
              <p className="product-price">₹3,999</p>
              <NavLink to="/products" className="product-btn">
                View Product
              </NavLink>
            </div>

            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" alt="Laptop" />
              <h3>Premium Laptop</h3>
              <p className="product-price">₹49,999</p>
              <NavLink to="/products" className="product-btn">
                View Product
              </NavLink>
            </div>

            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" alt="Mobile" />
              <h3>Smartphone</h3>
              <p className="product-price">₹19,999</p>
              <NavLink to="/products" className="product-btn">
                View Product
              </NavLink>
            </div>

          </div>
        </section>

        {/* Offer Banner */}
        <section className="offer-section">
          <div>
            <span>LIMITED TIME OFFER</span>
            <h2>Upgrade Your Lifestyle!</h2>
            <p>Get amazing deals on your favourite gadgets.</p>
            <NavLink to="/products" className="offer-btn">
              Explore Now →
            </NavLink>
          </div>
        </section>

      </main>
    </>
  );
};

export default Home;
