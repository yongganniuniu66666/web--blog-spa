import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand-section">
          <Link to="/" className="navbar-brand">
            📝 佳欣的博客
          </Link>
        </div>

        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            首页
          </Link>
          <Link 
            to="/new" 
            className={`nav-link ${isActive('/new') ? 'active' : ''}`}
          >
            ✍️ 发布文章
          </Link>
          <Link 
            to="/drafts" 
            className={`nav-link ${isActive('/drafts') ? 'active' : ''}`}
          >
            📁 草稿箱
          </Link>
        </div>

        <div className="navbar-right">
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            title="切换主题"
          >
            {theme === 'light' ? '🌙 暗黑' : '☀️ 亮色'}
          </button>
        </div>
      </div>

      <div className="navbar-intro">
        <div className="intro-card">
          <div className="intro-item">
            <span className="intro-label">姓名</span>
            <span className="intro-value">刘佳欣</span>
          </div>
          <div className="intro-item">
            <span className="intro-label">性别</span>
            <span className="intro-value">女</span>
          </div>
          <div className="intro-item">
            <span className="intro-label">民族</span>
            <span className="intro-value">汉族</span>
          </div>
          <div className="intro-item">
            <span className="intro-label">班级</span>
            <span className="intro-value">软信2302班</span>
          </div>
          <div className="intro-item">
            <span className="intro-label">爱好</span>
            <span className="intro-value">Web开发 💻</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;