import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllDrafts, deleteDraft, clearAllDrafts, exportDrafts } from '../utils/localDraft';
import './Drafts.css';

const Drafts = () => {
  const [drafts, setDrafts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDrafts();
  }, []);

  const loadDrafts = () => {
    const allDrafts = getAllDrafts();
    setDrafts(allDrafts);
  };

  const handleDeleteDraft = (id) => {
    if (window.confirm('确定要删除这个草稿吗？')) {
      deleteDraft(id);
      loadDrafts();
    }
  };

  const handleClearAllDrafts = () => {
    if (window.confirm('确定要清空所有草稿吗？此操作不可撤销。')) {
      clearAllDrafts();
      loadDrafts();
    }
  };

  const handleEditDraft = (id) => {
    if (id === 'new') {
      navigate('/new');
    } else {
      navigate(`/edit/${id}`);
    }
  };

  const getPreview = (text, length = 100) => {
    const preview = text.substring(0, length);
    return preview + (text.length > length ? '.. .' : '');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;
    
    return date.toLocaleString('zh-CN');
  };

  return (
    <div className="drafts-page">
      <div className="drafts-header">
        <div>
          <h1>📁 草稿箱</h1>
          <p className="subtitle">共 {drafts.length} 篇草稿</p>
        </div>
        {drafts.length > 0 && (
          <div className="header-actions">
            <button className="btn-export" onClick={exportDrafts}>
              📥 导出
            </button>
            <button className="btn-clear" onClick={handleClearAllDrafts}>
              🗑️ 清空
            </button>
          </div>
        )}
      </div>

      {drafts.length === 0 ? (
        <div className="empty-drafts">
          <p>📝 还没有草稿，<a href="/new">立即创建文章</a></p>
        </div>
      ) : (
        <div className="drafts-list">
          {drafts.map((draft) => (
            <div key={draft.id} className="draft-item">
              <div className="draft-info">
                <h3 className="draft-title">
                  {draft.title || '未命名草稿'}
                </h3>
                {draft.summary && (
                  <p className="draft-summary">{getPreview(draft.summary, 100)}</p>
                )}
                {draft.content && ! draft.summary && (
                  <p className="draft-summary">{getPreview(draft. content, 100)}</p>
                )}
                <div className="draft-meta">
                  <span className="word-count">
                    📝 {draft.content?.length || 0} 字符
                  </span>
                  <span className="last-saved">
                    💾 {formatDate(draft.lastSaved)}
                  </span>
                </div>
              </div>
              <div className="draft-actions">
                <button
                  className="btn-edit"
                  onClick={() => handleEditDraft(draft.id)}
                >
                  继续编辑
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeleteDraft(draft.id)}
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Drafts;