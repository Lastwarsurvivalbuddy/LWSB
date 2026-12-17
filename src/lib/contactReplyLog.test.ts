import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { appendReply, parseAdminNotes, replaceHumanNotes } from './contactReplyLog.ts'

describe('contact reply log', () => {
  it('appends a reply under the existing note and reads it back', () => {
    const first = appendReply('Called them yesterday.', {
      at: '2026-12-17T18:00:00.000Z',
      channel: 'email',
      message: 'Thanks for the report.',
      status: 'in_progress',
    })
    const second = appendReply(first, {
      at: '2026-12-17T19:00:00.000Z',
      channel: 'both',
      message: 'Fixed in the next build.',
      status: 'resolved',
    })
    const parsed = parseAdminNotes(second)
    assert.equal(parsed.notes, 'Called them yesterday.')
    assert.equal(parsed.replies.length, 2)
    assert.equal(parsed.replies[0].channel, 'email')
    assert.equal(parsed.replies[1].message, 'Fixed in the next build.')
  })

  it('keeps the reply log when the human note is replaced', () => {
    const logged = appendReply('old note', {
      at: '2026-12-17T18:00:00.000Z',
      channel: 'in-app',
      message: 'Check your dashboard.',
    })
    const replaced = replaceHumanNotes(logged, 'new note')
    const parsed = parseAdminNotes(replaced)
    assert.equal(parsed.notes, 'new note')
    assert.equal(parsed.replies.length, 1)
    assert.equal(parsed.replies[0].channel, 'in-app')
  })

  it('treats a plain note with no log as human text', () => {
    const parsed = parseAdminNotes('just a note')
    assert.equal(parsed.notes, 'just a note')
    assert.deepEqual(parsed.replies, [])
    assert.equal(replaceHumanNotes('just a note', 'edited'), 'edited')
  })
})
