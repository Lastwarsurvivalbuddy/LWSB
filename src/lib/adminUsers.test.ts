import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { queryAdminUsers, type AdminUserRow } from './adminUsers.ts'

function row(partial: Partial<AdminUserRow> & Pick<AdminUserRow, 'id'>): AdminUserRow {
  return {
    email: `${partial.id}@example.com`,
    ign: 'Commander',
    server: 100,
    hq: 20,
    tier: 'free',
    rank: null,
    banned: false,
    flagged: false,
    comped: false,
    joined: '2026-01-01T00:00:00.000Z',
    lastActive: '2026-06-01T00:00:00.000Z',
    totalQuestions: 0,
    lifetimeRevenue: 0,
    referredBy: null,
    welcomed: false,
    ...partial,
  }
}

describe('admin user query', () => {
  const users: AdminUserRow[] = [
    row({ id: 'a', ign: 'Alpha', email: 'alpha@war.com', server: 10, tier: 'pro', rank: 'R1', hq: 30, joined: '2026-03-01T00:00:00.000Z', totalQuestions: 5, lifetimeRevenue: 9.99 }),
    row({ id: 'b', ign: 'Bravo', email: 'bravo@war.com', server: 2000, tier: 'free', rank: 'R5', hq: 15, joined: '2026-01-15T00:00:00.000Z', flagged: true, totalQuestions: 50 }),
    row({ id: 'c', ign: '—', email: 'ghost@war.com', server: null, tier: 'elite', rank: null, hq: null, joined: null, lastActive: null, referredBy: null }),
    row({ id: 'd', ign: 'Delta', email: 'delta@war.com', server: 1032, tier: 'founding', rank: 'R4', hq: 35, joined: '2026-02-01T00:00:00.000Z', comped: true, banned: true, lifetimeRevenue: 99 }),
    row({ id: 'e', ign: 'Echo', email: 'echo@war.com', server: 11, tier: 'alliance', rank: 'R2', hq: 25, joined: '2026-04-01T00:00:00.000Z', totalQuestions: 1 }),
  ]

  it('sorts the whole set, with unset values last, before it slices a page', () => {
    const extra = Array.from({ length: 55 }, (_, i) =>
      row({ id: `p${String(i).padStart(2, '0')}`, server: 100 + i, ign: `Pack${i}`, joined: `2026-05-${String((i % 28) + 1).padStart(2, '0')}T00:00:00.000Z` }),
    )
    const page = queryAdminUsers([...extra, ...users], { sort: 'server', dir: 'desc', page: 0, pageSize: 50 })
    assert.equal(page.total, extra.length + users.length)
    assert.equal(page.users.length, 50)
    assert.equal(page.users[0].server, 2000)
    assert.ok(page.users.every(user => user.server != null))
    const lastPage = queryAdminUsers([...extra, ...users], { sort: 'server', dir: 'desc', page: 1, pageSize: 50 })
    assert.equal(lastPage.users.at(-1)?.server ?? null, null)
  })

  it('keeps R5 ahead of R1 on desc and R1 ahead of R5 on asc, with blanks last either way', () => {
    const desc = queryAdminUsers(users, { sort: 'rank', dir: 'desc' }).users.map(user => user.rank)
    const asc = queryAdminUsers(users, { sort: 'rank', dir: 'asc' }).users.map(user => user.rank)
    assert.deepEqual(desc, ['R5', 'R4', 'R2', 'R1', null])
    assert.deepEqual(asc, ['R1', 'R2', 'R4', 'R5', null])
  })

  it('filters tier and flagged across the full set and reports the filtered total', () => {
    const pros = queryAdminUsers(users, { tier: 'PRO' })
    assert.equal(pros.total, 1)
    assert.equal(pros.users[0].id, 'a')

    const flagged = queryAdminUsers(users, { flagged: true })
    assert.equal(flagged.total, 2)
    assert.deepEqual(flagged.users.map(user => user.id).sort(), ['b', 'd'])
  })

  it('searches email, commander name, server number, and id', () => {
    assert.equal(queryAdminUsers(users, { q: 'BRAVO@' }).users[0].id, 'b')
    assert.equal(queryAdminUsers(users, { q: 'delta' }).users[0].id, 'd')
    assert.equal(queryAdminUsers(users, { q: 'S1032' }).users[0].id, 'd')
    assert.equal(queryAdminUsers(users, { q: '#11' }).users.length, 1)
    assert.equal(queryAdminUsers(users, { q: '#11' }).users[0].server, 11)
    assert.equal(queryAdminUsers(users, { q: 'echo-id-missing' }).total, 0)
    assert.equal(queryAdminUsers(users, { q: users[3].id }).users[0].id, 'd')
  })

  it('sorts joined dates and pushes a missing join date to the end', () => {
    const desc = queryAdminUsers(users, { sort: 'joined', dir: 'desc' }).users.map(user => user.id)
    assert.equal(desc[0], 'e')
    assert.equal(desc.at(-1), 'c')
    const asc = queryAdminUsers(users, { sort: 'joined', dir: 'asc' }).users.map(user => user.id)
    assert.equal(asc[0], 'b')
    assert.equal(asc.at(-1), 'c')
  })

  it('sorts tier desc with every paid tier ahead of free on page 1', () => {
    const page = queryAdminUsers(tierSortRows(), { sort: 'tier', dir: 'desc', page: 0, pageSize: 50 })
    assert.deepEqual(page.users.slice(0, 4).map(user => user.tier.trim().toLowerCase()), ['founding', 'alliance', 'elite', 'pro'])
    assert.ok(page.users.slice(4).every(user => isFreeTier(user.tier)))
    const last = queryAdminUsers(tierSortRows(), { sort: 'tier', dir: 'desc', page: 1, pageSize: 50 })
    assert.ok(last.users.length > 0)
    assert.ok(last.users.every(user => isFreeTier(user.tier)))
  })

  it('sorts tier asc with paid tiers reversed and free still below them on page 1', () => {
    const page = queryAdminUsers(tierSortRows(), { sort: 'tier', dir: 'asc', page: 0, pageSize: 50 })
    assert.deepEqual(page.users.slice(0, 4).map(user => user.tier.trim().toLowerCase()), ['pro', 'elite', 'alliance', 'founding'])
    assert.ok(page.users.slice(4).every(user => isFreeTier(user.tier)))
    assert.equal(page.users[0].tier.trim().toLowerCase(), 'pro')
  })

  it('keeps one paid tier together: non-comped, then newest join, then id', () => {
    const founding: AdminUserRow[] = [
      row({ id: 'z-paid', tier: 'founding', comped: false, joined: '2026-03-01T00:00:00.000Z' }),
      row({ id: 'a-comp', tier: 'founding', comped: true, joined: '2026-12-01T00:00:00.000Z' }),
      row({ id: 'm-new', tier: 'founding', comped: false, joined: '2026-11-01T00:00:00.000Z' }),
      row({ id: 'm-old', tier: 'founding', comped: false, joined: '2026-01-01T00:00:00.000Z' }),
      row({ id: 'b-same', tier: 'founding', comped: false, joined: '2026-11-01T00:00:00.000Z' }),
      row({ id: 'no-join', tier: 'founding', comped: false, joined: null }),
      row({ id: 'free-new', tier: 'free', joined: '2026-12-15T00:00:00.000Z' }),
    ]
    const expected = ['b-same', 'm-new', 'z-paid', 'm-old', 'no-join', 'a-comp', 'free-new']
    assert.deepEqual(queryAdminUsers(founding, { sort: 'tier', dir: 'desc' }).users.map(user => user.id), expected)
    assert.deepEqual(queryAdminUsers(founding, { sort: 'tier', dir: 'asc' }).users.map(user => user.id), expected)
  })

  it('puts an unrecognized tier between pro and free, and treats a blank tier as free', () => {
    const mixed = [
      row({ id: 'free', tier: 'free' }),
      row({ id: 'blank', tier: '' }),
      row({ id: 'pro', tier: 'pro' }),
      row({ id: 'vip', tier: 'vip' }),
      row({ id: 'founding', tier: 'founding' }),
    ]
    assert.deepEqual(
      queryAdminUsers(mixed, { sort: 'tier', dir: 'desc' }).users.map(user => user.id),
      ['founding', 'pro', 'vip', 'blank', 'free'],
    )
    assert.deepEqual(
      queryAdminUsers(mixed, { sort: 'tier', dir: 'asc' }).users.map(user => user.id),
      ['vip', 'pro', 'founding', 'blank', 'free'],
    )
  })
})

function isFreeTier(tier: string | null | undefined): boolean {
  const key = (tier ?? '').trim().toLowerCase()
  return key === '' || key === 'free'
}

function tierSortRows(): AdminUserRow[] {
  const paid: AdminUserRow[] = [
    row({ id: 'founding', tier: 'Founding' }),
    row({ id: 'alliance', tier: 'ALLIANCE' }),
    row({ id: 'elite', tier: ' elite ' }),
    row({ id: 'pro', tier: 'Pro' }),
  ]
  const free = Array.from({ length: 60 }, (_, i) =>
    row({ id: `free-${String(i).padStart(2, '0')}`, tier: 'free', joined: '2025-01-01T00:00:00.000Z' }),
  )
  return [...free, ...paid, row({ id: 'blank-tier', tier: '' })]
}
