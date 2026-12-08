export interface RoadmapItem {
  title: string
  description: string
  status: 'done' | 'in-progress' | 'planned' | 'upcoming'
  statusLabel: string
}

export interface FriendLink {
  title: string
  avatar: string
  description: string
  url: string
  tag?: string
}

export interface DonateMethod {
  id: string
  name: string
  subtitle: string
  image: string
}

export type ThanksTier = 'rainbow' | 'gold' | 'silver' | 'normal'

export interface ThanksPerson {
  name: string
  tier: ThanksTier
}

export const THANKS_LIST: ThanksPerson[] = [
  // 炫彩色
  { name: '麟瑞Sama', tier: 'rainbow' },
  // 金色
  { name: '北尘', tier: 'gold' },
  { name: 'fasfuah', tier: 'gold' },
  { name: 'advan10', tier: 'gold' },
  { name: '小晴同学', tier: 'gold' },
  { name: 'ShirayukiKanade', tier: 'gold' },
  { name: '神秘人', tier: 'gold' },
  { name: 'MCJPG', tier: 'gold' },
  { name: 'qingfong1234', tier: 'gold' },
  { name: 'Neokoni', tier: 'gold' },
  // 银色
  { name: 'RegadPole', tier: 'silver' },
  { name: 'GeekerKuan', tier: 'silver' },
  { name: 'whycf', tier: 'silver' },
  { name: 'cigcig', tier: 'silver' },
  { name: 'suiyue', tier: 'silver' },
  { name: 'ecraft', tier: 'silver' },
  { name: 'Yiyang', tier: 'silver' },
  { name: 'GodReal', tier: 'silver' },
  { name: 'Lonely', tier: 'silver' },
  { name: 'JIUSHIER', tier: 'silver' },
  { name: '海盐柠檬茶', tier: 'silver' },
  // 普通
  { name: 'Bin_bin', tier: 'normal' },
  { name: 'lol', tier: 'normal' },
  { name: 'Miaowuji', tier: 'normal' },
  { name: '懒狗阿泽', tier: 'normal' },
  { name: 'BreadDog', tier: 'normal' },
  { name: '玄', tier: 'normal' },
  { name: '山石', tier: 'normal' },
  { name: 'AKARISE', tier: 'normal' },
]

export const SITE_CONFIG = {
  name: 'FurCraft',
  slogan: '在方块世界中，与毛毛共绘未来',
  tagline: '生存 · 玩法 · 社区',
  foundedDate: '2024 年 11 月 9 日',
  qqGroupUrl: 'https://qm.qq.com/q/1iOMVXqtIw',
  githubUrl: 'https://github.com/FurCraft-Official/FurCraft',
  email: 'admin@furcraft.top',
  authorName: 'BeiChen',
  authorUrl: 'https://www.beichen.icu',
  ownerBlogUrl: 'https://blog.beichen.icu',
} as const

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    title: '官方网站翻新',
    description: '重写官网代码，精简页面结构，作为后续开服与公告发布入口。',
    status: 'done',
    statusLabel: '已完成',
  },
  {
    title: '服务端核心与插件整理',
    description: '升级新版 Minecraft 服务端，重新调校生存玩法、领地保护与基础优化。',
    status: 'in-progress',
    statusLabel: '进行中',
  },
  {
    title: '整合包与鉴权适配',
    description: '完成 LittleSkin 与正版双鉴权配置，整理轻量客户端包方便直接进服。',
    status: 'planned',
    statusLabel: '计划中',
  },
  {
    title: '回归内测与正式开服',
    description: '在 QQ 群内率先公布测试时间、服务器地址与开服安排。',
    status: 'upcoming',
    statusLabel: '待定',
  },
]

export const JOIN_STEPS = [
  {
    step: '01',
    title: '加入官方 QQ 群',
    description: '群内会同步重开筹备进度、内测通知与日常交流，请按弹窗提示填写验证问题。',
  },
  {
    step: '02',
    title: '等待开服公告与整合包',
    description: '服务器重新开放时，最新的连接地址、版本要求和推荐整合包会第一时间发在群公告。',
  },
  {
    step: '03',
    title: '配置鉴权，进入世界',
    description: '支持正版账号与 LittleSkin 外置登录，按群内指引完成设置后即可登录游玩。',
  },
] as const

export const FRIEND_LINKS: FriendLink[] = [
  {
    title: 'Craft233',
    avatar: 'https://res.neokoni.ink/craft233/img/craft233_logo.svg',
    description: '简单纯粹，在未知中探索。在尝试中找到尽可能优的生存体验。与玩家一起，携手出发。',
    url: 'https://www.craft233.top/',
    tag: '生存社区',
  },
  {
    title: 'FuzzStar',
    avatar: 'https://mc.fuzstar.net/favicon.svg',
    description: '愿你在星港，遇见同好，也遇见自己',
    url: 'https://mc.fuzstar.net/',
    tag: '暖绒星港',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '服务器什么时候重新开服？',
    answer:
      '目前正处于重开筹备阶段，服务端核心、插件与整合包仍在整理和调试中。具体的内测时间与正式开服公告会第一时间在官方 QQ 群内发布。',
  },
  {
    question: '需要正版账号吗？支持哪些登录方式？',
    answer:
      '同时支持 Minecraft 正版账号与 LittleSkin 外置登录。如果没有正版账号，可以前往 LittleSkin 免费注册账号，并使用支持外置登录的启动器（如 PCL2、HMCL）配置后进入。',
  },
  {
    question: '服务器收费吗？会有氪金特权吗？',
    answer:
      'FurCraft 坚持纯公益免费运营，不售卖破坏游戏平衡的数值道具或特权，所有玩家均享有平等的游戏体验。',
  },
  {
    question: '如何保护自己的建筑和箱子不被破坏？',
    answer:
      '服务器配备领地保护与基础防熊机制，正式开服后会在群内提供简洁的圈地与常用指令教程，让大家可以安心建造与养老。',
  },
  {
    question: '有哪些必须遵守的社区公约？',
    answer:
      '请保持友善交流、尊重他人的劳动成果。严禁偷窃、恶意破坏他人建筑、使用作弊客户端（外挂）、恶意卡服及刷屏引战，共同维护轻松融洽的社区氛围。',
  },
]

export const DONATE_METHODS: DonateMethod[] = [
  {
    id: 'alipay',
    name: '支付宝',
    subtitle: 'Alipay',
    image: '/ZFB.jpg',
  },
  {
    id: 'wechat',
    name: '微信支付',
    subtitle: 'WeChat Pay',
    image: '/VX.png',
  },
  {
    id: 'qqpay',
    name: 'QQ 钱包',
    subtitle: 'QQ Pay',
    image: '/QQpay.png',
  },
]
