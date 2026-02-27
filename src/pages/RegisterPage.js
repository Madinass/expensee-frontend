import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import '../styles/auth.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { fullName, email, password, confirmPassword } = formData;
    
    if (!fullName || !email || !password || !confirmPassword) {
      toast.error('Барлық өрістерді толтырыңыз');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Құпиясөздер сәйкес келмейді');
      return;
    }
    
    if (password.length < 6) {
      toast.error('Құпиясөз кемінде 6 таңба болуы керек');
      return;
    }

    try {
      setLoading(true);
      await register(fullName, email, password);
      toast.success('Тіркеу сәтті аяқталды!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Тіркеу қатесі');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Жаңа аккаунт құру</h2>
          <p>Expense Tracker жүйесіне тіркеліңіз</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Аты-жөні</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Аты-жөніңіз"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Құпиясөз</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Құпиясөз"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Құпиясөзді қайталаңыз</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Құпиясөзді қайталаңыз"
              required
            />
          </div>
          
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Тіркелу...' : 'Тіркелу'}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>
            Аккаунтыңыз бар ма? <Link to="/login">Кіру</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;