import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useQQModal } from '../context/QQModalContext'
import { SITE_CONFIG } from '../data/site'

export function Donate() {
  const { openQQModal } = useQQModal()

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 sm:py-20">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e7e2da] bg-white px-3 py-1 text-xs font-medium text-[#6b655c] dark:border-[#2e2b27] dark:bg-[#1c1a18] dark:text-[#9c958b]">
          赞助通道暂未开启
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1f1d1a] dark:text-[#f3efe9]">
          谢谢你还愿意点开这一页
        </h1>
      </div>

      <article className="mt-8 space-y-5 rounded-2xl border border-[#e7e2da] bg-white p-7 sm:p-10 text-sm sm:text-[15px] leading-8 text-[#4a453e] dark:border-[#2a2724] dark:bg-[#1c1a18] dark:text-[#c7c0b6]">
        <p>
          服务器关了这么久，其实我们也没想到，还会有人记得 FurCraft，甚至点进「赞助」这一页来看看。
        </p>

        <p>
          趁着现在还在重开筹备阶段，我们先把收款码收起来了。在服务器真正重新点亮、大家又能安安心心上线盖房子之前，实在不好意思收任何人的心意。
        </p>

        <p>
          回头看从 {SITE_CONFIG.foundedDate} 走到现在，开一个公益服这件事，说大不大，说小也不小。很多时候确实像一场“自我感动”——熬夜折腾配置、修完一个报错又冒出下一个、盯着后台日志发呆，偶尔也会怀疑这么做到底值不值得。但每次想起群里大家凑在一起插科打诨的样子，想起那些一起挖过的矿道、盖了一半的木屋、还有素未谋面却互相照应的毛毛们，又会觉得：只要还有人期待这片方块世界，把火把重新点起来就是一件很值得的事。
        </p>

        <p>
          所以这一次，我们想把节奏放慢一点，把基础打牢一点，不敷衍自己，也不辜负还愿意等我们的你们。
        </p>

        <p>
          比起赞助，现在更珍贵的，是你还能来群里说一声“我还在”，或者等将来开服那天，背上背包重新走进来。这就已经是对我们最好的支持了。
        </p>

        <div className="pt-4 border-t border-[#efeae2] dark:border-[#2a2724] flex flex-col gap-1 text-right text-xs sm:text-sm text-[#8a8379] dark:text-[#9c958b]">
          <span className="font-semibold text-[#1f1d1a] dark:text-[#f3efe9]">
            —— {SITE_CONFIG.name} 团队
          </span>
          <span>期待在重逢的那天，再一起看一次方块世界的日出</span>
        </div>
      </article>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6b655c] transition-colors hover:text-[#1f1d1a] dark:text-[#9c958b] dark:hover:text-[#f3efe9]"
        >
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>

        <button
          type="button"
          onClick={openQQModal}
          className="rounded-lg bg-[#c95c4e] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b54e41] cursor-pointer"
        >
          来 QQ 群聊聊近况
        </button>
      </div>
    </div>
  )
}
