import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { articleAPI } from '../utils/api';
import { saveDraft, getDraft, deleteDraft } from '../utils/localDraft';
import EditorWrapper from '../components/EditorWrapper';
import './EditArticle.css';

const EditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    tags: []
  });
  
  const [loading, setLoading] = useState(!! id);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [lastSaved, setLastSaved] = useState(null);

  // 加载文章或草稿
  useEffect(() => {
    const loadArticle = async () => {
      if (isEditing) {
        try {
          const data = await articleAPI.getById(id);
          setFormData({
            title: data.title,
            summary: data.summary,
            content: data.content,
            tags: data.tags || []
          });
        } catch (err) {
          setMessage('加载文章失败');
        } finally {
          setLoading(false);
        }
      } else {
        // 新建文章，尝试加载草稿
        const draft = getDraft('new');
        if (draft) {
          setFormData({
            title: draft.title || '',
            summary: draft.summary || '',
            content: draft. content || '',
            tags: draft.tags || []
          });
          setLastSaved(draft. lastSaved);
        }
        setLoading(false);
      }
    };

    loadArticle();
  }, [id, isEditing]);

  // 自动保存草稿
  useEffect(() => {
    if (isEditing) return; // 编辑时不自动保存到草稿

    const timer = setTimeout(() => {
      if (formData.title || formData.summary || formData. content) {
        saveDraft('new', formData);
        setLastSaved(new Date());
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [formData, isEditing]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ... prev,
      [name]: value
    }));
  };

  const handleContentChange = (value) => {
    setFormData(prev => ({
      ...prev,
      content: value
    }));
  };

  const handlePublish = async () => {
    if (!formData.title. trim()) {
      setMessage('❌ 请输入文章标题');
      return;
    }

    setSaving(true);
    setMessage('');

    try {
      const now = new Date().toISOString();
      const data = {
        title: formData.title. trim(),
        summary: formData.summary. trim(),
        content: formData.content,
        author: '刘佳欣',
        tags: formData.tags
      };

      if (isEditing) {
        // 更新文章仅更新时间，避免丢失其他字段
        await articleAPI.update(id, { ...data, updatedAt: now });
        setMessage('✅ 文章更新成功');
        setTimeout(() => navigate(`/article/${id}`), 1500);
      } else {
        // 新建文章补充创建/更新时间与初始浏览数
        const result = await articleAPI.create({
          ...data,
          createdAt: now,
          updatedAt: now,
          views: 0
        });
        deleteDraft('new');
        setMessage('✅ 文章发布成功');
        setTimeout(() => navigate(`/article/${result.id}`), 1500);
      }
    } catch (err) {
      console.error('Publish error:', err);
      setMessage('❌ 发布失败:  ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDraft = () => {
    if (! isEditing) {
      saveDraft('new', formData);
      setLastSaved(new Date());
      setMessage('✅ 草稿已保存');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="edit-article">
      <div className="edit-header">
        <h1>{isEditing ? '编辑文章' : '✍️ 发布新文章'}</h1>
      </div>

      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <div className="edit-form">
        <div className="form-group">
          <label htmlFor="title">文章标题 *</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="输入文章标题..."
            value={formData.title}
            onChange={handleInputChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="summary">文章摘要</label>
          <textarea
            id="summary"
            name="summary"
            placeholder="简要描述文章内容（选填）"
            value={formData.summary}
            onChange={handleInputChange}
            className="form-textarea"
            rows={2}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">文章标签</label>
          <input
            id="tags"
            type="text"
            placeholder="使用逗号分隔多个标签"
            value={formData.tags.join(', ')}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
            }))}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">文章内容 *</label>
          <EditorWrapper 
            value={formData.content} 
            onChange={handleContentChange}
            onAutoSave={handleSaveDraft}
          />
          <div className="editor-tips">
            💡 提示：支持Markdown语法、代码高亮、图片/视频插入
            {lastSaved && ! isEditing && (
              <span className="last-saved">
                最后保存: {new Date(lastSaved).toLocaleTimeString('zh-CN')}
              </span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            className="btn-primary"
            onClick={handlePublish}
            disabled={saving || !formData.title.trim()}
          >
            {saving ?  '提交中...' : (isEditing ? '✏️ 更新文章' : '📤 发布文章')}
          </button>
          {! isEditing && (
            <button
              className="btn-secondary"
              onClick={handleSaveDraft}
            >
              💾 保存草稿
            </button>
          )}
          <button
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditArticle;