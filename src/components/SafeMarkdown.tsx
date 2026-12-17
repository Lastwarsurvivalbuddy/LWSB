import { parseMarkdown, type MdInline } from '@/lib/safeMarkdown'

function InlineRun({ inlines }: { inlines: MdInline[] }) {
  return (
    <>
      {inlines.map((part, index) => {
        if (part.type === 'bold') return <strong key={index} className="font-semibold text-zinc-100">{part.text}</strong>
        if (part.type === 'italic') return <em key={index}>{part.text}</em>
        if (part.type === 'code') {
          return (
            <code key={index} className="font-mono text-[11px] bg-zinc-900 px-1 py-0.5 rounded text-amber-200/90">
              {part.text}
            </code>
          )
        }
        return <span key={index}>{part.text}</span>
      })}
    </>
  )
}

export default function SafeMarkdown({ text }: { text: string }) {
  const blocks = parseMarkdown(text)
  if (blocks.length === 0) return null

  return (
    <div className="space-y-2 text-xs text-zinc-300 leading-relaxed">
      {blocks.map((block, index) => {
        if (block.type === 'h') {
          return (
            <p key={index} className="font-semibold text-zinc-100">
              <InlineRun inlines={block.inlines} />
            </p>
          )
        }
        if (block.type === 'ul') {
          return (
            <ul key={index} className="list-disc pl-4 space-y-1">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}><InlineRun inlines={item} /></li>
              ))}
            </ul>
          )
        }
        if (block.type === 'ol') {
          return (
            <ol key={index} className="list-decimal pl-4 space-y-1">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}><InlineRun inlines={item} /></li>
              ))}
            </ol>
          )
        }
        return (
          <p key={index}>
            <InlineRun inlines={block.inlines} />
          </p>
        )
      })}
    </div>
  )
}
