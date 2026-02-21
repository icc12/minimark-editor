import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { useEditor } from '../context/EditorContext';
import 'highlight.js/styles/github.css';

export function Preview() {
  const { content, previewRef, theme } = useEditor();

  const renderedContent = useMemo(() => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          // 自定义代码块渲染
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;

            if (isInline) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }

            return (
              <code className={`${className} language-${match[1]}`} {...props}>
                {children}
              </code>
            );
          },
          // 自定义表格
          table({ children }) {
            return (
              <div className="overflow-x-auto">
                <table>{children}</table>
              </div>
            );
          },
          // 自定义复选框
          input({ type, checked, ...props }) {
            if (type === 'checkbox') {
              return (
                <input
                  type="checkbox"
                  checked={checked}
                  readOnly
                  {...props}
                />
              );
            }
            return <input type={type} {...props} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    );
  }, [content]);

  return (
    <div
      ref={previewRef}
      className="h-full overflow-auto p-6 bg-white dark:bg-dark-bg"
    >
      <div className={`markdown-preview max-w-none ${theme === 'dark' ? 'dark' : ''}`}>
        {renderedContent}
      </div>
    </div>
  );
}
