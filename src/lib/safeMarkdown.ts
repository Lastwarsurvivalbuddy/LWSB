// Small markdown parser for admin display.
// Output is a data tree. The renderer turns it into React text nodes,
// so raw HTML in the source stays visible text and is never injected.

export type MdInline =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'code'; text: string }

export type MdBlock =
  | { type: 'p'; inlines: MdInline[] }
  | { type: 'h'; level: 1 | 2 | 3; inlines: MdInline[] }
  | { type: 'ul'; items: MdInline[][] }
  | { type: 'ol'; items: MdInline[][] }

export function parseInlines(input: string): MdInline[] {
  const out: MdInline[] = []
  let buffer = ''
  let index = 0

  const flush = () => {
    if (!buffer) return
    out.push({ type: 'text', text: buffer })
    buffer = ''
  }

  while (index < input.length) {
    if (input.startsWith('**', index)) {
      const end = input.indexOf('**', index + 2)
      if (end !== -1) {
        flush()
        out.push({ type: 'bold', text: input.slice(index + 2, end) })
        index = end + 2
        continue
      }
    }
    if (input[index] === '`') {
      const end = input.indexOf('`', index + 1)
      if (end !== -1) {
        flush()
        out.push({ type: 'code', text: input.slice(index + 1, end) })
        index = end + 1
        continue
      }
    }
    if (input[index] === '*' && input[index + 1] !== '*') {
      const end = input.indexOf('*', index + 1)
      if (end !== -1 && input[end - 1] !== '*' && input[end + 1] !== '*') {
        flush()
        out.push({ type: 'italic', text: input.slice(index + 1, end) })
        index = end + 1
        continue
      }
    }
    buffer += input[index]
    index++
  }

  flush()
  return out
}

export function parseMarkdown(source: string): MdBlock[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const blocks: MdBlock[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index++
      continue
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(line)
    if (heading) {
      const level = heading[1].length as 1 | 2 | 3
      blocks.push({ type: 'h', level, inlines: parseInlines(heading[2]) })
      index++
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      const items: MdInline[][] = []
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(parseInlines(lines[index].replace(/^[-*]\s+/, '')))
        index++
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: MdInline[][] = []
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(parseInlines(lines[index].replace(/^\d+\.\s+/, '')))
        index++
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    const paragraph = [line]
    index++
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,3})\s+/.test(lines[index]) &&
      !/^[-*]\s+/.test(lines[index]) &&
      !/^\d+\.\s+/.test(lines[index])
    ) {
      paragraph.push(lines[index])
      index++
    }
    blocks.push({ type: 'p', inlines: parseInlines(paragraph.join(' ')) })
  }

  return blocks
}
