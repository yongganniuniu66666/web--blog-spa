import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Article from './pages/Article';
import EditArticle from './pages/EditArticle';
import Drafts from './pages/Drafts';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => {
    // 检查localStorage中保存的主题，默认为light
    return localStorage.getItem('blog_theme') || 'light';
  });

  // 当主题改变时，更新DOM和localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('blog_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/: id" element={<Article />} />
          <Route path="/edit/:id" element={<EditArticle />} />
          <Route path="/new" element={<EditArticle />} />
          <Route path="/drafts" element={<Drafts />} />
          {/* 重定向404到首页 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;