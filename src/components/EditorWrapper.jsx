import React, { useRef } from 'react';
import '@wangeditor/editor/dist/css/style.css';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import './EditorWrapper.css';

const EditorWrapper = ({ value, onChange, onAutoSave }) => {
  const editorRef = useRef(null);

  return (
    <div className="editor-wrapper">
      <div className="editor-toolbar">
        <Toolbar 
          editor={editorRef. current}
          defaultConfig={{
            MENU_CONF: {}
          }}
          mode="default"
          style={{
            borderBottom: '1px solid var(--border-color)',
            backgroundColor: 'var(--card-bg)',
            color: 'var(--text-color)'
          }}
        />
      </div>
      <Editor
        defaultConfig={{
          placeholder: '开始编写你的文章... \\n\\n支持 Markdown、代码高亮、图片等多种格式',
          MENU_CONF: {}
        }}
        value={value}
        onCreated={(editor) => {
          editorRef.current = editor;
        }}
        onChange={(editor) => {
          const html = editor.getHtml();
          onChange && onChange(html);
          onAutoSave && onAutoSave(html);
        }}
        mode="default"
        style={{
          height: '400px',
          borderLeft: '1px solid var(--border-color)',
          borderRight: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-color)',
          color: 'var(--text-color)',
          borderRadius: '0 0 4px 4px',
          overflow: 'hidden'
        }}
      />
    </div>
  );
};

export default EditorWrapper;