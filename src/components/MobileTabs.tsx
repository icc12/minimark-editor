import { useEditor } from '../context/EditorContext';
import { Edit3, Eye } from 'lucide-react';

export function MobileTabs() {
  const { activeTab, setActiveTab, focusMode } = useEditor();

  if (focusMode) return null;

  return (
    <div className="no-print md:hidden flex border-b border-light-border dark:border-dark-border bg-white dark:bg-dark-bg">
      <button
        onClick={() => setActiveTab('editor')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors relative ${
          activeTab === 'editor'
            ? 'text-light-accent dark:text-dark-accent'
            : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <Edit3 size={16} />
        编辑器
        {activeTab === 'editor' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-light-accent dark:bg-dark-accent" />
        )}
      </button>
      <button
        onClick={() => setActiveTab('preview')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors relative ${
          activeTab === 'preview'
            ? 'text-light-accent dark:text-dark-accent'
            : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <Eye size={16} />
        预览
        {activeTab === 'preview' && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-light-accent dark:bg-dark-accent" />
        )}
      </button>
    </div>
  );
}
