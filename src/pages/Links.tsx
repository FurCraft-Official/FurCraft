import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy, Globe, Mail, MessageCircle, Sparkles } from 'lucide-react'
import { useQQModal } from '../context/QQModalContext'
import { FRIEND_LINKS, SITE_CONFIG, type FriendLink } from '../data/site'

function getHost(url: string): string {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

const SITE_CARD_COPY = `{
  "name": "FurCraft",
  "description": "在方块世界中，与毛毛共绘未来",
  "url": "https://furcraft.top/",
  "avatar": "https://furcraft.top/logo.png"
}`

function FriendCard({ link }: { link: FriendLink }) {
  const [imgError, setImgError] = useState(false)
  const host = getHost(link.url)

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col justify-between rounded-2xl border border-[#e7e2da] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c95c4e]/60 hover:shadow-[0_10px_28px_rgba(31,29,26,0.06)] dark:border-[#2a2724] dark:bg-[#1c1a18] dark:hover:border-[#e89d8e]/50 dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
    >
      <div>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#efeae2] bg-[#faf8f5] p-2 transition-transform duration-200 group-hover:scale-105 dark:border-[#2e2b27] dark:bg-[#141312]">
            {!imgError ? (
              <img
                src={link.avatar}
                alt={link.title}
                onError={() => setImgError(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-lg font-bold text-[#c95c4e] dark:text-[#e89d8e]">
                {link.title.slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>

          {/* Title & Meta */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <h2 className="truncate text-lg font-bold text-[#1f1d1a] transition-colors group-hover:text-[#c95c4e] dark:text-[#f3efe9] dark:group-hover:text-[#e89d8e]">
                  {link.title}
                </h2>
                {link.tag && (
                  <span className="shrink-0 rounded-md border border-[#efeae2] bg-[#faf8f5] px-2 py-0.5 text-[11px] font-medium text-[#6b655c] dark:border-[#2e2b27] dark:bg-[#141312] dark:text-[#9c958b]">
                    {link.tag}
                  </span>
                )}
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#a8a095] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#c95c4e] dark:group-hover:text-[#e89d8e]" />
            </div>

            <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#8a8379] dark:text-[#78726a]">
              <Globe className="h-3 w-3 shrink-0" />
              <span className="truncate">{host}</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5c564e] dark:text-[#a8a095]">
          {link.description}
        </p>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-5 flex items-center justify-between border-t border-[#f2ede5] pt-3.5 text-xs dark:border-[#262320]">
        <span className="text-[#8a8379] dark:text-[#78726a]">点击卡片新标签页打开</span>
        <span className="font-semibold text-[#c95c4e] opacity-85 transition-opacity group-hover:opacity-100 dark:text-[#e89d8e]">
          前往站点 →
        </span>
      </div>
    </a>
  )
}

export function Links() {
  const { openQQModal } = useQQModal()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CARD_COPY)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7e2da] bg-white px-3 py-1 text-xs font-medium text-[#6b655c] dark:border-[#2e2b27] dark:bg-[#1c1a18] dark:text-[#b5aea4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c95c4e]" />
            已收录 {FRIEND_LINKS.length} 个友好站点
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
            友情链接
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
            在方块世界之外，还有这些温暖有趣的同行者。点进去逛逛，或许能遇见新的伙伴。
          </p>
        </div>

        <Link
          to="/thanks"
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#e7e2da] bg-white px-3.5 py-2 text-xs font-medium text-[#5c564e] transition-colors hover:border-[#c95c4e]/50 hover:text-[#1f1d1a] dark:border-[#2a2724] dark:bg-[#1c1a18] dark:text-[#a8a095] dark:hover:text-[#f3efe9]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#c95c4e] dark:text-[#e89d8e]" />
          也在寻找伙伴鸣谢墙？
        </Link>
      </div>

      {/* Links Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {FRIEND_LINKS.map((link) => (
          <FriendCard key={link.url} link={link} />
        ))}
      </div>

      {/* Divider */}
      <div className="my-12 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-[#e7e2da] dark:bg-[#2a2724]" />
        <span className="text-xs font-medium text-[#8a8379] dark:text-[#78726a]">
          友链交换与本站信息
        </span>
        <span className="h-px flex-1 bg-[#e7e2da] dark:bg-[#2a2724]" />
      </div>

      {/* Exchange & Site Info */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Apply */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e7e2da] bg-white p-6 sm:p-7 lg:col-span-7 dark:border-[#2a2724] dark:bg-[#1c1a18]">
          <div>
            <h2 className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
              申请交换友链
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
              欢迎 Minecraft 社区服务器、Furry 同好站点或独立个人博客前来交换友链。希望你的站点满足：
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#4f4a43] dark:text-[#c7c0b6]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c95c4e] dark:bg-[#e89d8e]" />
                <span>网站内容健康积极，可正常稳定访问；</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c95c4e] dark:bg-[#e89d8e]" />
                <span>请先在贵站添加 FurCraft 友链，再附带站点名称、简介、图标与网址联系我们。</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#f2ede5] dark:border-[#262320]">
            <button
              type="button"
              onClick={openQQModal}
              className="inline-flex items-center gap-2 rounded-xl bg-[#c95c4e] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b54e41] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              通过 QQ 群联系
            </button>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e0d9ce] bg-[#faf8f5] px-4 py-2 text-sm font-medium text-[#1f1d1a] transition-colors hover:bg-[#efeae2] dark:border-[#2f2c28] dark:bg-[#141312] dark:text-[#f3efe9] dark:hover:bg-[#262320]"
            >
              <Mail className="h-4 w-4" />
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        {/* Right: FurCraft Site Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e7e2da] bg-[#f4f1ec]/70 p-6 sm:p-7 lg:col-span-5 dark:border-[#2a2724] dark:bg-[#181614]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                本站友链信息
              </h2>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0d9ce] bg-white px-2.5 py-1 text-xs font-medium text-[#4f4a43] transition-colors hover:border-[#c95c4e]/60 hover:text-[#1f1d1a] dark:border-[#2f2c28] dark:bg-[#1c1a18] dark:text-[#c7c0b6] dark:hover:text-[#f3efe9] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2e6b3e] dark:text-[#86c997]" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>复制 JSON</span>
                  </>
                )}
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 text-[#8a8379] dark:text-[#78726a]">名称</dt>
                <dd className="font-medium text-[#1f1d1a] dark:text-[#f3efe9]">FurCraft</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 text-[#8a8379] dark:text-[#78726a]">简介</dt>
                <dd className="text-right text-[#4f4a43] dark:text-[#c7c0b6]">
                  在方块世界中，与毛毛共绘未来
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 text-[#8a8379] dark:text-[#78726a]">网址</dt>
                <dd className="font-mono text-xs text-[#4f4a43] dark:text-[#c7c0b6]">
                  https://furcraft.top/
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 text-[#8a8379] dark:text-[#78726a]">图标</dt>
                <dd className="truncate font-mono text-xs text-[#4f4a43] dark:text-[#c7c0b6]">
                  https://furcraft.top/logo.png
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#e7e2da] bg-white p-3 dark:border-[#2a2724] dark:bg-[#1c1a18]">
            <img
              src="/logo.png"
              alt="FurCraft"
              className="h-9 w-9 rounded-lg object-cover border border-[#efeae2] dark:border-[#2e2b27]"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#1f1d1a] dark:text-[#f3efe9]">FurCraft</div>
              <div className="truncate text-[11px] text-[#8a8379] dark:text-[#9c958b]">
                在方块世界中，与毛毛共绘未来
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
