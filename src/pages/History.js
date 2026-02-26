import React from 'react';
import { motion } from 'framer-motion';
import { FaMountain, FaLeaf, FaAward, FaHeart } from 'react-icons/fa';
import './History.css';

const History = () => {
  const timeline = [
    { 
      year: 2023, 
      event: "Foundation", 
      description: "Born in the heart of the French Alps, inspired by the richness of French biodiversity" 
    },
    { 
      year: 2023, 
      event: "First Product Line", 
      description: "Launch of our Vitality Line with patented cold extraction process" 
    },
    { 
      year: 2024, 
      event: "Organic Certification", 
      description: "European organic certification and Mission-Driven Company label obtained" 
    },
    { 
      year: 2024, 
      event: "Expansion", 
      description: "Distribution in pharmacies, organic stores, and launch of e-commerce platform" 
    }
  ];

  return (
    <div className="history-page">
      <section className="history-hero">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="history-hero-content"
        >
          <h1>Our History</h1>
          <p className="tagline">The power of nature for your well-being</p>
          <p className="subtitle">A fusion of ancestral plant wisdom with modern science</p>
        </motion.div>
      </section>

      <section className="origin-story">
        <div className="story-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="story-text"
          >
            <h2>Born in the French Alps</h2>
            <p>
              NatureMama Heritage embodies the meeting of ancestral plant wisdom and modern 
              scientific innovation. Our journey began in 2023, inspired by the richness of 
              French biodiversity and the desire to offer natural solutions accessible to all.
            </p>
            <p>
              We are committed to creating food supplements of excellence, in harmony with 
              nature and respectful of the environment. Our mission is to democratize access 
              to high-quality natural solutions while preserving natural resources for future 
              generations.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="story-image"
          >
            <FaMountain className="story-icon" />
          </motion.div>
        </div>
      </section>

      <section className="family-passion-section">
        <h2>Our History: A Family Passion Passed Down Through Generations</h2>
        <div className="passion-timeline">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="passion-card"
          >
            <div className="passion-image">
              <img 
                src="https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600&h=400&fit=crop" 
                alt="French countryside with traditional farmhouse"
              />
            </div>
            <div className="passion-content">
              <div className="passion-label">Roots</div>
              <h3>Family Tradition</h3>
              <p>
                A family passion for natural remedies passed down through generations 
                in the French countryside.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="passion-card"
          >
            <div className="passion-image">
              <img 
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop" 
                alt="Modern laboratory with natural plant extracts"
              />
            </div>
            <div className="passion-content">
              <div className="passion-label">2023</div>
              <h3>Foundation</h3>
              <p>
                NatureMama Heritage was born from the meeting of ancestral secrets 
                and modern scientific validation.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="passion-card"
          >
            <div className="passion-image">
              <img 
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop" 
                alt="Premium natural supplements with organic certification"
              />
            </div>
            <div className="passion-content">
              <div className="passion-label">Today</div>
              <h3>Excellence</h3>
              <p>
                High-quality, certified organic natural food supplements, made in France 
                with complete traceability.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="timeline-section">
        <h2>Our Journey</h2>
        <div className="timeline">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="timeline-item"
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                <h3>{item.event}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="differentiation-section">
        <h2>What Makes Us Different</h2>
        <div className="differentiation-grid">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="diff-card"
          >
            <FaLeaf className="diff-icon" />
            <h3>Complete Traceability</h3>
            <p>Full transparency on the origin and journey of our ingredients</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="diff-card"
          >
            <FaHeart className="diff-icon" />
            <h3>Local Partnerships</h3>
            <p>Exclusive collaborations with French producers</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="diff-card"
          >
            <FaAward className="diff-icon" />
            <h3>Patented Process</h3>
            <p>Cold extraction preserving the integrity of active ingredients</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="diff-card"
          >
            <FaMountain className="diff-icon" />
            <h3>Certified Excellence</h3>
            <p>European organic certification and Mission-Driven Company label</p>
          </motion.div>
        </div>
      </section>

      <section className="philosophy-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="philosophy-content"
        >
          <h2>Our Philosophy</h2>
          <div className="philosophy-text">
            <p>
              At NatureMama Heritage, we believe in the power of nature combined with 
              scientific rigor. Our unique process combines:
            </p>
            <ul className="philosophy-list">
              <li>Cold extraction of active ingredients</li>
              <li>Synergistic ingredient formulation</li>
              <li>Natural preservation methods</li>
              <li>Eco-responsible packaging</li>
            </ul>
            <p className="philosophy-quote">
              "Tradition and modernity, accessibility and premium quality - 
              this is the NatureMama Heritage promise."
            </p>
          </div>
        </motion.div>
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
    </div>
  );
};

export default History;
