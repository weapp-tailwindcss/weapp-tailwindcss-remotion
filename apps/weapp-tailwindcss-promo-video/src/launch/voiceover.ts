// 已确认的口播稿，供以后合成。当前成片不念、不烧这些句子。
export const launchVoiceover = [
  { id: 'open', start: 0, duration: 5, text: '小程序里，也能这么写 Tailwind。' },
  { id: 'fanout', start: 5, duration: 8, text: 'weapp-tailwindcss 用同一套原子类，按目标端生成正确样式。' },
  { id: 'integrate', start: 13, duration: 9, text: '不用改路由，不用换打包。现有小程序、uni-app、Taro，直接接入。' },
  { id: 'install', start: 22, duration: 5, text: '一行依赖，就能开始。' },
  { id: 'end', start: 27, duration: 3, text: '把 Tailwind 写进小程序，带到全端。' },
] as const
