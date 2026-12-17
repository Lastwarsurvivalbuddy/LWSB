import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseInlines, parseMarkdown } from './safeMarkdown.ts'

describe('safe markdown', () => {
  it('turns bold, italics, and code into typed runs and leaves HTML as text', () => {
    const inlines = parseInlines('**Two things** and *one* plus `code` <script>alert(1)</script>')
    assert.deepEqual(inlines, [
      { type: 'bold', text: 'Two things' },
      { type: 'text', text: ' and ' },
      { type: 'italic', text: 'one' },
      { type: 'text', text: ' plus ' },
      { type: 'code', text: 'code' },
      { type: 'text', text: ' <script>alert(1)</script>' },
    ])
  })

  it('groups numbered and bullet lines into lists', () => {
    const blocks = parseMarkdown('**Two things to fix**\n\n1. Check the gate\n2. Save the report\n\n- Shield up\n- Heal troops')
    assert.equal(blocks[0].type, 'p')
    assert.equal(blocks[1].type, 'ol')
    assert.equal(blocks[2].type, 'ul')
    if (blocks[1].type === 'ol') {
      assert.equal(blocks[1].items.length, 2)
      assert.equal(blocks[1].items[0][0].type, 'text')
    }
    if (blocks[0].type === 'p') {
      assert.equal(blocks[0].inlines[0].type, 'bold')
    }
  })
})
