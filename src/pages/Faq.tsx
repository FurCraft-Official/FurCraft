import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useQQModal } from '../context/QQModalContext'
import { FAQ_ITEMS, SITE_CONFIG } from '../data/site'

const COMMUNITY_RULES = [
  {
    title: '友善交流，彼此尊重',
    detail: '无论是游戏内还是 QQ 群，请以友善平和的态度交流，禁止人身攻击、刷屏引战或发表违规内容。',
  },
  {
    title: '尊重劳动成果，严禁偷窃与破坏',
    detail: '未经允许不得拿取他人箱子里的物资，不得故意破坏他人建筑或地形；建议及时使用领地功能保护自己的家园。',
  },
  {
    title: '拒绝作弊，维护公平环境',
    detail: '禁止使用矿透、飞行、杀戮光环等任何破坏游戏公平的作弊模组或外挂，禁止利用恶性漏洞刷物品。',
  },
  {
    title: '爱护服务器资源',
    detail: '请合理规划红石机器与刷怪设施，避免建造高频卡服装置；如遇异常情况请及时向管理员反馈。',
  },
]

export function Faq() {
  const { openQQModal } = useQQModal()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-16">
      <div className="max-w-xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
          常见问题与社区公约
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#6b655c] dark:text-[#9c958b]">
          入群或正式开服前，可以先了解这些常见问题与基础游玩准则。
        </p>
      </div>

      {/* FAQ Accordion */}
      <section className="mt-10">
        <h2 className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
          常见问题
        </h2>
        <div className="mt-4 divide-y divide-[#e7e2da] rounded-2xl border border-[#e7e2da] bg-white dark:divide-[#2a2724] dark:border-[#2a2724] dark:bg-[#1c1a18]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#faf8f5] dark:hover:bg-[#221f1c] cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#1f1d1a] dark:text-[#f3efe9]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8a8379] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#c95c4e] dark:text-[#e89d8e]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-[#5c564e] dark:text-[#a8a095]">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Community Rules */}
      <section className="mt-12">
        <h2 className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
          社区基本公约
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {COMMUNITY_RULES.map((rule, idx) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-[#e7e2da] bg-white p-5 dark:border-[#2a2724] dark:bg-[#1c1a18]"
            >
              <div className="font-mono text-xs font-semibold text-[#c95c4e] dark:text-[#e89d8e]">
                0{idx + 1}
              </div>
              <h3 className="mt-2 text-sm sm:text-base font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                {rule.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
                {rule.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#e7e2da] bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#2a2724] dark:bg-[#1c1a18]">
        <div>
          <h2 className="text-base font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
            还有其他想了解的问题？
          </h2>
          <p className="mt-1 text-sm text-[#6b655c] dark:text-[#9c958b]">
            欢迎直接进群询问，或发邮件联系管理员（{SITE_CONFIG.email}）。
          </p>
        </div>
        <button
          type="button"
          onClick={openQQModal}
          className="shrink-0 self-start rounded-lg bg-[#c95c4e] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b54e41] sm:self-center cursor-pointer"
        >
          加入 QQ 群提问
        </button>
      </div>
    </div>
  )
}
