import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaRecycle, FaTree, FaHandHoldingHeart, FaCertificate, FaUsers } from 'react-icons/fa';
import './Commitments.css';

const Commitments = () => {
  return (
    <div className="commitments-page">
      <section className="commitments-hero">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="commitments-hero-content"
        >
          <h1>Our Commitments</h1>
          <p>A sincere sustainable commitment for future generations</p>
        </motion.div>
      </section>

      <section className="main-commitments">
        <div className="commitment-intro">
          <h2>Our Sustainable Promise</h2>
          <p>
            At NatureMama Heritage, sustainability is not just a word—it's the foundation 
            of everything we do. We are committed to creating products that honor both 
            nature and the communities we serve.
          </p>
        </div>

        <div className="commitments-grid">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="commitment-card"
          >
            <div className="commitment-icon">
              <FaHandHoldingHeart />
            </div>
            <h3>1% for Biodiversity</h3>
            <p>
              1% of our revenue is donated to biodiversity preservation projects, 
              supporting the protection of natural habitats and endangered species.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="commitment-card"
          >
            <div className="commitment-icon">
              <FaRecycle />
            </div>
            <h3>100% Recyclable Packaging</h3>
            <p>
              All our packaging materials are 100% recyclable and eco-responsible, 
              minimizing our environmental footprint.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="commitment-card"
          >
            <div className="commitment-icon">
              <FaTree />
            </div>
            <h3>Active Reforestation</h3>
            <p>
              We participate in active reforestation programs, planting trees to 
              offset our carbon footprint and restore natural ecosystems.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="value-item"
          >
            <FaLeaf className="value-icon" />
            <h3>Naturalness & Quality</h3>
            <p>
              100% natural ingredients, carefully selected from French biodiversity. 
              We prioritize quality and ingredient authenticity in every product.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="value-item"
          >
            <FaCertificate className="value-icon" />
            <h3>Transparency & Traceability</h3>
            <p>
              Complete traceability of our ingredients from source to product. 
              European organic certification and Mission-Driven Company label.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="value-item"
          >
            <FaUsers className="value-icon" />
            <h3>Local Partnerships</h3>
            <p>
              Exclusive partnerships with local French producers, supporting 
              fair trade and sustainable agricultural practices.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="certifications-section">
        <h2>Our Certifications & Labels</h2>
        <div className="certifications-content">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="cert-card"
          >
            <div className="cert-badge">
              <FaCertificate />
            </div>
            <h3>European Organic Certification</h3>
            <p>
              All our products meet strict European organic standards, 
              ensuring the highest quality natural ingredients.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="cert-card"
          >
            <div className="cert-badge">
              <FaLeaf />
            </div>
            <h3>Mission-Driven Company</h3>
            <p>
              Officially recognized as a Mission-Driven Company, committed to 
              social and environmental objectives beyond profit.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="process-section">
        <h2>Our Sustainable Process</h2>
        <div className="process-steps">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="process-step"
          >
            <div className="step-number">1</div>
            <h3>Sustainable Sourcing</h3>
            <p>
              Ingredients sourced from certified organic farms and sustainable 
              wild harvesting practices in France.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="process-step"
          >
            <div className="step-number">2</div>
            <h3>Cold Extraction</h3>
            <p>
              Our patented cold extraction process preserves active ingredients 
              while minimizing energy consumption.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="process-step"
          >
            <div className="step-number">3</div>
            <h3>Eco-Packaging</h3>
            <p>
              Products packaged in 100% recyclable materials with minimal 
              environmental impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="process-step"
          >
            <div className="step-number">4</div>
            <h3>Carbon Offset</h3>
            <p>
              Active participation in reforestation programs to offset our 
              carbon footprint and give back to nature.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="impact-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="impact-content"
        >
          <h2>Our Impact</h2>
          <div className="impact-stats">
            <div className="impact-stat">
              <h3>1%</h3>
              <p>Revenue to biodiversity</p>
            </div>
            <div className="impact-stat">
              <h3>100%</h3>
              <p>Recyclable packaging</p>
            </div>
            <div className="impact-stat">
              <h3>100%</h3>
              <p>Natural ingredients</p>
            </div>
            <div className="impact-stat">
              <h3>0</h3>
              <p>Harmful chemicals</p>
            </div>
          </div>
          <p className="impact-text">
            Together, we're building a sustainable future where wellness and 
            environmental responsibility go hand in hand.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Commitments;
