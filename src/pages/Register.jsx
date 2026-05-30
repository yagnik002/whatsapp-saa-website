import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/auth.css';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: '',
    ownerName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/customer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeName: formData.storeName,
          ownerName: formData.ownerName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          password: formData.password,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setFormData({
          storeName: '',
          ownerName: '',
          email: '',
          phoneNumber: '',
          password: '',
          confirmPassword: '',
          address: '',
          city: '',
          state: '',
          postalCode: '',
          country: ''
        });
        setStep(1);
        
        // Redirect to admin panel after 3 seconds
        setTimeout(() => {
          window.location.href = `http://localhost:3001?email=${data.user.email}`;
        }, 3000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-form-container">
            <div className="success-container">
              <div className="success-icon">✓</div>
              <h1>Store Created Successfully!</h1>
              <p>Your store has been registered. You'll be redirected to your admin dashboard shortly.</p>
              <div className="success-details">
                <p><strong>Store Email:</strong> {formData.email}</p>
                <p>You can now log in and manage your store inventory, invoices, and customers.</p>
              </div>
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => window.location.href = 'http://localhost:3001'}
              >
                Go to Admin Panel Now
              </button>
            </div>
          </div>

          <div className="auth-image">
            <div className="feature-list">
              <div className="feature">
                <span className="icon">✓</span>
                <p>Store created successfully</p>
              </div>
              <div className="feature">
                <span className="icon">✓</span>
                <p>Ready to manage products</p>
              </div>
              <div className="feature">
                <span className="icon">✓</span>
                <p>Create invoices instantly</p>
              </div>
              <div className="feature">
                <span className="icon">✓</span>
                <p>Add team members</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Create Your Store</h1>
            <p>Join thousands of store owners managing their business with WhatsApp</p>
          </div>

          {step === 1 ? (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="auth-form">
              <div className="form-group">
                <label htmlFor="storeName">Store Name</label>
                <input
                  type="text"
                  id="storeName"
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleChange}
                  placeholder="FreshKart"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="ownerName">Owner Name</label>
                <input
                  type="text"
                  id="ownerName"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="+919876543210"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full">
                Next Step → Address Info
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Market Street"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Delhi"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Delhi"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="110001"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="country">Country</label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="India"
                    required
                  />
                </div>
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-buttons">
                <button type="button" className="btn btn-outline btn-lg" onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                  {loading ? 'Creating Store...' : 'Create Store →'}
                </button>
              </div>
            </form>
          )}

          <div className="auth-footer">
            <p>Already have a store? <Link to="/">Back to Home</Link></p>
          </div>
        </div>

        <div className="auth-image">
          <div className="feature-list">
            <div className="feature">
              <span className="icon">✓</span>
              <p>Free forever plan</p>
            </div>
            <div className="feature">
              <span className="icon">✓</span>
              <p>No credit card required</p>
            </div>
            <div className="feature">
              <span className="icon">✓</span>
              <p>Setup in 2 minutes</p>
            </div>
            <div className="feature">
              <span className="icon">✓</span>
              <p>24/7 customer support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
