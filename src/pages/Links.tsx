import { ExternalLink } from 'lucide-react'
import { useQQModal } from '../context/QQModalContext'
import { FRIEND_LINKS, SITE_CONFIG } from '../data/site'

export function Links() {
  const { openQQModal } = useQQModal()

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
      <div className="max-w-xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
          友情链接
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#6b655c] dark:text-[#9c958b]">
          与志同道合的朋友们一起探索，这里收录了与 FurCraft 互相关联的友好站点。
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FRIEND_LINKS.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-2xl border border-[#e7e2da] bg-white p-5 transition-colors hover:border-[#c95c4e]/60 dark:border-[#2a2724] dark:bg-[#1c1a18] dark:hover:border-[#e89d8e]/50"
          >
            <img
              src={link.avatar}
              alt={link.title}
              className="h-12 w-12 shrink-0 rounded-xl border border-[#efeae2] bg-[#faf8f5] object-contain p-1 dark:border-[#2e2b27] dark:bg-[#141312]"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate text-base font-bold text-[#1f1d1a] transition-colors group-hover:text-[#c95c4e] dark:text-[#f3efe9] dark:group-hover:text-[#e89d8e]">
                  {link.title}
                </h2>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#a8a095] group-hover:text-[#c95c4e] dark:group-hover:text-[#e89d8e]" />
              </div>
              <p className="mt-1.5 line-clamp-3 text-xs sm:text-sm leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
                {link.description}
              </p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-[#e7e2da] bg-white p-6 dark:border-[#2a2724] dark:bg-[#1c1a18]">
        <h2 className="text-base font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
          申请交换友链
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
          如果你有同样热爱 Minecraft 或社区文化的网站，欢迎带上站点名称、简介、图标与网址联系我们：
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={openQQModal}
            className="rounded-lg bg-[#1f1d1a] px-4 py-2 text-sm font-medium text-[#faf8f5] transition-opacity hover:opacity-85 dark:bg-[#f3efe9] dark:text-[#141312] cursor-pointer"
          >
            通过 QQ 群联系
          </button>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="rounded-lg border border-[#e0d9ce] bg-[#faf8f5] px-4 py-2 text-sm font-medium text-[#1f1d1a] transition-colors hover:bg-[#efeae2] dark:border-[#2f2c28] dark:bg-[#141312] dark:text-[#f3efe9] dark:hover:bg-[#262320]"
          >
            邮件联系：{SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </div>
  )
}
