import type { SupabaseClient } from '@supabase/supabase-js'

type AuthUser = {
  id: string
  email?: string
  created_at: string
}

/** Page auth.admin.listUsers until the directory is exhausted. One page is not enough past 1,000 users. */
export async function listAllAuthUsers(supabase: SupabaseClient): Promise<AuthUser[]> {
  const users: AuthUser[] = []
  const perPage = 1000
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage })
    if (error) throw new Error(error.message)
    const batch = data?.users ?? []
    users.push(...batch)
    if (batch.length < perPage) break
  }
  return users
}

/** Page a PostgREST query with a stable range so a 1,000-row cap cannot drop the tail. */
export async function fetchAllRows<T>(
  queryPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<T[]> {
  const size = 1000
  const all: T[] = []
  for (let from = 0; from < 200_000; from += size) {
    const { data, error } = await queryPage(from, from + size - 1)
    if (error) throw new Error(error.message)
    const rows = data ?? []
    all.push(...rows)
    if (rows.length < size) break
  }
  return all
}
