import React, { useEffect, useState } from 'react';
import './TOC.css';

const TOC = ({ content }) => {
  const [toc, setToc] = useState([]);

  useEffect(() => {
    // 从markdown内容中提取标题
    const lines = content. split('\n');
    const tocItems = [];
    const idMap = new Map();

    lines.forEach((line, idx) => {
      const match = line.match(/^(#{1,4})\s+(.*)/);
      if (match) {
        const level = match[1].length;
        const text = match[2]. trim();
        
        // 生成唯一ID
        let id = text.toLowerCase()
          .replace(/[^\w\s\u4e00-\u9fa5]/g, '')
          .replace(/\s+/g, '-');
        
        let counter = 1;
        const originalId = id;
        while (idMap.has(id)) {
          id = `${originalId}-${counter}`;
          counter++;
        }
        idMap.set(id, true);

        tocItems.push({
          text,
          level,
          id
        });
      }
    });

    setToc(tocItems);
  }, [content]);

  if (toc.length === 0) return null;

  return (
    <div className="toc">
      <strong>📋 目录</strong>
      <ul>
        {toc.map(item => (
          <li 
            key={item.id} 
            style={{ marginLeft: `${(item.level - 1) * 16}px` }}
            className={`toc-level-${item.level}`}
          >
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TOC;