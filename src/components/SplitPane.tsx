import React, { useCallback, useEffect, useState, useRef } from 'react';

interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultPosition?: number;
  minPosition?: number;
  maxPosition?: number;
}

export function SplitPane({
  left,
  right,
  defaultPosition = 50,
  minPosition = 20,
  maxPosition = 80,
}: SplitPaneProps) {
  const [position, setPosition] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const newPosition = ((e.clientX - rect.left) / rect.width) * 100;

      setPosition(Math.max(minPosition, Math.min(maxPosition, newPosition)));
    },
    [isDragging, minPosition, maxPosition]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div ref={containerRef} className="flex h-full w-full overflow-hidden">
      {/* 左侧面板 */}
      <div
        className="h-full overflow-hidden"
        style={{ width: `${position}%` }}
      >
        {left}
      </div>

      {/* 分割条 */}
      <div
        className={`resize-handle flex-shrink-0 ${isDragging ? 'dragging' : ''}`}
        onMouseDown={handleMouseDown}
      />

      {/* 右侧面板 */}
      <div
        className="h-full overflow-hidden"
        style={{ width: `${100 - position}%` }}
      >
        {right}
      </div>
    </div>
  );
}
