import React from 'react';
import './ShareModal.css';

const ShareModal = ({ title, url, onClose }) => {
  const handleCopyLink = () => {
    navigator. clipboard.writeText(url);
    alert('链接已复制到剪贴板！');
  };

  const handleShareWeibo = () => {
    const weiboUrl = `https://service.weibo.com/share/share. php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
    window.open(weiboUrl, '_blank', 'width=600,height=400');
  };

  const handleShareQQ = () => {
    const qqUrl = `https://sns.qzone.qq.com/cgi-bin/qzoneshare/cgi_qzoneshare_onekey?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
    window.open(qqUrl, '_blank', 'width=600,height=400');
  };

  const handleShareTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="share-modal">
        <div className="modal-header">
          <h3>分享这篇文章</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-content">
          <div className="share-option">
            <button className="share-btn copy-btn" onClick={handleCopyLink}>
              🔗 复制链接
            </button>
            <p className="share-desc">复制文章链接</p>
          </div>

          <div className="share-option">
            <button className="share-btn weibo-btn" onClick={handleShareWeibo}>
              📱 分享到微博
            </button>
            <p className="share-desc">分享到新浪微博</p>
          </div>

          <div className="share-option">
            <button className="share-btn qq-btn" onClick={handleShareQQ}>
              💬 分享到QQ空间
            </button>
            <p className="share-desc">分享到QQ和QQ空间</p>
          </div>

          <div className="share-option">
            <button className="share-btn twitter-btn" onClick={handleShareTwitter}>
              🐦 分享到Twitter
            </button>
            <p className="share-desc">分享到Twitter</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-close" onClick={onClose}>关闭</button>
        </div>
      </div>
    </>
  );
};

export default ShareModal;