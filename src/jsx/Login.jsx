import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/apiClient';
import { CartContext } from '../context/CartContext';
import '../css/Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { setUser } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: { email, password }
      });

      // Čuvanje u sessionStorage i globalnom state-u
      const userData = data.user || data;
      sessionStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      navigate('/');
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2 className="auth-title">Login</h2>

        {error && <p className="error-msg">{error}</p>}

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" className="auth-btn">LOGIN</button>
        </form>

        <div className="auth-switch">
          <p>Don't have an account? <Link to="/register">Create an Account</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;