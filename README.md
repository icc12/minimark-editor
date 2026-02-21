# MiniMark Editor

一个功能强大的 Markdown 文本编辑器 Web 应用，采用分屏设计，支持实时渲染预览、语法高亮和即时同步滚动。

## 功能特性

- **分屏视图** - 左右可拖拽调整宽度
- **实时预览** - 输入立即渲染，支持 CommonMark 和 GFM
- **语法高亮** - 编辑器使用 CodeMirror 6，预览区使用 highlight.js
- **同步滚动** - 编辑器和预览区滚动位置同步
- **主题切换** - 支持浅色/深色模式
- **本地保存** - 自动保存到 localStorage，防止数据丢失
- **文件操作** - 打开本地 .md 文件、保存、导出 HTML、打印 PDF
- **拖放支持** - 直接拖拽 .md 文件到编辑器加载内容
- **键盘快捷键** - Ctrl+B 加粗、Ctrl+I 斜体、Ctrl+S 保存
- **专注模式** - 隐藏工具栏，无干扰写作
- **响应式设计** - 移动端自动切换为标签页模式

## 技术栈

- React 18 + TypeScript
- Vite
- CodeMirror 6
- react-markdown + remark-gfm + rehype-highlight
- Tailwind CSS
- Lucide React

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── components/
│   ├── Editor.tsx         # CodeMirror 编辑器
│   ├── Preview.tsx        # Markdown 预览
│   ├── Toolbar.tsx        # 工具栏
│   ├── StatusBar.tsx      # 状态栏
│   ├── MobileTabs.tsx     # 移动端标签页
│   └── SplitPane.tsx      # 可拖拽分屏
├── context/
│   └── EditorContext.tsx  # 状态管理
├── hooks/
│   └── useScrollSync.ts   # 滚动同步
└── utils/
    └── fileUtils.ts       # 文件操作
```

## 许可证

MIT
