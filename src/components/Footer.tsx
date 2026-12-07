import { Link } from 'react-router-dom'
import { useQQModal } from '../context/QQModalContext'
import { SITE_CONFIG } from '../data/site'

export function Footer() {
  const { openQQModal } = useQQModal()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#e7e2da] dark:border-[#2a2724]">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt={SITE_CONFIG.name}
                className="h-6 w-6 rounded-md object-cover border border-[#e7e2da] dark:border-[#2f2c28]"
              />
              <span className="text-sm font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#6b655c] dark:text-[#9c958b]">
              {SITE_CONFIG.slogan}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#6b655c] dark:text-[#9c958b]">
            <Link to="/" className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors">
              首页
            </Link>
            <Link to="/faq" className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors">
              问答
            </Link>
            <Link to="/thanks" className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors">
              鸣谢
            </Link>
            <Link to="/links" className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors">
              友情链接
            </Link>
            <Link to="/donate" className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors">
              赞助
            </Link>
            <a
              href={SITE_CONFIG.ownerBlogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors"
            >
              服主的小心事
            </a>
            <button
              type="button"
              onClick={openQQModal}
              className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors cursor-pointer"
            >
              官方 QQ 群
            </button>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-[#1f1d1a] dark:hover:text-[#f3efe9] transition-colors"
            >
              联系管理员
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#e7e2da] pt-6 text-xs text-[#8a8379] dark:border-[#2a2724] dark:text-[#78726a] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © 2023 – {currentYear} {SITE_CONFIG.name}. 保留所有权利
          </p>
          <p>
            ❤️ by{' '}
            <a
              href={SITE_CONFIG.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d5cfc5] underline-offset-4 hover:text-[#1f1d1a] dark:decoration-[#3b3732] dark:hover:text-[#f3efe9]"
            >
              {SITE_CONFIG.authorName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
