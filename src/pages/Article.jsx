import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { articleAPI } from '../utils/api';
import TOC from '../components/TOC';
import CommentSection from '../components/CommentSection';
import ShareModal from '../components/ShareModal';
import CodeCopyButton from '../components/CodeCopyButton';
import './Article.css';

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showShare, setShowShare] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const data = await articleAPI.getById(id);
        setArticle(data);
        // 更新浏览次数（可选）
        document.title = `${data.title} - 佳欣的博客`;
      } catch (err) {
        console.error('Failed to fetch article:', err);
        setError('加载文章失败，请检查文章ID是否存在');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('确定要删除这篇文章吗？此操作不可撤销。')) {
      try {
        await articleAPI.delete(id);
        alert('文章已删除');
        navigate('/');
      } catch (err) {
        alert('删除失败:  ' + err.message);
      }
    }
  };

  if (loading) {
    return <div className="loading">加载文章中...</div>;
  }

  if (error) {
    return (
      <div className="error">
        {error}
        <button onClick={() => navigate('/')}>返回首页</button>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="error">
        文章不存在
        <button onClick={() => navigate('/')}>返回首页</button>
      </div>
    );
  }

  const markdownComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      const language = match ? match[1] : 'text';
      const codeString = String(children).replace(/\n$/, '');

      return ! inline && match ? (
        <div className="code-block-wrapper">
          <CodeCopyButton code={codeString} />
          <SyntaxHighlighter
            language={language}
            style={prism}
            customStyle={{
              margin: 0,
              borderRadius: '4px',
              fontSize: '14px'
            }}
            {... props}
          >
            {codeString}
          </SyntaxHighlighter>
        </div>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
    h1: ({ children }) => <h1 className="article-h1">{children}</h1>,
    h2: ({ children }) => <h2 className="article-h2">{children}</h2>,
    h3: ({ children }) => <h3 className="article-h3">{children}</h3>,
    h4: ({ children }) => <h4 className="article-h4">{children}</h4>,
    img: ({ src, alt }) => <img src={src} alt={alt} className="article-img" />,
    blockquote: ({ children }) => <blockquote className="article-blockquote">{children}</blockquote>,
    a: ({ href, children }) => (
      <a href={href} target="_blank" rel="noopener noreferrer" className="article-link">
        {children}
      </a>
    ),
    table: ({ children }) => <div className="table-wrapper"><table>{children}</table></div>
  };

  return (
    <div className="article-page">
      <div className="article-container">
        <article className="article-content">
          <header className="article-header">
            <h1 className="article-title">{article.title}</h1>
            <div className="article-info">
              <span className="author">✍️ {article. author || '匿名'}</span>
              <span className="publish-time">
                📅 {new Date(article. createdAt).toLocaleString('zh-CN')}
              </span>
              {article.updatedAt && article.updatedAt !== article.createdAt && (
                <span className="update-time">
                  更新于 {new Date(article.updatedAt).toLocaleString('zh-CN')}
                </span>
              )}
              <span className="views">👀 {article.views || 0}</span>
            </div>
          </header>

          <div className="article-actions">
            <button className="btn-edit" onClick={() => navigate(`/edit/${id}`)}>
              ✏️ 编辑
            </button>
            <button className="btn-delete" onClick={handleDelete}>
              🗑️ 删除
            </button>
            <button className="btn-share" onClick={() => setShowShare(true)}>
              📤 分享
            </button>
          </div>

          <TOC content={article.content} />

          <div className="markdown-body">
            <ReactMarkdown components={markdownComponents}>
              {article.content}
            </ReactMarkdown>
          </div>
        </article>

        <aside className="article-sidebar">
          <div className="sidebar-widget">
            <h3>📊 文章信息</h3>
            <div className="info-item">
              <span className="label">字数</span>
              <span className="value">{article.content?. length || 0}</span>
            </div>
            <div className="info-item">
              <span className="label">浏览</span>
              <span className="value">{article.views || 0}</span>
            </div>
            {article.tags && article.tags.length > 0 && (
              <div className="info-item">
                <span className="label">标签</span>
                <div className="tags">
                  {article.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="article-comments">
        <CommentSection articleId={id} />
      </div>

      {showShare && (
        <ShareModal 
          title={article.title}
          url={window.location.href}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
};

export default Article;