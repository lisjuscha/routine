// Single shared AudioContext. iOS Safari only starts audio when the context
// is created/resumed inside a user gesture, and caps the number of live
// contexts (~4) — creating a new one per beep silently stops working. So we
// keep exactly one, unlock it on the gesture that starts a routine, and reuse
// it for every cue.

type ACtor = typeof AudioContext

let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (ctx) return ctx
  const AC: ACtor | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: ACtor }).webkitAudioContext
  if (!AC) return null
  try {
    ctx = new AC()
  } catch {
    return null
  }
  return ctx
}

/** Call synchronously inside a user gesture (e.g. the Start tap) to unlock audio on iOS. */
export function unlockAudio(): void {
  const c = getCtx()
  if (c && c.state === 'suspended') c.resume().catch(() => {})
}

/** Resume after returning from background. Safe to call anytime. */
export function resumeAudio(): void {
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {})
}

export function playBeep(type: 'phase' | 'tick'): void {
  const c = getCtx()
  if (!c) return
  if (c.state === 'suspended') c.resume().catch(() => {})
  try {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.connect(gain)
    gain.connect(c.destination)
    osc.type = 'sine'
    const t = c.currentTime
    if (type === 'phase') {
      osc.frequency.setValueAtTime(880, t)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.15, t + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      osc.start(t)
      osc.stop(t + 0.25)
    } else {
      osc.frequency.setValueAtTime(660, t)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.08, t + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06)
      osc.start(t)
      osc.stop(t + 0.06)
    }
  } catch {
    /* ignore — audio unavailable */
  }
}
