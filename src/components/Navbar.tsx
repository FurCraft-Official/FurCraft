import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ExternalLink, Flower2, Leaf, Menu, Moon, Snowflake, Sparkles, Sun, X, Github } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SEASON_LABELS, useSeason, type Season } from '../context/SeasonContext'
import { useQQModal } from '../context/QQModalContext'
import { SITE_CONFIG } from '../data/site'

const NAV_LINKS: { label: string; to: string; external?: boolean }[] = [
  { label: '首页', to: '/' },
  { label: '问答', to: '/faq' },
  { label: '鸣谢', to: '/thanks' },
  { label: '友情链接', to: '/links' },
  { label: '赞助', to: '/donate' },
  { label: '服主的小心事', to: SITE_CONFIG.ownerBlogUrl, external: true },
]

const SEASON_ICONS: Record<Season, typeof Snowflake> = {
  spring: Flower2,
  summer: Sparkles,
  autumn: Leaf,
  winter: Snowflake,
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { season, enabled: seasonEnabled, toggleEnabled: toggleSeason } = useSeason()
  const { openQQModal } = useQQModal()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dinnerbone, setDinnerbone] = useState(false)
  const clickCountRef = useRef(0)
  const clickTimerRef = useRef<number | undefined>(undefined)
  const SeasonIcon = SEASON_ICONS[season]
  const seasonInfo = SEASON_LABELS[season]

  useEffect(() => {
    document.documentElement.classList.toggle('dinnerbone', dinnerbone)
  }, [dinnerbone])

  const handleBrandClick = () => {
    setMobileOpen(false)
    clickCountRef.current += 1
    if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current)

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0
      setDinnerbone((prev) => !prev)
      return
    }

    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0
    }, 1200)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e2da] bg-[#faf8f5]/90 backdrop-blur-md dark:border-[#2a2724] dark:bg-[#141312]/90">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-5 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="flex items-center gap-2.5 focus:outline-none select-none"
        >
          <img
            src="/logo.png"
            alt={SITE_CONFIG.name}
            className="h-8 w-8 rounded-lg object-cover border border-[#e7e2da] dark:border-[#2f2c28]"
          />
          <span className="text-base font-bold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.to}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#6b655c] transition-colors hover:text-[#1f1d1a] dark:text-[#9c958b] dark:hover:text-[#f3efe9]"
                >
                  {item.label}
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              )
            }
            const active = location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm transition-colors ${
                  active
                    ? 'font-semibold text-[#1f1d1a] dark:text-[#f3efe9]'
                    : 'font-medium text-[#6b655c] hover:text-[#1f1d1a] dark:text-[#9c958b] dark:hover:text-[#f3efe9]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6b655c] transition-colors hover:bg-[#efeae2] hover:text-[#1f1d1a] dark:text-[#9c958b] dark:hover:bg-[#23211e] dark:hover:text-[#f3efe9]"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleSeason}
            title={`${seasonInfo.name}${seasonInfo.effect}特效：${seasonEnabled ? '已开启（点击关闭）' : '已关闭（点击开启）'}`}
            aria-label="切换季节特效"
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
              seasonEnabled
                ? 'text-[#c95c4e] hover:bg-[#efeae2] dark:text-[#e89d8e] dark:hover:bg-[#23211e]'
                : 'text-[#a8a095] hover:bg-[#efeae2] hover:text-[#1f1d1a] dark:text-[#6b655c] dark:hover:bg-[#23211e] dark:hover:text-[#f3efe9]'
            }`}
          >
            <SeasonIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? '切换至浅色模式' : '切换至深色模式'}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6b655c] transition-colors hover:bg-[#efeae2] hover:text-[#1f1d1a] dark:text-[#9c958b] dark:hover:bg-[#23211e] dark:hover:text-[#f3efe9] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={openQQModal}
            className="ml-1.5 rounded-lg bg-[#1f1d1a] px-3.5 py-1.5 text-sm font-medium text-[#faf8f5] transition-opacity hover:opacity-85 dark:bg-[#f3efe9] dark:text-[#141312] cursor-pointer"
          >
            加入 QQ 群
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1">
          <button
            type="button"
            onClick={toggleSeason}
            aria-label="切换季节特效"
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              seasonEnabled ? 'text-[#c95c4e] dark:text-[#e89d8e]' : 'text-[#a8a095] dark:text-[#6b655c]'
            }`}
          >
            <SeasonIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="切换主题"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6b655c] dark:text-[#9c958b]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="展开菜单"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#1f1d1a] dark:text-[#f3efe9]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#e7e2da] bg-[#faf8f5] px-5 py-4 md:hidden dark:border-[#2a2724] dark:bg-[#141312]">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              if (item.external) {
                return (
                  <a
                    key={item.to}
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#6b655c] dark:text-[#9c958b]"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                )
              }
              const active = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    active
                      ? 'bg-[#efeae2] font-semibold text-[#1f1d1a] dark:bg-[#23211e] dark:text-[#f3efe9]'
                      : 'text-[#6b655c] dark:text-[#9c958b]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <div className="mt-3 flex items-center gap-2 pt-3 border-t border-[#e7e2da] dark:border-[#2a2724]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  openQQModal()
                }}
                className="flex-1 rounded-lg bg-[#1f1d1a] px-4 py-2 text-sm font-medium text-[#faf8f5] dark:bg-[#f3efe9] dark:text-[#141312] cursor-pointer"
              >
                加入 QQ 群
              </button>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e7e2da] text-[#6b655c] dark:border-[#2f2c28] dark:text-[#9c958b]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
      {/* Dinnerbone Easter Egg Toast */}
      {dinnerbone && (
        <div className="no-dinnerbone fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 flex w-max max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full border border-[#e7e2da] bg-white px-4 py-2 text-xs font-medium text-[#1f1d1a] shadow-lg dark:border-[#2e2b27] dark:bg-[#1c1a18] dark:text-[#f3efe9]">
          <span className="truncate">🙃 彩蛋已触发（Dinnerbone）</span>
          <button
            type="button"
            onClick={() => setDinnerbone(false)}
            className="shrink-0 rounded-md bg-[#c95c4e] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#b54e41] cursor-pointer"
          >
            恢复正常
          </button>
        </div>
      )}
    </header>
  )
}
