import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export const SEASON_LABELS: Record<Season, { name: string; effect: string }> = {
  spring: { name: '春季', effect: '落樱' },
  summer: { name: '夏季', effect: '微光萤火' },
  autumn: { name: '秋季', effect: '飘叶' },
  winter: { name: '冬季', effect: '初雪' },
}

function detectSeason(): Season {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('season')
    if (param === 'spring' || param === 'summer' || param === 'autumn' || param === 'winter') {
      return param
    }
  }
  const month = new Date().getMonth() + 1 // 1-12
  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'
  return 'winter'
}

interface SeasonContextValue {
  season: Season
  enabled: boolean
  toggleEnabled: () => void
}

const SeasonContext = createContext<SeasonContextValue | undefined>(undefined)

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [season] = useState<Season>(detectSeason)
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const stored = window.localStorage.getItem('furcraft-season-fx')
    return stored === null ? true : stored === '1'
  })

  useEffect(() => {
    window.localStorage.setItem('furcraft-season-fx', enabled ? '1' : '0')
  }, [enabled])

  const toggleEnabled = () => setEnabled((prev) => !prev)

  return (
    <SeasonContext.Provider value={{ season, enabled, toggleEnabled }}>
      {children}
    </SeasonContext.Provider>
  )
}

export function useSeason() {
  const ctx = useContext(SeasonContext)
  if (!ctx) throw new Error('useSeason must be used within SeasonProvider')
  return ctx
}
