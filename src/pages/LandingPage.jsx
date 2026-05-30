import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <span className="logo-icon">🤖</span>
              <span className="logo-text">WhatsApp Bot ERP</span>
            </div>
            <div className="nav-buttons">
              <button className="btn btn-primary" onClick={() => navigate('/register')}>
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div>
              <h1 className="hero-title">
                Manage Your Store with <span className="text-gradient">WhatsApp</span>
              </h1>
              <p className="hero-subtitle">
                Complete ERP system for your store. Manage inventory, invoices, customers, and more — all through WhatsApp integration.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/register')}>
                  Start Free Today
                </button>
                <button className="btn btn-outline btn-lg">Watch Demo</button>
              </div>
            </div>
            <div className="hero-image">
              <div className="phone-mockup">
                <div className="phone-notch"></div>
                <div className="phone-content">
                  <div className="chat-message bot">
                    <p>Hi! Your inventory is running low on rice.</p>
                  </div>
                  <div className="chat-message bot">
                    <p>Would you like to reorder?</p>
                  </div>
                  <div className="chat-message user">
                    <p>Yes, reorder 50kg</p>
                  </div>
                  <div className="chat-message bot">
                    <p>✅ Order placed! Estimated delivery: 2 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Powerful Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>WhatsApp Integration</h3>
              <p>Send invoices and notifications directly through WhatsApp</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Inventory Management</h3>
              <p>Track stock levels and get low stock alerts</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Sales Analytics</h3>
              <p>Real-time reports on sales and revenue</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Team Management</h3>
              <p>Add employees and control access with permissions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Reliable</h3>
              <p>99.9% uptime with instant notifications</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Bank-Level Security</h3>
              <p>Enterprise-grade encryption for your data</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Register Your Store</h3>
                <p>Sign up with your store details in 2 minutes</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Connect WhatsApp</h3>
                <p>Link your WhatsApp account to the system</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Start Managing</h3>
                <p>Begin managing inventory, sales, and customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing">
        <div className="container">
          <h2 className="section-title">Simple Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">₹0<span className="period">/month</span></div>
              <button className="btn btn-outline w-full" onClick={() => navigate('/register')}>
                Get Started
              </button>
            </div>
            <div className="pricing-card featured">
              <div className="badge">Most Popular</div>
              <h3>Professional</h3>
              <div className="price">₹499<span className="period">/month</span></div>
              <button className="btn btn-primary w-full" onClick={() => navigate('/register')}>
                Start Free Trial
              </button>
            </div>
            <div className="pricing-card">
              <h3>Enterprise</h3>
              <div className="price">Custom</div>
              <button className="btn btn-outline w-full">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join hundreds of store owners using WhatsApp Bot ERP</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/register')}>
            Start Free Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 WhatsApp Bot ERP. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
