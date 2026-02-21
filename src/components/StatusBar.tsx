import { useEditor } from '../context/EditorContext';
import { countWords, countCharacters } from '../utils/fileUtils';
import { FileText, Type, Hash } from 'lucide-react';

export function StatusBar() {
  const { content, cursorPosition, focusMode } = useEditor();

  const wordCount = countWords(content);
  const charCount = countCharacters(content);

  return (
    <div className={`no-print h-[30px] flex items-center justify-between px-4 border-t bg-white dark:bg-dark-bg border-light-border dark:border-dark-border text-xs text-gray-500 dark:text-gray-400 focus-mode-transition ${focusMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <FileText size={12} />
          字数: {wordCount}
        </span>
        <span className="flex items-center gap-1">
          <Type size={12} />
          字符: {charCount}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <Hash size={12} />
        行 {cursorPosition.line}: 列 {cursorPosition.column}
      </div>
    </div>
  );
}
