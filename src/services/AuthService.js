import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth';

const AuthService = {
  login: (username, password) => axios.post(`${API_URL}/login`, { username, password }),
  register: (data) =>
    axios.post(`${API_URL}/register`, data),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
};

export default AuthService;