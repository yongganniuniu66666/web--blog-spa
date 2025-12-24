import React, { useState } from 'react';
import './CodeCopyButton.css';

const CodeCopyButton = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <button
      className={`code-copy-btn ${copied ? 'copied' : ''}`}
      onClick={handleCopy}
      title={copied ? '已复制！' : '复制代码'}
    >
      {copied ?  '✅ 已复制' : '📋 复制'}
    </button>
  );
};

export default CodeCopyButton;