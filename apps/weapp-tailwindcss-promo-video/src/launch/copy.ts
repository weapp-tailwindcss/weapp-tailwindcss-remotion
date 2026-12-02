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
