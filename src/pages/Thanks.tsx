import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { THANKS_LIST, type ThanksPerson, type ThanksTier } from '../data/site'

function shuffle<T>(arr: T[]): T[] {
  const copy = arr.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function estWidth(text: string, fs: number): number {
  let w = 0
  for (let i = 0; i < text.length; i++) {
    w += text.charCodeAt(i) > 0x7f ? fs : fs * 0.58
  }
  return w
}

function rnd(a: number, b: number): number {
  return a + Math.random() * (b - a)
}

function getTierWallClass(tier: ThanksTier): string {
  switch (tier) {
    case 'rainbow':
      return 'thanks-rainbow font-bold opacity-95'
    case 'gold':
      return 'thanks-gold font-semibold opacity-95'
    case 'silver':
      return 'thanks-silver font-medium opacity-95'
    case 'normal':
      return 'text-[#1f1d1a]/38 hover:text-[#1f1d1a] dark:text-[#f3efe9]/36 dark:hover:text-[#f3efe9]'
  }
}

const TIER_META: {
  tier: ThanksTier
  label: string
  badgeClass: string
  chipClass: string
}[] = [
  {
    tier: 'rainbow',
    label: '炫彩致谢',
    badgeClass: 'thanks-rainbow font-bold',
    chipClass:
      'border-[#e7d8d0] bg-white dark:border-[#342f2a] dark:bg-[#1c1a18]',
  },
  {
    tier: 'gold',
    label: '金色致谢',
    badgeClass: 'thanks-gold font-bold',
    chipClass:
      'border-[#e6d2a2] bg-[#fdfaf0] dark:border-[#4a3b1b] dark:bg-[#211c12]',
  },
  {
    tier: 'silver',
    label: '银色致谢',
    badgeClass: 'thanks-silver font-bold',
    chipClass:
      'border-[#d5dbe2] bg-[#f7f8fa] dark:border-[#343a42] dark:bg-[#1c1f24]',
  },
  {
    tier: 'normal',
    label: '特别鸣谢',
    badgeClass: 'text-[#6b655c] dark:text-[#9c958b] font-semibold',
    chipClass:
      'border-[#e7e2da] bg-white text-[#4f4a43] dark:border-[#2a2724] dark:bg-[#1c1a18] dark:text-[#c7c0b6]',
  },
]

export function Thanks() {
  const { theme } = useTheme()
  const [heroVisible, setHeroVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const tracksRef = useRef<HTMLDivElement>(null)
  const veilsRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const tracks = tracksRef.current
    const veils = veilsRef.current
    const hero = heroRef.current
    if (!container || !tracks || !veils || !hero) return

    const params = new URLSearchParams(window.location.search)
    const rawDeg = Number(params.get('deg'))
    const deg = Number.isFinite(rawDeg) && params.has('deg') ? Math.max(-20, Math.min(20, rawDeg)) : -8
    const alt = params.get('alt') !== '0'
    const isStatic = params.get('static') === '1'
    const paperColor = theme === 'dark' ? '#141312' : '#faf8f5'

    let heroTimer: number | undefined
    let resizeTimer: number | undefined

    const fitHero = () => {
      const h1 = hero.querySelector('h1')
      if (!h1) return
      h1.style.fontSize = ''
      const vw = container.clientWidth
      const w = h1.getBoundingClientRect().width
      if (w > vw * 0.9) {
        const cur = parseFloat(getComputedStyle(h1).fontSize)
        h1.style.fontSize = `${((cur * (vw * 0.9)) / w).toFixed(2)}px`
      }
    }

    const applyTilt = () => {
      if (!deg) {
        tracks.style.transform = ''
        return
      }
      const W = container.clientWidth
      const H = container.clientHeight
      const rad = (Math.abs(deg) * Math.PI) / 180
      const k =
        Math.max(
          (W * Math.cos(rad) + H * Math.sin(rad)) / W,
          (W * Math.sin(rad) + H * Math.cos(rad)) / H,
        ) * 1.04
      tracks.style.transformOrigin = '50% 50%'
      tracks.style.transform = `rotate(${deg}deg) scale(${k.toFixed(3)})`
    }

    const layoutVeil = () => {
      const h1 = hero.querySelector('h1')
      const spans = hero.querySelectorAll('h1 span')
      const baseRect = container.getBoundingClientRect()
      veils.textContent = ''

      // Temporarily clear transform so veil rects align with the final resting position
      const prevTransform = h1 ? h1.style.transform : ''
      if (h1) h1.style.transform = 'none'

      spans.forEach((span) => {
        const r = span.getBoundingClientRect()
        if (!r.width) return
        const f = Math.max(6, Math.min(14, r.height * 0.1))
        const insetY = r.height * 0.14
        const el = document.createElement('i')
        el.style.position = 'absolute'
        el.style.display = 'block'
        el.style.background = paperColor
        el.style.left = `${(r.left - baseRect.left).toFixed(1)}px`
        el.style.top = `${(r.top - baseRect.top + insetY).toFixed(1)}px`
        el.style.width = `${r.width.toFixed(1)}px`
        el.style.height = `${(r.height - insetY * 2).toFixed(1)}px`
        el.style.boxShadow = `0 0 ${f.toFixed(0)}px 2px ${paperColor}`
        veils.appendChild(el)
      })

      if (h1) h1.style.transform = prevTransform
    }

    const build = () => {
      if (heroTimer) window.clearTimeout(heroTimer)
      setHeroVisible(isStatic)
      veils.style.opacity = isStatic ? '1' : '0'
      tracks.textContent = ''
      fitHero()

      const W = Math.max(320, container.clientWidth)
      const H = Math.max(360, container.clientHeight)

      const rowGap = Math.max(28, Math.min(54, H / 22))
      const y0 = rowGap * 0.9
      const rows = Math.max(8, Math.ceil((H - y0) / rowGap) + 3)
      const fs = Math.max(12, Math.min(19, H / 52))
      const gap = Math.round(fs * 1.6)

      const pool = shuffle(THANKS_LIST)
      const frag = document.createDocumentFragment()

      for (let i = 0; i < rows; i++) {
        const cy = y0 + i * rowGap

        const row = document.createElement('div')
        row.style.position = 'absolute'
        row.style.left = '0'
        row.style.right = '0'
        row.style.top = `${(cy - rowGap / 2).toFixed(1)}px`
        row.style.height = `${rowGap.toFixed(1)}px`
        row.style.fontSize = `${fs.toFixed(1)}px`
        row.style.display = 'flex'
        row.style.alignItems = 'center'
        row.style.whiteSpace = 'nowrap'

        const strip = document.createElement('div')
        strip.style.display = 'inline-flex'
        strip.style.flex = '0 0 auto'
        strip.style.whiteSpace = 'nowrap'
        strip.style.willChange = 'transform'
        strip.style.animationName = 'thanks-marquee'
        strip.style.animationTimingFunction = 'linear'
        strip.style.animationIterationCount = 'infinite'

        const seq: ThanksPerson[] = []
        let est = 0
        let n = 0
        while (est < W * 1.4 && n < 400) {
          const person = pool[(i * 3 + n) % pool.length]
          seq.push(person)
          est += estWidth(person.name, fs) + gap
          n++
        }

        for (let c = 0; c < 2; c++) {
          for (let k = 0; k < seq.length; k++) {
            const person = seq[k]
            const item = document.createElement('span')
            item.className = `thanks-wall-item inline-block leading-none tracking-[0.02em] transition-colors duration-150 select-none ${getTierWallClass(person.tier)}`
            item.style.marginRight = `${gap}px`
            item.textContent = person.name
            if (c === 1) item.setAttribute('aria-hidden', 'true')
            strip.appendChild(item)
          }
        }

        const speed = rnd(22, 42)
        strip.style.animationDuration = `${(est / speed).toFixed(1)}s`
        strip.style.animationDelay = `-${rnd(0, 60).toFixed(1)}s`
        if (alt && i % 2 === 1) {
          strip.style.animationDirection = 'reverse'
          strip.style.animationDuration = `${(est / (speed * 1.32)).toFixed(1)}s`
        }

        row.appendChild(strip)
        frag.appendChild(row)

        if (!isStatic) {
          row.style.opacity = '0'
          row.style.animation = `thanks-fade-in 0.7s ease ${(i * 0.026).toFixed(3)}s forwards`
        }
      }

      tracks.appendChild(frag)
      applyTilt()
      layoutVeil()

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          fitHero()
          layoutVeil()
        })
      }

      if (!isStatic) {
        const total = Math.min(rows * 0.026 + 0.55, 1.0)
        heroTimer = window.setTimeout(() => {
          fitHero()
          layoutVeil()
          veils.style.opacity = '1'
          setHeroVisible(true)
        }, total * 1000)
      }
    }

    let lastW = container.clientWidth
    let lastH = container.clientHeight
    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        const w = container.clientWidth
        const h = container.clientHeight
        if (Math.abs(w - lastW) < 4 && Math.abs(h - lastH) < 4) return
        lastW = w
        lastH = h
        build()
      }, 220)
    }

    build()
    window.addEventListener('resize', onResize)

    return () => {
      if (heroTimer) window.clearTimeout(heroTimer)
      if (resizeTimer) window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [theme])

  const shadowColor = theme === 'dark' ? '#141312' : '#faf8f5'

  return (
    <div>
      {/* FULL-VIEWPORT FLOWING NAME WALL */}
      <section
        ref={containerRef}
        className="relative h-[calc(100vh-3.75rem)] min-h-[520px] w-full overflow-hidden border-b border-[#e7e2da] dark:border-[#2a2724]"
      >
        <div ref={tracksRef} className="absolute inset-0 overflow-hidden" />

        <div
          ref={veilsRef}
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ opacity: 0 }}
        />

        <div
          ref={heroRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4"
        >
          <h1
            className={`thanks-hero-title text-center font-normal tracking-[0.03em] text-[#1f1d1a] dark:text-[#f3efe9] transition-all duration-1000 ease-out ${
              heroVisible
                ? 'opacity-100 translate-y-0 blur-0'
                : 'opacity-0 translate-y-2.5 blur-md'
            }`}
            style={{
              textShadow: `0 0 6px ${shadowColor}`,
            }}
          >
            <span className="mx-auto block w-max">是这些伙伴们</span>
            <span className="mx-auto block w-max">一路陪伴着</span>
            <span className="mx-auto block w-max">我</span>
          </h1>
        </div>

        <a
          href="#credits-roster"
          className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border border-[#e7e2da] bg-[#faf8f5]/90 px-3.5 py-1.5 text-xs font-medium text-[#6b655c] backdrop-blur-sm transition-colors hover:text-[#1f1d1a] dark:border-[#2e2b27] dark:bg-[#141312]/90 dark:text-[#9c958b] dark:hover:text-[#f3efe9]"
        >
          查看完整鸣谢名单
          <ChevronDown className="h-3.5 w-3.5" />
        </a>
      </section>

      {/* STRUCTURED CREDITS ROSTER */}
      <section id="credits-roster" className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
            完整感谢名单
          </h2>
          <p className="mt-2 text-sm text-[#6b655c] dark:text-[#9c958b]">
            感谢以下每一位在技术、运营、赞助、宣传与日常陪伴中帮助过 FurCraft 的朋友（排名不分先后）。
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {TIER_META.map((group) => {
            const members = THANKS_LIST.filter((p) => p.tier === group.tier)
            if (!members.length) return null
            return (
              <div
                key={group.tier}
                className="rounded-2xl border border-[#e7e2da] bg-white p-5 sm:p-6 dark:border-[#2a2724] dark:bg-[#1c1a18]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className={`text-sm ${group.badgeClass}`}>{group.label}</h3>
                  <span className="font-mono text-xs text-[#8a8379] dark:text-[#78726a]">
                    {members.length} 位
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {members.map((person) => (
                    <span
                      key={person.name}
                      className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-sm font-medium ${group.chipClass}`}
                    >
                      <span
                        className={
                          group.tier === 'rainbow'
                            ? 'thanks-rainbow font-bold'
                            : group.tier === 'gold'
                              ? 'thanks-gold font-semibold'
                              : group.tier === 'silver'
                                ? 'thanks-silver font-semibold'
                                : ''
                        }
                      >
                        {person.name}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-8 text-xs text-[#8a8379] dark:text-[#78726a]">
          流动名字墙视觉灵感致敬{' '}
          <a
            href="https://github.com/lonely-land/friends-page-idea"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#d5cfc5] underline-offset-4 hover:text-[#1f1d1a] dark:decoration-[#3b3732] dark:hover:text-[#f3efe9]"
          >
            lonely-land/friends-page-idea
          </a>
          。
        </p>
      </section>
    </div>
  )
}
