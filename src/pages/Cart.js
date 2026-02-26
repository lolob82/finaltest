import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';
import './Cart.css';

const Cart = ({ cart, updateQuantity, removeFromCart }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <section className="cart-hero">
          <h1>Shopping Cart</h1>
        </section>
        <div className="empty-cart">
          <FaShoppingBag className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Discover our natural products and start your wellness journey</p>
          <Link to="/products" className="continue-shopping">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <section className="cart-hero">
        <h1>Shopping Cart</h1>
        <p>{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
      </section>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="cart-item"
            >
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-line">{item.line}</p>
                <p className="cart-item-price">€{item.price}</p>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    <FaMinus />
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    <FaPlus />
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="remove-btn"
                >
                  <FaTrash /> Remove
                </button>
              </div>
              <div className="cart-item-total">
                €{(item.price * item.quantity).toFixed(2)}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="cart-summary"
        >
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>€{subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `€${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p className="free-shipping-notice">
              Add €{(50 - subtotal).toFixed(2)} more for free shipping!
            </p>
          )}
          <div className="summary-row total">
            <span>Total</span>
            <span>€{total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <Link to="/products" className="continue-link">
            Continue Shopping
          </Link>

          <div className="cart-benefits">
            <h3>Why Choose NatureMama Heritage?</h3>
            <ul>
              <li>✓ 100% Natural Ingredients</li>
              <li>✓ European Organic Certified</li>
              <li>✓ Free Shipping over €50</li>
              <li>✓ 30-Day Money-Back Guarantee</li>
              <li>✓ Eco-Responsible Packaging</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;
