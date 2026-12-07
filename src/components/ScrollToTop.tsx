import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="回到顶部"
      className="fixed right-5 bottom-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#e7e2da] bg-white text-[#1f1d1a] shadow-sm transition-colors hover:bg-[#f3efe9] dark:border-[#2f2c28] dark:bg-[#1c1a18] dark:text-[#f3efe9] dark:hover:bg-[#262320] cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
