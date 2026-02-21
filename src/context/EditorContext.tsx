import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

interface EditorState {
  content: string;
  title: string;
  theme: 'light' | 'dark';
  focusMode: boolean;
  cursorPosition: { line: number; column: number };
  activeTab: 'editor' | 'preview';
}

interface EditorContextType extends EditorState {
  setContent: (content: string) => void;
  setTitle: (title: string) => void;
  toggleTheme: () => void;
  toggleFocusMode: () => void;
  setCursorPosition: (pos: { line: number; column: number }) => void;
  setActiveTab: (tab: 'editor' | 'preview') => void;
  editorRef: React.RefObject<HTMLDivElement | null>;
  previewRef: React.RefObject<HTMLDivElement | null>;
  splitPosition: number;
  setSplitPosition: (pos: number) => void;
}

const STORAGE_KEY = 'minimark-content';
const TITLE_KEY = 'minimark-title';
const THEME_KEY = 'minimark-theme';

const defaultContent = `# 欢迎使用 MiniMark Editor

这是一个功能强大的 Markdown 编辑器，支持：

- **实时预览** - 所见即所得
- **语法高亮** - 代码块自动着色
- **同步滚动** - 编辑器和预览区同步滚动
- **本地保存** - 自动保存到浏览器
- **主题切换** - 支持浅色/深色模式

## 功能示例

### 代码块
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

### 表格
| 功能 | 状态 |
|------|------|
| 实时预览 | ✅ |
| 语法高亮 | ✅ |
| 同步滚动 | ✅ |

### 任务列表
- [x] 完成基础功能
- [x] 添加主题切换
- [ ] 添加更多功能

> 开始写作吧！
`;

const EditorContext = createContext<EditorContextType | null>(null);

export function EditorProvider({ children }: { children: React.ReactNode }) {
  const [content, setContentState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || defaultContent;
  });

  const [title, setTitleState] = useState(() => {
    return localStorage.getItem(TITLE_KEY) || '未命名文档';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [focusMode, setFocusMode] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [splitPosition, setSplitPosition] = useState(50);

  const editorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // 应用主题
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // 自动保存
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, content);
  }, [content]);

  useEffect(() => {
    localStorage.setItem(TITLE_KEY, title);
  }, [title]);

  const setContent = useCallback((newContent: string) => {
    setContentState(newContent);
  }, []);

  const setTitle = useCallback((newTitle: string) => {
    setTitleState(newTitle);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const toggleFocusMode = useCallback(() => {
    setFocusMode(prev => !prev);
  }, []);

  return (
    <EditorContext.Provider
      value={{
        content,
        title,
        theme,
        focusMode,
        cursorPosition,
        activeTab,
        setContent,
        setTitle,
        toggleTheme,
        toggleFocusMode,
        setCursorPosition,
        setActiveTab,
        editorRef,
        previewRef,
        splitPosition,
        setSplitPosition,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}
