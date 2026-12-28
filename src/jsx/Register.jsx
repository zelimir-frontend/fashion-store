import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/apiClient';
import '../css/Auth.css';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Osnovna validacija i slanje zahteva na API
  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);

    // Provera uslova lozinke (8-25 karaktera, 1 broj, 1 veliko, 1 malo slovo)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,25}$/;
    if (!passwordRegex.test(password)) {
      setError("Password must be 8-25 characters long and include at least 1 number, 1 uppercase and 1 lowercase letter.");
      return;
    }

    try {
      // API traži username i email, gde je username isti kao email
      await apiRequest("/users", {
        method: "POST",
        body: { username: email, email, password, birthdate }
      });

      setSuccess("Account created successfully! Redirecting to login...");
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError("Registration failed. Email might already be in use.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2 className="auth-title">Create an Account</h2>
        
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label>Email *</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Create a password *</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <small className="form-hint">8-25 characters only 1 number 1 uppercase 1 lowercase</small>
          </div>

          <div className="form-group">
            <label>Date of birth *</label>
            <input 
              type="text" 
              placeholder="MM / DD / YYYY" 
              value={birthdate} 
              onChange={(e) => setBirthdate(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" className="auth-btn">CREATE AN ACCOUNT</button>
        </form>

        <div className="auth-switch">
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;