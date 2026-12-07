import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/site'

interface QQModalContextValue {
  openQQModal: () => void
}

const QQModalContext = createContext<QQModalContextValue | undefined>(undefined)

export function QQModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const openQQModal = () => setOpen(true)

  return (
    <QQModalContext.Provider value={{ openQQModal }}>
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="qq-modal-title"
              className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-[#e7e2da] bg-[#ffffff] p-6 shadow-xl dark:border-[#2e2b27] dark:bg-[#1c1a18]"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭弹窗"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-[#8a8379] transition-colors hover:bg-[#f3efe9] hover:text-[#1f1d1a] dark:hover:bg-[#2a2724] dark:hover:text-[#f3efe9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <h2
                id="qq-modal-title"
                className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]"
              >
                入群前请稍候
              </h2>
              <p className="mt-1 text-xs text-[#8a8379] dark:text-[#9c958b]">
                请先阅读入群验证填写规范
              </p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4f4a43] dark:text-[#c7c0b6]">
                <p>
                  为维护良好的社区氛围，申请加入官方 QQ 群时，请如实、完整地作答验证问题。
                </p>
                <div className="rounded-xl border border-[#e8d5c8] bg-[#fcf6f2] p-3.5 text-xs sm:text-[13px] leading-relaxed text-[#7c3d2d] dark:border-[#422c26] dark:bg-[#241a17] dark:text-[#e8b4a6]">
                  <span className="font-semibold">填写规范：</span>
                  回答中请勿仅填写“网站”“浏览器”“B站”等过于简略的字样。请明确说明具体的了解途径或来源名称（无需填写本站网址{' '}
                  <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-xs dark:bg-white/10">
                    https://furcraft.top
                  </code>
                  ），例如填写「某某网站 / 社区名称」，或「视频平台名称 + 博主 / UP 主名称」。
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#e7e2da] bg-[#faf8f5] p-4 dark:border-[#2e2b27] dark:bg-[#141312]">
                <div className="mb-2.5 text-xs font-semibold text-[#6b655c] dark:text-[#9c958b]">
                  入群验证问题
                </div>
                <ol className="space-y-2 text-sm text-[#1f1d1a] dark:text-[#f3efe9]">
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#8a8379]">1.</span>
                    <span className="font-mono">9 + 6 ÷ 2 - 3 × 4 = ?</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#8a8379]">2.</span>
                    <span>您是从何处得知本群 / FurCraft 的？</span>
                  </li>
                </ol>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-[#e7e2da] bg-white px-4 py-2 text-sm font-medium text-[#4f4a43] transition-colors hover:bg-[#f3efe9] dark:border-[#2e2b27] dark:bg-transparent dark:text-[#c7c0b6] dark:hover:bg-[#262320] cursor-pointer"
                >
                  暂不前往
                </button>
                <a
                  href={SITE_CONFIG.qqGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#c95c4e] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b54e41]"
                >
                  我已了解，前往 QQ 群
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </QQModalContext.Provider>
  )
}

export function useQQModal() {
  const ctx = useContext(QQModalContext)
  if (!ctx) throw new Error('useQQModal must be used within QQModalProvider')
  return ctx
}
