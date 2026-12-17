// Reply history lives in contact_submissions.admin_notes so sending a reply
// does not need a new table. Human notes stay above a marked JSON block.

export type ReplyChannel = 'in-app' | 'email' | 'both'

export interface LoggedReply {
  at: string
  channel: ReplyChannel
  message: string
  status?: string | null
}

const MARKER = '<!-- lwsb-replies'

export function parseAdminNotes(raw: string | null | undefined): { notes: string; replies: LoggedReply[] } {
  if (!raw) return { notes: '', replies: [] }
  const idx = raw.indexOf(MARKER)
  if (idx === -1) return { notes: raw, replies: [] }

  const notes = raw.slice(0, idx).replace(/\n+$/, '')
  const block = raw.slice(idx)
  const jsonStart = block.indexOf('\n')
  const end = block.lastIndexOf('-->')
  if (jsonStart === -1 || end === -1 || end <= jsonStart) {
    return { notes: raw, replies: [] }
  }

  try {
    const parsed: unknown = JSON.parse(block.slice(jsonStart + 1, end).trim())
    if (!Array.isArray(parsed)) return { notes, replies: [] }
    const replies = parsed.filter(isLoggedReply)
    return { notes, replies }
  } catch {
    return { notes: raw, replies: [] }
  }
}

export function formatAdminNotes(notes: string, replies: LoggedReply[]): string {
  const human = notes.replace(/\s+$/, '')
  if (replies.length === 0) return human
  const block = `${MARKER}\n${JSON.stringify(replies, null, 2)}\n-->`
  return human ? `${human}\n\n${block}` : block
}

export function appendReply(existing: string | null | undefined, entry: LoggedReply): string {
  const { notes, replies } = parseAdminNotes(existing)
  return formatAdminNotes(notes, [...replies, entry])
}

/** Replace the human note and keep every logged reply. */
export function replaceHumanNotes(existing: string | null | undefined, human: string): string {
  const { replies } = parseAdminNotes(existing)
  return formatAdminNotes(human, replies)
}

export function replyChannelLabel(channel: ReplyChannel): string {
  if (channel === 'in-app') return 'In-app'
  if (channel === 'email') return 'Email'
  return 'In-app + Email'
}

function isLoggedReply(value: unknown): value is LoggedReply {
  if (!value || typeof value !== 'object') return false
  const row = value as Record<string, unknown>
  return (
    typeof row.at === 'string' &&
    (row.channel === 'in-app' || row.channel === 'email' || row.channel === 'both') &&
    typeof row.message === 'string'
  )
}
