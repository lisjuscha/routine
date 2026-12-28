import { useEffect, useRef } from 'react'

/**
 * Hold a screen wake lock while `enabled`. iOS releases the lock whenever the
 * page is hidden (screen lock / backgrounding), so we re-request it on
 * visibilitychange when the document becomes visible again. Silent no-op where
 * the Wake Lock API is unavailable or the request is denied.
 */
export function useWakeLock(enabled: boolean): void {
  const ref = useRef<WakeLockSentinel | null>(null)

  useEffect(() => {
    if (!enabled) return
    let cancelled = false

    const request = async () => {
      if (ref.current) return
      try {
        const lock = await navigator.wakeLock?.request('screen')
        if (!lock) return
        if (cancelled) {
          lock.release().catch(() => {})
          return
        }
        ref.current = lock
        lock.addEventListener('release', () => {
          ref.current = null
        })
      } catch {
        /* not supported or denied */
      }
    }

    const onVisible = () => {
      if (document.visibilityState === 'visible') request()
    }

    request()
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
      ref.current?.release().catch(() => {})
      ref.current = null
    }
  }, [enabled])
}
