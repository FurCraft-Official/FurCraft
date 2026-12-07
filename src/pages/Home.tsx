import { ArrowRight, Check, Circle } from 'lucide-react'
import { useQQModal } from '../context/QQModalContext'
import { JOIN_STEPS, ROADMAP_ITEMS, SITE_CONFIG, type RoadmapItem } from '../data/site'

const FEATURES = [
  {
    title: '生存世界',
    description: '保持原版纯净生存节奏，配备领地保护机制，安心盖房子、做红石、经营自己的小天地。',
  },
  {
    title: '玩法自由',
    description: '建筑、探险、养老、休闲玩法都欢迎，没有强制日常任务，按自己的节奏慢慢玩。',
  },
  {
    title: '活跃社区',
    description: '温暖友善的毛毛同好社区，结识新伙伴，一起在方块世界留下回忆。',
  },
]

function StatusTag({ status, label }: { status: RoadmapItem['status']; label: string }) {
  const styles: Record<RoadmapItem['status'], string> = {
    done: 'border-[#c6decb] bg-[#eef7f0] text-[#2e6b3e] dark:border-[#243d2b] dark:bg-[#18261c] dark:text-[#86c997]',
    'in-progress':
      'border-[#e8cbbd] bg-[#fcf3ee] text-[#a64b3b] dark:border-[#472c25] dark:bg-[#291b18] dark:text-[#e89d8e]',
    planned:
      'border-[#e2dcd2] bg-[#f4f1ec] text-[#6b655c] dark:border-[#2f2c28] dark:bg-[#201e1c] dark:text-[#a8a095]',
    upcoming:
      'border-[#e2dcd2] bg-transparent text-[#8a8379] dark:border-[#2f2c28] dark:text-[#7d776e]',
  }

  return (
    <span className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {label}
    </span>
  )
}

export function Home() {
  const { openQQModal } = useQQModal()

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-6">
      {/* HERO */}
      <section className="py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e7e2da] bg-white px-3 py-1 text-xs font-medium text-[#6b655c] dark:border-[#2e2b27] dark:bg-[#1c1a18] dark:text-[#b5aea4]">
              <span className="h-2 w-2 rounded-full bg-[#c95c4e]" />
              服务器重开筹备中
            </div>

            <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9] leading-[1.2]">
              在方块世界中，
              <br />
              与毛毛共绘未来
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#5c564e] dark:text-[#a8a095] max-w-xl">
              FurCraft 是一个始于 {SITE_CONFIG.foundedDate} 的公益 Minecraft 生存服务器，支持
              LittleSkin 与正版鉴权。休整一段时间后，我们正在重新整理服务端与玩法，欢迎先加入 QQ
              群等候回归。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openQQModal}
                className="inline-flex items-center gap-2 rounded-xl bg-[#c95c4e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b54e41] cursor-pointer"
              >
                加入服务器 QQ 群
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#roadmap"
                className="inline-flex items-center rounded-xl border border-[#e0d9ce] bg-white px-5 py-2.5 text-sm font-medium text-[#1f1d1a] transition-colors hover:bg-[#f3efe9] dark:border-[#2f2c28] dark:bg-[#1c1a18] dark:text-[#f3efe9] dark:hover:bg-[#262320]"
              >
                查看筹备进度
              </a>
            </div>
          </div>

          {/* Info Bulletin Card */}
          <div className="md:col-span-5">
            <div className="rounded-2xl border border-[#e7e2da] bg-white p-6 dark:border-[#2a2724] dark:bg-[#1c1a18]">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt={SITE_CONFIG.name}
                  className="h-16 w-16 rounded-xl object-cover border border-[#e7e2da] dark:border-[#2f2c28]"
                />
                <div>
                  <div className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                    {SITE_CONFIG.name}
                  </div>
                  <div className="text-xs text-[#8a8379] dark:text-[#9c958b]">
                    {SITE_CONFIG.tagline}
                  </div>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-[#efeae2] border-t border-[#efeae2] text-sm dark:divide-[#2a2724] dark:border-[#2a2724]">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#6b655c] dark:text-[#9c958b]">当前阶段</dt>
                  <dd className="font-medium text-[#c95c4e] dark:text-[#e89d8e]">重开筹备中</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#6b655c] dark:text-[#9c958b]">运营方式</dt>
                  <dd className="font-medium text-[#1f1d1a] dark:text-[#f3efe9]">公益免费</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#6b655c] dark:text-[#9c958b]">登录鉴权</dt>
                  <dd className="font-medium text-[#1f1d1a] dark:text-[#f3efe9]">LittleSkin / 正版</dd>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <dt className="text-[#6b655c] dark:text-[#9c958b]">创立时间</dt>
                  <dd className="font-medium text-[#1f1d1a] dark:text-[#f3efe9]">{SITE_CONFIG.foundedDate}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-t border-[#e7e2da] py-14 dark:border-[#2a2724]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {FEATURES.map((item, idx) => (
            <div key={item.title} className="space-y-2">
              <div className="font-mono text-xs text-[#8a8379] dark:text-[#78726a]">
                0{idx + 1}
              </div>
              <h2 className="text-lg font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#5c564e] dark:text-[#a8a095]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* REOPENING CHECKLIST */}
      <section id="roadmap" className="border-t border-[#e7e2da] py-14 dark:border-[#2a2724]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
              重开筹备清单
            </h2>
            <p className="mt-1.5 text-sm text-[#6b655c] dark:text-[#9c958b]">
              好久不见，我们在按部就班准备回归版本，最新进展会同步到 QQ 群。
            </p>
          </div>
          <button
            type="button"
            onClick={openQQModal}
            className="inline-flex items-center gap-1 self-start text-sm font-medium text-[#c95c4e] hover:underline underline-offset-4 dark:text-[#e89d8e] cursor-pointer"
          >
            进群看最新消息
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 divide-y divide-[#e7e2da] rounded-2xl border border-[#e7e2da] bg-white dark:divide-[#2a2724] dark:border-[#2a2724] dark:bg-[#1c1a18]">
          {ROADMAP_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  {item.status === 'done' ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2e6b3e] text-white dark:bg-[#4f9a64] dark:text-[#141312]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  ) : item.status === 'in-progress' ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#c95c4e] dark:border-[#e89d8e]">
                      <span className="h-2 w-2 rounded-full bg-[#c95c4e] dark:bg-[#e89d8e]" />
                    </span>
                  ) : (
                    <Circle className="h-4.5 w-4.5 text-[#cfc8be] dark:text-[#45403a]" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#1f1d1a] dark:text-[#f3efe9]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6b655c] dark:text-[#9c958b]">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="pl-8 sm:pl-0">
                <StatusTag status={item.status} label={item.statusLabel} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO JOIN */}
      <section id="join" className="border-t border-[#e7e2da] py-14 dark:border-[#2a2724]">
        <h2 className="text-2xl font-bold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
          如何加入服务器
        </h2>
        <p className="mt-1.5 text-sm text-[#6b655c] dark:text-[#9c958b]">
          开服地址与整合包将在正式重开时于群内公布，你可以先按下面三步做好准备。
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOIN_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#e7e2da] bg-white p-6 dark:border-[#2a2724] dark:bg-[#1c1a18]"
            >
              <span className="font-mono text-xs font-semibold text-[#c95c4e] dark:text-[#e89d8e]">
                STEP {item.step}
              </span>
              <h3 className="mt-2.5 text-base font-bold text-[#1f1d1a] dark:text-[#f3efe9]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6b655c] dark:text-[#9c958b]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="pb-16 pt-2">
        <div className="rounded-xl border border-[#e7e2da] bg-[#f4f1ec] px-5 py-4 text-xs leading-relaxed text-[#6b655c] dark:border-[#2a2724] dark:bg-[#1a1816] dark:text-[#8f887e]">
          <span className="font-semibold text-[#1f1d1a] dark:text-[#d6cfc5]">免责声明：</span>
          “Minecraft” 和 “我的世界” 是 Mojang AB 的注册商标。“FurCraft” 和本网站与 Mojang 或 Microsoft 无任何从属关系。“FurCraft” 是一个独立的社区公益服务器，非 Minecraft 官方服务器。
        </div>
      </section>
    </div>
  )
}
