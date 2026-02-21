import { useCallback, useEffect, useRef } from 'react';
import CodeMirror, { type ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { oneDark } from '@codemirror/theme-one-dark';
import { languages } from '@codemirror/language-data';
import { useEditor } from '../context/EditorContext';

interface EditorProps {
  onContentChange: (content: string) => void;
}

export function Editor({ onContentChange }: EditorProps) {
  const { theme, setCursorPosition, editorRef, content, setContent } = useEditor();
  const codeMirrorRef = useRef<ReactCodeMirrorRef>(null);

  // 处理文件打开事件
  useEffect(() => {
    const handleFileOpened = (e: CustomEvent<{ content: string }>) => {
      setContent(e.detail.content);
    };

    window.addEventListener('file-opened', handleFileOpened as EventListener);
    return () => {
      window.removeEventListener('file-opened', handleFileOpened as EventListener);
    };
  }, [setContent]);

  // 处理键盘快捷键
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modifier = isMac ? event.metaKey : event.ctrlKey;

    if (modifier && event.key === 'b') {
      event.preventDefault();
      insertFormatting('**', '**');
    } else if (modifier && event.key === 'i') {
      event.preventDefault();
      insertFormatting('*', '*');
    } else if (modifier && event.key === 's') {
      event.preventDefault();
      // 触发保存
      window.dispatchEvent(new CustomEvent('save-triggered'));
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const insertFormatting = (before: string, after: string) => {
    const cm = codeMirrorRef.current?.view;
    if (!cm) return;

    const { from, to } = cm.state.selection.main;
    const selectedText = cm.state.sliceDoc(from, to);
    const newText = before + selectedText + after;

    cm.dispatch({
      changes: { from, to, insert: newText },
      selection: { anchor: from + before.length, head: to + before.length },
    });
    cm.focus();
  };

  // 暴露插入文本的方法给父组件
  useEffect(() => {
    (window as any).insertEditorText = insertFormatting;
    return () => {
      delete (window as any).insertEditorText;
    };
  }, []);

  const handleChange = useCallback((value: string) => {
    onContentChange(value);
  }, [onContentChange]);

  const handleUpdate = useCallback((viewUpdate: any) => {
    if (viewUpdate.selectionSet || viewUpdate.docChanged) {
      const state = viewUpdate.state;
      const pos = state.selection.main.head;
      const line = state.doc.lineAt(pos);
      setCursorPosition({
        line: line.number,
        column: pos - line.from + 1,
      });
    }
  }, [setCursorPosition]);

  // 处理拖放
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.name.match(/\.(md|markdown|txt)$/i)) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          setContent(content);
        };
        reader.readAsText(file);
      }
    }
  };

  return (
    <div
      ref={editorRef}
      className="h-full overflow-hidden"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <CodeMirror
        ref={codeMirrorRef}
        value={content}
        onChange={handleChange}
        onUpdate={handleUpdate}
        extensions={[
          markdown({
            base: markdownLanguage,
            codeLanguages: languages,
          }),
        ]}
        theme={theme === 'dark' ? oneDark : undefined}
        className="h-full"
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: true,
          foldGutter: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          rectangularSelection: true,
          crosshairCursor: false,
          highlightSelectionMatches: true,
        }}
      />
    </div>
  );
}

export function insertTextAtCursor(before: string, after: string) {
  if ((window as any).insertEditorText) {
    (window as any).insertEditorText(before, after);
  }
}
