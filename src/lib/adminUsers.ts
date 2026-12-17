// Full-dataset filter, search, and sort for Mission Control → Users.
// Null and unset values sort last on every column. Alliance rank keeps
// R5 → R1 order (desc puts R5 first, asc puts R1 first).

export interface AdminUserRow {
  id: string
  email: string
  ign: string
  server: number | null
  hq: number | null
  tier: string
  rank: string | null
  banned: boolean
  flagged: boolean
  comped: boolean
  joined: string | null
  lastActive: string | null
  totalQuestions: number
  lifetimeRevenue: number
  referredBy: string | null
  welcomed: boolean
}

export interface AdminUserQuery {
  tier?: string | null
  flagged?: boolean
  q?: string | null
  sort?: string | null
  dir?: string | null
  page?: number
  pageSize?: number
}

export interface AdminUserPage {
  users: AdminUserRow[]
  page: number
  pageSize: number
  total: number
}

const RANK_PRIORITY: Record<string, number> = {
  R5: 5,
  R4: 4,
  R3: 3,
  R2: 2,
  R1: 1,
}

const SORTABLE = new Set([
  'ign',
  'email',
  'server',
  'tier',
  'rank',
  'hq',
  'joined',
  'lastActive',
  'totalQuestions',
  'lifetimeRevenue',
  'referredBy',
])

const NUMERIC = new Set(['server', 'hq', 'totalQuestions', 'lifetimeRevenue'])

export function queryAdminUsers(rows: AdminUserRow[], query: AdminUserQuery = {}): AdminUserPage {
  const pageSize = query.pageSize && query.pageSize > 0 ? query.pageSize : 50
  const page = query.page != null && query.page > 0 ? Math.trunc(query.page) : 0
  const sort = query.sort && SORTABLE.has(query.sort) ? query.sort : 'joined'
  const dir: 'asc' | 'desc' = query.dir === 'asc' ? 'asc' : 'desc'

  const filtered = rows.filter(row => matchesTier(row, query.tier) && matchesFlagged(row, query.flagged) && matchesQuery(row, query.q))
  const sorted = [...filtered].sort((a, b) => {
    const primary = compareUsers(a, b, sort, dir)
    if (primary !== 0) return primary
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  })

  const start = page * pageSize
  return {
    users: sorted.slice(start, start + pageSize),
    page,
    pageSize,
    total: sorted.length,
  }
}

function matchesTier(row: AdminUserRow, tier: string | null | undefined): boolean {
  if (!tier || tier === 'all') return true
  return row.tier.toLowerCase() === tier.toLowerCase()
}

function matchesFlagged(row: AdminUserRow, flagged: boolean | undefined): boolean {
  if (!flagged) return true
  return row.flagged || row.banned
}

function matchesQuery(row: AdminUserRow, q: string | null | undefined): boolean {
  const needle = (q ?? '').trim().toLowerCase()
  if (!needle) return true
  if (row.email.toLowerCase().includes(needle)) return true
  if (row.ign.toLowerCase().includes(needle)) return true
  if (row.id.toLowerCase().includes(needle)) return true
  const serverNeedle = needle.replace(/^[#s]+/i, '')
  if (serverNeedle && row.server != null && String(row.server).includes(serverNeedle)) return true
  return false
}

function compareUsers(a: AdminUserRow, b: AdminUserRow, sort: string, dir: 'asc' | 'desc'): number {
  if (sort === 'rank') return compareRank(a.rank, b.rank, dir)

  const av = valueFor(a, sort)
  const bv = valueFor(b, sort)
  const aUnset = isUnset(av)
  const bUnset = isUnset(bv)
  if (aUnset && bUnset) return 0
  if (aUnset) return 1
  if (bUnset) return -1

  let cmp = 0
  if (NUMERIC.has(sort)) {
    cmp = Number(av) - Number(bv)
  } else {
    cmp = String(av).localeCompare(String(bv), undefined, { sensitivity: 'base', numeric: true })
  }
  return dir === 'asc' ? cmp : -cmp
}

function compareRank(a: string | null, b: string | null, dir: 'asc' | 'desc'): number {
  const av = a ? (RANK_PRIORITY[a] ?? 0) : 0
  const bv = b ? (RANK_PRIORITY[b] ?? 0) : 0
  if (av === 0 && bv === 0) return 0
  if (av === 0) return 1
  if (bv === 0) return -1
  return dir === 'asc' ? av - bv : bv - av
}

function valueFor(row: AdminUserRow, sort: string): unknown {
  switch (sort) {
    case 'ign':
      return row.ign
    case 'email':
      return row.email
    case 'server':
      return row.server
    case 'tier':
      return row.tier
    case 'hq':
      return row.hq
    case 'joined':
      return row.joined
    case 'lastActive':
      return row.lastActive
    case 'totalQuestions':
      return row.totalQuestions
    case 'lifetimeRevenue':
      return row.lifetimeRevenue
    case 'referredBy':
      return row.referredBy
    default:
      return null
  }
}

function isUnset(value: unknown): boolean {
  return value == null || value === '' || value === '—'
}
