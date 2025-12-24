import React, { useEffect, useState } from 'react';
import { commentAPI } from '../utils/api';
import './CommentSection.css';

const getUserId = () => {
  let id = localStorage.getItem('visitor_id');
  if (!id) {
    id = 'guest_' + Math.random().toString(36).slice(2, 9);
    localStorage.setItem('visitor_id', id);
  }
  return id;
};

const CommentSection = ({ articleId }) => {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [nickname, setNickname] = useState(localStorage. getItem('visitor_nickname') || '');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadComments();
  }, [articleId]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const data = await commentAPI.getList(articleId);
      setComments(Array.isArray(data) ? data : data?. data || []);
    } catch (err) {
      console.error('Failed to load comments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      alert('请输入评论内容');
      return;
    }

    if (! nickname.trim()) {
      alert('请输入昵称');
      return;
    }

    setSubmitting(true);

    try {
      await commentAPI.create(articleId, {
        nickname:  nickname.trim(),
        content: content.trim(),
        userId: getUserId()
      });

      localStorage.setItem('visitor_nickname', nickname);
      setContent('');
      await loadComments();
    } catch (err) {
      alert('评论失败: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="comment-section">
      <h2>💬 评论区</h2>

      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="昵称"
            value={nickname}
            onChange={(e) => setNickname(e.target. value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="发表你的评论..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            className="form-textarea"
          />
        </div>
        <button 
          type="submit" 
          disabled={submitting || ! content.trim()}
          className="btn-submit"
        >
          {submitting ? '提交中...' : '发表评论'}
        </button>
      </form>

      <div className="comments-list">
        {loading && <div className="loading">加载评论中...</div>}
        {! loading && comments.length === 0 && (
          <div className="no-comments">还没有评论，来发表第一条吧！</div>
        )}
        {comments.map(comment => (
          <div key={comment.id} className="comment-item">
            <div className="comment-header">
              <strong className="comment-nickname">{comment. nickname}</strong>
              <span className="comment-time">
                {new Date(comment.createdAt).toLocaleString('zh-CN')}
              </span>
            </div>
            <div className="comment-content">{comment.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;