export const openParts = ['小程序里，', '也能这么写 ', 'Tailwind'] as const
export const fanoutParts = ['同一套原子类，', '按目标端生成', '正确样式'] as const
export const integrateParts = ['现有项目，', '直接接入'] as const
export const installTokens = [
  { text: 'pnpm', tone: 'command' },
  { text: ' add ', tone: 'plain' },
  { text: '-D', tone: 'flag' },
  { text: ' tailwindcss ', tone: 'plain' },
  { text: 'weapp-tailwindcss', tone: 'package' },
] as const

export const installCommand = installTokens.map(token => token.text).join('')

export const launchCopy = {
  open: `${openParts[0]}${openParts[1]}${openParts[2]}`,
  fanout: `${fanoutParts[0]}${fanoutParts[1]}${fanoutParts[2]}`,
  integrate: `${integrateParts[0]}${integrateParts[1]}`,
  promise: '不用改路由 / 不用换打包',
  install: installCommand,
  product: 'weapp-tailwindcss',
  url: 'tw.weapp.dev',
  importLine: '@import "tailwindcss";',
  classes: ['px-4', 'py-2', 'text-white'] as const,
  targets: ['微信', '支付宝', '抖音', 'Web'] as const,
  platforms: ['微信', '支付宝', '抖音', 'uni-app', 'Taro', 'Mpx'] as const,
  button: '按钮',
}

// Tailwind CSS 4 默认间距：--spacing 为 0.25rem。text-white 只对应文字颜色。
export const openStyles = [
  { className: 'px-4', css: 'padding-inline: calc(var(--spacing) * 4)' },
  { className: 'py-2', css: 'padding-block: calc(var(--spacing) * 2)' },
  { className: 'text-white', css: 'color: #fff' },
] as const

// 转义规则与 v5 迁移文档一致：bg-[#102938] -> bg-_b_h102938_B
// https://tw.weapp.dev/zh-cn/docs/migrations/v5
// 这里用品牌绿，色块在深色底上能看清。小程序类名不能包含 [ ] #。
export const targetOutput = {
  written: 'bg-[#07C160]',
  tailwindSelector: String.raw`.bg-\[\#07C160\]`,
  miniProgram: 'bg-_b_h07C160_B',
  web: 'bg-[#07C160]',
  color: '#07C160',
} as const
