'use client'

import MDEditor from '@uiw/react-md-editor'

interface MarkdownViewerProps {
  content: string
}

export default function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <div data-color-mode="light">
      <MDEditor.Markdown source={content} />
    </div>
  )
}
