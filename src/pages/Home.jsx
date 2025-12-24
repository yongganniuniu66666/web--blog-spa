import React, { useState, useEffect } from 'react';
import ArticleList from '../components/ArticleList';
import './Home.css';

const Home = () => {
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');

  // 搜索防抖处理
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <div className="home">
      <div className="home-header">
        <h1>📚 文章列表</h1>
        <p className="subtitle">欢迎来到我的技术博客</p>
      </div>

      <div className="search-container">
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 输入关键词搜索文章..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            aria-label="搜索文章"
          />
          {keyword && (
            <button
              className="search-clear"
              onClick={() => setKeyword('')}
              title="清空搜索"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {keyword && (
        <div className="search-results-info">
          搜索关键词: <strong>{keyword}</strong>
        </div>
      )}

      <ArticleList keyword={debouncedKeyword} />
    </div>
  );
};

export default Home;