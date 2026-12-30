'use client'
import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { isValidReferralCode, storeReferralCode, readReferralCode } from '@/lib/referral'

// Drop this component into your root layout or splash page.
// It silently captures ?ref=CODE from any URL and saves it for 30 days in the
// lwsb_ref cookie and in localStorage, so checkout can find it either way.
// No render output — purely a side-effect component.

export default function ReferralCapture() {
  const searchParams = useSearchParams()

  useEffect(() => {
    const ref = searchParams.get('ref')
    if (isValidReferralCode(ref)) {
      // First code wins; storeReferralCode does not overwrite an existing one.
      storeReferralCode(ref)
      return
    }
    // No ?ref on this page: mirror an existing cookie into localStorage (and back).
    readReferralCode()
  }, [searchParams])

  return null
}

// ── UTILITY: read ref cookie on client ──────────────────────
export function getRefCookie(): string | null {
  return readReferralCode()
}
