import { useState, useEffect, useCallback } from 'react';
import { EditorProvider, useEditor } from './context/EditorContext';
import { Toolbar } from './components/Toolbar';
import { Editor, insertTextAtCursor } from './components/Editor';
import { Preview } from './components/Preview';
import { StatusBar } from './components/StatusBar';
import { MobileTabs } from './components/MobileTabs';
import { SplitPane } from './components/SplitPane';
import { useScrollSync } from './hooks/useScrollSync';

function EditorContent() {
  const { activeTab, focusMode, editorRef, previewRef, setContent, toggleFocusMode } = useEditor();
  const [isMobile, setIsMobile] = useState(false);

  // 检测移动端
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 滚动同步
  useScrollSync(editorRef, previewRef, !focusMode && !isMobile);
  useScrollSync(previewRef, editorRef, !focusMode && !isMobile);

  // 监听保存事件
  useEffect(() => {
    const handleSave = () => {
      window.dispatchEvent(new CustomEvent('save-triggered'));
    };

    window.addEventListener('save-triggered', handleSave);
    return () => window.removeEventListener('save-triggered', handleSave);
  }, []);

  // 专注模式退出
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && focusMode) {
        toggleFocusMode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusMode, toggleFocusMode]);

  const handleContentChange = useCallback((content: string) => {
    setContent(content);
  }, [setContent]);

  const handleInsertText = useCallback((before: string, after: string) => {
    insertTextAtCursor(before, after);
  }, []);

  // 移动端显示逻辑
  if (isMobile) {
    return (
      <div className="h-full flex flex-col bg-white dark:bg-dark-bg">
        <Toolbar onInsertText={handleInsertText} />
        <MobileTabs />
        <div className="flex-1 overflow-hidden">
          {activeTab === 'editor' ? (
            <Editor onContentChange={handleContentChange} />
          ) : (
            <Preview />
          )}
        </div>
        <StatusBar />
      </div>
    );
  }

  // 桌面端分屏视图
  return (
    <div className="h-full flex flex-col bg-white dark:bg-dark-bg">
      <Toolbar onInsertText={handleInsertText} />
      <div className="flex-1 overflow-hidden">
        <SplitPane
          left={<Editor onContentChange={handleContentChange} />}
          right={<Preview />}
        />
      </div>
      <StatusBar />
    </div>
  );
}

function App() {
  return (
    <EditorProvider>
      <EditorContent />
    </EditorProvider>
  );
}

export default App;
