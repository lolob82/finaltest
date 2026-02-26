import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaBolt, FaSpa, FaShieldAlt, FaChild } from 'react-icons/fa';
import './Products.css';

const Products = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const products = [
    { 
      id: 1, 
      name: "Energy Boost Complex", 
      price: 29.99, 
      category: "vitality",
      line: "Vitality Line",
      description: "Natural energy booster with cold-extracted active ingredients",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400" 
    },
    { 
      id: 2, 
      name: "Daily Vitality Capsules", 
      price: 34.99, 
      category: "vitality",
      line: "Vitality Line",
      description: "Complete daily supplement for sustained energy",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400" 
    },
    { 
      id: 3, 
      name: "Stress Relief Formula", 
      price: 32.99, 
      category: "serenity",
      line: "Serenity Line",
      description: "Anti-stress solution with natural calming ingredients",
      image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400" 
    },
    { 
      id: 4, 
      name: "Calm & Balance", 
      price: 36.99, 
      category: "serenity",
      line: "Serenity Line",
      description: "Promotes relaxation and emotional balance",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400" 
    },
    { 
      id: 5, 
      name: "Immune Defense Plus", 
      price: 38.99, 
      category: "immunity",
      line: "Immunity Line",
      description: "Natural defense reinforcement with organic ingredients",
      image: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400" 
    },
    { 
      id: 6, 
      name: "Immunity Shield", 
      price: 35.99, 
      category: "immunity",
      line: "Immunity Line",
      description: "Strengthens natural defenses year-round",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" 
    },
    { 
      id: 7, 
      name: "Kids Vitality Gummies", 
      price: 25.99, 
      category: "children",
      line: "Children's Line",
      description: "Supplements adapted for younger users, delicious taste",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400" 
    },
    { 
      id: 8, 
      name: "Junior Immune Support", 
      price: 27.99, 
      category: "children",
      line: "Children's Line",
      description: "Gentle immune support for children aged 4-12",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400" 
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: null },
    { id: 'vitality', name: 'Vitality Line', icon: <FaBolt /> },
    { id: 'serenity', name: 'Serenity Line', icon: <FaSpa /> },
    { id: 'immunity', name: 'Immunity Line', icon: <FaShieldAlt /> },
    { id: 'children', name: "Children's Line", icon: <FaChild /> }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="products-page">
      <section className="products-hero">
        <h1>Our Products</h1>
        <p>Food supplements of excellence, combining tradition and innovation</p>
        <p className="price-range">€25 - €45 per month of treatment</p>
      </section>

      <section className="product-lines">
        <div className="lines-intro">
          <h2>Our Four Product Lines</h2>
          <p>Each line is developed with our unique cold extraction process, preserving the integrity of active ingredients</p>
        </div>
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.icon && <span className="cat-icon">{cat.icon}</span>}
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      <section className="products-grid">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="product-card"
          >
            <div className="product-badge">{product.line}</div>
            <div className="product-image" onClick={() => setSelectedImage(product.image)}>
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <p className="product-price">€{product.price}</p>
              <button 
                className="buy-button"
                onClick={() => addToCart(product)}
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="product-features">
        <h2>What Makes Our Products Unique</h2>
        <div className="features-grid">
          <div className="feature-item">
            <h3>100% Natural Ingredients</h3>
            <p>Carefully selected from French biodiversity</p>
          </div>
          <div className="feature-item">
            <h3>Cold Extraction Process</h3>
            <p>Patented method preserving active ingredients</p>
          </div>
          <div className="feature-item">
            <h3>Synergistic Formulation</h3>
            <p>Ingredients work together for maximum effectiveness</p>
          </div>
          <div className="feature-item">
            <h3>Eco-Responsible Packaging</h3>
            <p>100% recyclable materials</p>
          </div>
          <div className="feature-item">
            <h3>European Certified</h3>
            <p>Organic certification and quality standards</p>
          </div>
          <div className="feature-item">
            <h3>Complete Traceability</h3>
            <p>Full transparency on ingredient origins</p>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content">
            <img src={selectedImage} alt="Product" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
