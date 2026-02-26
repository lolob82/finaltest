import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaLeaf, FaHeart, FaShieldAlt, FaChild } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState({ customers: 0, products: 0, satisfaction: 0 });

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        setStats({
          customers: Math.floor((10000 / steps) * step),
          products: Math.floor((50 / steps) * step),
          satisfaction: Math.floor((98 / steps) * step)
        });
        if (step >= steps) clearInterval(timer);
      }, increment);
    };
    animateStats();
  }, []);

  return (
    <div className="home">
      <section className="hero-section">
        <div className="video-container">
          <video autoPlay loop muted playsInline className="hero-video">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="hero-content"
            >
              <h1>NatureMama Heritage</h1>
              <p className="hero-tagline">The power of nature for your well-being</p>
              <p className="hero-subtitle">A fusion of ancestral plant wisdom with modern science</p>
              <Link to="/products" className="cta-button">Discover Our Products</Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="stats-banner">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="stat-item"
        >
          <h2>{stats.customers.toLocaleString()}+</h2>
          <p>Happy Customers</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="stat-item"
        >
          <h2>{stats.products}+</h2>
          <p>Natural Products</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="stat-item"
        >
          <h2>{stats.satisfaction}%</h2>
          <p>Satisfaction Rate</p>
        </motion.div>
      </section>

      <section className="intro-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="intro-content"
        >
          <h2>Born in the French Alps</h2>
          <p>
            NatureMama Heritage embodies the meeting of ancestral plant wisdom and modern 
            scientific innovation. Our journey began in 2023, inspired by the richness of 
            French biodiversity and the desire to offer natural solutions accessible to all.
          </p>
          <p>
            We are committed to creating food supplements of excellence, in harmony with 
            nature and respectful of the environment.
          </p>
        </motion.div>
      </section>

      <section className="product-lines-section">
        <h2>Our Four Product Lines</h2>
        <p className="section-subtitle">Each developed with our unique cold extraction process</p>
        <div className="lines-grid">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="line-card"
          >
            <FaLeaf className="line-icon" />
            <h3>Vitality Line</h3>
            <p>Natural energy boosters for sustained vitality throughout your day</p>
            <Link to="/products" className="line-link">Explore →</Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="line-card"
          >
            <FaHeart className="line-icon" />
            <h3>Serenity Line</h3>
            <p>Anti-stress solutions promoting relaxation and emotional balance</p>
            <Link to="/products" className="line-link">Explore →</Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="line-card"
          >
            <FaShieldAlt className="line-icon" />
            <h3>Immunity Line</h3>
            <p>Natural defense reinforcement to strengthen your immune system</p>
            <Link to="/products" className="line-link">Explore →</Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="line-card"
          >
            <FaChild className="line-icon" />
            <h3>Children's Line</h3>
            <p>Supplements specially adapted for younger users' well-being</p>
            <Link to="/products" className="line-link">Explore →</Link>
          </motion.div>
        </div>
      </section>

      <section className="video-section">
        <h2>Discover Our Story</h2>
        <div className="youtube-container">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="NatureMama Heritage Story"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <section className="cta-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="cta-content"
        >
          <h2>Ready to Start Your Wellness Journey?</h2>
          <p>Discover our range of natural food supplements, from €25 to €45 per month</p>
          <div className="cta-buttons">
            <Link to="/products" className="cta-btn primary">Shop Now</Link>
            <Link to="/history" className="cta-btn secondary">Learn More</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
