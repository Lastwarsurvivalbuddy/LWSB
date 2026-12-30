// Referral attribution helpers (browser side).
//
// A referral code can arrive in three places:
//   1. the ?ref= query on an app URL (saved by ReferralCapture as the lwsb_ref cookie),
//   2. the lwsb_ref cookie (30 days),
//   3. localStorage lwsb_ref (written by the Battle HQ invite page, and mirrored here).
// Checkout used to read only localStorage, so codes saved in the cookie were never sent.
// readReferralCode() checks all three and keeps them in sync.

export const REF_KEY = 'lwsb_ref'
export const REF_EXPIRES_KEY = 'lwsb_ref_expires_at'
export const REF_TTL_MS = 30 * 24 * 60 * 60 * 1000
export const REF_PATTERN = /^[a-zA-Z0-9-_]{3,32}$/

export function isValidReferralCode(value: unknown): value is string {
  return typeof value === 'string' && REF_PATTERN.test(value)
}

function readCookie(): string | null {
  if (typeof document === 'undefined') return null
  try {
    const row = document.cookie.split('; ').find(r => r.startsWith(REF_KEY + '='))
    if (!row) return null
    const value = decodeURIComponent(row.slice(REF_KEY.length + 1))
    return isValidReferralCode(value) ? value : null
  } catch {
    return null
  }
}

function readLocalStorage(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(REF_KEY)
    if (!value || !isValidReferralCode(value)) return null
    const expiresAt = window.localStorage.getItem(REF_EXPIRES_KEY)
    if (expiresAt && Number(expiresAt) > 0 && Date.now() > Number(expiresAt)) return null
    return value
  } catch {
    return null
  }
}

/** Save a referral code to both the cookie and localStorage. First code wins. */
export function storeReferralCode(ref: string): void {
  if (!isValidReferralCode(ref) || typeof document === 'undefined') return
  const existing = readCookie() ?? readLocalStorage()
  const value = existing ?? ref
  if (!readCookie()) {
    const expires = new Date(Date.now() + REF_TTL_MS)
    document.cookie = `${REF_KEY}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`
  }
  try {
    if (!readLocalStorage()) {
      window.localStorage.setItem(REF_KEY, value)
      window.localStorage.setItem(REF_EXPIRES_KEY, String(Date.now() + REF_TTL_MS))
    }
  } catch {
    // localStorage can be unavailable (private mode); the cookie still holds the code.
  }
}

/** Best available referral code: URL, then cookie, then localStorage. Null if none. */
export function readReferralCode(): string | null {
  if (typeof window === 'undefined') return null
  let fromUrl: string | null = null
  try {
    fromUrl = new URLSearchParams(window.location.search).get('ref')
  } catch {
    fromUrl = null
  }
  if (isValidReferralCode(fromUrl)) storeReferralCode(fromUrl)
  const code = readCookie() ?? readLocalStorage()
  if (code) storeReferralCode(code)
  return code
}
