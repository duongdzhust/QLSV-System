
import React, { useState } from 'react';
import AuthService from '../services/AuthService';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await AuthService.login(username, password);
      // Nếu backend trả về "Bearer ..." thì chỉ lưu token, role lấy từ backend hoặc decode nếu có
      let token = res.data.token || res.data;
      let role = res.data.role;
      if (typeof token === 'string' && token.startsWith('Bearer ')) {
        token = token.replace('Bearer ', '');
      }
      localStorage.setItem('token', token);
      if (role) localStorage.setItem('role', role);
      navigate('/');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>Don't have an account? <span onClick={() => navigate('/register')} className="link">Register</span></p>
    </div>
  );
};

export default LoginPage;
