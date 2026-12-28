import { Activity, Wind, Settings } from 'lucide-react'
import type { AppTab } from '../types'

interface BottomNavProps {
  active: AppTab
  onChange: (tab: AppTab) => void
}

const TABS: { id: AppTab; icon: typeof Activity; label: string }[] = [
  { id: 'stretching',    icon: Activity,  label: 'Stretching' },
  { id: 'atmen',         icon: Wind,      label: 'Atmen' },
  { id: 'einstellungen', icon: Settings,  label: 'Einstellungen' },
]

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-20 pointer-events-none"
      style={{ paddingBottom: 'calc(var(--safe-bottom, 0px) + 8px)' }}
    >
      {/* Liquid-glass floating bar: translucent surface + backdrop blur. */}
      <div className="pointer-events-auto mx-3 flex rounded-[22px] border border-black/10 dark:border-white/10 bg-white/75 dark:bg-[#1c1c1e]/65 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-150">
        {TABS.map(tab => {
          const Icon = tab.icon
          const isActive = tab.id === active
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-medium transition-colors',
                isActive ? 'text-[var(--accent-text)]' : 'text-[var(--muted)]',
              ].join(' ')}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              {tab.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
