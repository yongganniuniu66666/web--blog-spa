import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { articleAPI } from '../utils/api';
import './ArticleList.css';

const ArticleList = ({ keyword }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await articleAPI.getList({ 
          q: keyword || '',
          limit: 50 
        });
        setArticles(Array.isArray(data) ? data : data?. data || []);
      } catch (err) {
        console.error('Failed to fetch articles:', err);
        setError('加载文章失败，请稍后重试');
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [keyword]);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (articles.length === 0) {
    return (
      <div className="no-articles">
        <p>
          {keyword ? '😢 没有找到匹配的文章' : '📝 暂无文章，敬请期待'}
        </p>
      </div>
    );
  }

  return (
    <div className="article-list">
      {articles.map((article) => (
        <article key={article.id} className="article-card">
          <div className="article-header">
            <Link to={`/article/${article.id}`} className="article-title">
              {article.title}
            </Link>
          </div>
          <p className="article-summary">{article.summary}</p>
          <div className="article-meta">
            <span className="author">✍️ {article.author || '匿名'}</span>
            <span className="date">
              📅 {new Date(article. createdAt).toLocaleDateString('zh-CN')}
            </span>
            <span className="views">👀 {article.views || 0} 次浏览</span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;