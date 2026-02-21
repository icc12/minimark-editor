import { useEditor } from '../context/EditorContext';
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  Code,
  Link,
  Image,
  Table,
  CheckSquare,
  Copy,
  Download,
  Upload,
  Sun,
  Moon,
  FileCode,
  Printer,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { openFile, downloadFile, exportAsHTML, printDocument, copyToClipboard } from '../utils/fileUtils';

interface ToolbarProps {
  onInsertText: (before: string, after: string) => void;
}

export function Toolbar({ onInsertText }: ToolbarProps) {
  const { title, setTitle, theme, toggleTheme, focusMode, toggleFocusMode, content } = useEditor();

  const handleOpenFile = async () => {
    try {
      const { content: fileContent, filename } = await openFile();
      // 尝试从文件名提取标题
      const extractedTitle = filename.replace(/\.(md|markdown|txt)$/i, '');
      setTitle(extractedTitle);
      // 通过自定义事件传递内容
      window.dispatchEvent(new CustomEvent('file-opened', { detail: { content: fileContent } }));
    } catch (error) {
      console.error('Failed to open file:', error);
    }
  };

  const handleSaveFile = () => {
    downloadFile(content, `${title}.md`, 'text/markdown');
  };

  const handleExportHTML = () => {
    // 需要先获取渲染后的 HTML，这里简化处理
    const previewElement = document.querySelector('.markdown-preview');
    if (previewElement) {
      const htmlContent = exportAsHTML(previewElement.innerHTML, title);
      downloadFile(htmlContent, `${title}.html`, 'text/html');
    }
  };

  const handleCopyHTML = async () => {
    const previewElement = document.querySelector('.markdown-preview');
    if (previewElement) {
      await copyToClipboard(previewElement.innerHTML);
      alert('HTML 已复制到剪贴板');
    }
  };

  const handlePrint = () => {
    printDocument();
  };

  const tools = [
    { icon: Bold, action: () => onInsertText('**', '**'), title: '加粗 (Ctrl+B)' },
    { icon: Italic, action: () => onInsertText('*', '*'), title: '斜体 (Ctrl+I)' },
    { type: 'divider' },
    { icon: Heading1, action: () => onInsertText('# ', ''), title: '标题 1' },
    { icon: Heading2, action: () => onInsertText('## ', ''), title: '标题 2' },
    { icon: Heading3, action: () => onInsertText('### ', ''), title: '标题 3' },
    { type: 'divider' },
    { icon: Quote, action: () => onInsertText('> ', ''), title: '引用' },
    { icon: Code, action: () => onInsertText('`', '`'), title: '行内代码' },
    { type: 'divider' },
    { icon: Link, action: () => onInsertText('[', '](url)'), title: '链接' },
    { icon: Image, action: () => onInsertText('![alt](', ')'), title: '图片' },
    { icon: Table, action: () => onInsertText('\n| 列1 | 列2 |\n|---|---|\n| 内容1 | 内容2 |\n', ''), title: '表格' },
    { icon: CheckSquare, action: () => onInsertText('- [ ] ', ''), title: '任务列表' },
  ];

  return (
    <div className={`no-print h-[50px] flex items-center justify-between px-4 border-b bg-white dark:bg-dark-bg border-light-border dark:border-dark-border focus-mode-transition ${focusMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      {/* 左侧：标题输入 */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="文档标题"
          className="flex-1 min-w-[120px] px-3 py-1.5 text-sm bg-transparent border border-light-border dark:border-dark-border rounded-md focus:outline-none focus:border-light-accent dark:focus:border-dark-accent text-light-text dark:text-dark-text"
        />
      </div>

      {/* 中间：格式化工具 */}
      <div className="hidden md:flex items-center gap-1">
        {tools.map((tool, index) => {
          if (tool.type === 'divider') {
            return (
              <div
                key={`divider-${index}`}
                className="w-px h-5 mx-1 bg-light-border dark:bg-dark-border"
              />
            );
          }
          const Icon = tool.icon!;
          return (
            <button
              key={tool.title}
              onClick={tool.action}
              title={tool.title}
              className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
            >
              <Icon size={18} />
            </button>
          );
        })}
      </div>

      {/* 右侧：操作按钮 */}
      <div className="flex items-center gap-1">
        <button
          onClick={handleCopyHTML}
          title="复制 HTML"
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          <Copy size={18} />
        </button>
        <button
          onClick={handleExportHTML}
          title="导出 HTML"
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          <FileCode size={18} />
        </button>
        <button
          onClick={handlePrint}
          title="打印 / 导出 PDF"
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          <Printer size={18} />
        </button>
        <button
          onClick={handleOpenFile}
          title="打开文件"
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          <Upload size={18} />
        </button>
        <button
          onClick={handleSaveFile}
          title="保存文件 (Ctrl+S)"
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          <Download size={18} />
        </button>
        <div className="w-px h-5 mx-1 bg-light-border dark:bg-dark-border" />
        <button
          onClick={toggleTheme}
          title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          onClick={toggleFocusMode}
          title={focusMode ? '退出专注模式 (Esc)' : '进入专注模式'}
          className="toolbar-btn p-2 rounded-md hover:bg-light-hover dark:hover:bg-dark-hover text-light-text dark:text-dark-text"
        >
          {focusMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>
      </div>
    </div>
  );
}
