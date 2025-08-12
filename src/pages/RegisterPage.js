import React, { useState } from 'react';
import AuthService from '../services/AuthService';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const RegisterPage = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('teacher');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMsg('');

    // Check password match
    if (password !== confirm) {
      return setMsg('Passwords must match');
    }

    // Validate theo role
    if (role === 'teacher') {
      if (!fullName || !email) {
        return setMsg('Full name and email are required for Teacher');
      }
    }
    if (role === 'student') {
      if (!fullName) {
        return setMsg('Full name is required for Student');
      }
    }

    // Tạo object gửi backend
    let data = { username, password, role };
    if (role === 'teacher') {
      data.fullName = fullName;
      data.email = email;
    }
    if (role === 'student') {
      data.fullName = fullName;
    }
    // admin không cần thêm field nào khác

    try {
      await AuthService.register(data);
      navigate('/login');
    } catch (err) {
      if (err.response && err.response.data) {
        setMsg(err.response.data.message || 'Registration failed');
      } else {
        setMsg('Registration failed');
      }
    }
  };

  return (
    <div className="login-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>

        {/* Teacher */}
        {role === 'teacher' && (
          <>
            <input
              placeholder="Full Name"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </>
        )}

        {/* Student */}
        {role === 'student' && (
          <input
            placeholder="Full Name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            required
          />
        )}

        {/* Username */}
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          required
        />

        {/* Chọn role */}
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Register</button>
      </form>

      {msg && <p className="error">{msg}</p>}

      <p>
        Already have an account?{' '}
        <span onClick={() => navigate('/login')} className="link">
          Login
        </span>
      </p>
    </div>
  );
};

export default RegisterPage;

