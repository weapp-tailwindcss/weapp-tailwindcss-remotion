import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { filmFor, FPS, isTypographyCut, launchFilm } from '../config'
import { fanoutParts, installCommand, integrateParts, launchCopy, openParts, openStyles, targetOutput } from './copy'
import { launchVoiceover } from './voiceover'

describe('30 秒中文横版分镜', () => {
  it('时长、画幅和镜头边界符合确认分镜', () => {
    expect(launchFilm.width).toBe(1920)
    expect(launchFilm.height).toBe(1080)
    expect(launchFilm.width / launchFilm.height).toBeCloseTo(16 / 9)
    expect(launchFilm.seconds).toBe(30)
    expect(launchFilm.seconds * FPS).toBe(900)
    expect(launchFilm.scenes.map(scene => [scene.id, scene.from, scene.duration])).toEqual([
      ['open', 0, 5],
      ['fanout', 5, 8],
      ['integrate', 13, 9],
      ['install', 22, 5],
      ['end', 27, 3],
    ])
    expect(isTypographyCut('landscape', 'zh')).toBe(true)
    expect(isTypographyCut('landscape', 'en')).toBe(false)
    expect(isTypographyCut('portrait', 'zh')).toBe(false)
    expect(filmFor('landscape', 'zh').seconds).toBe(30)
    expect(filmFor('landscape', 'en').seconds).toBe(60)
    expect(filmFor('portrait', 'zh').seconds).toBe(30)
    let cursor = 0
    for (const scene of launchFilm.scenes) {
      expect(scene.from).toBe(cursor)
      cursor += scene.duration
    }
    expect(cursor).toBe(30)
    for (let frame = 0; frame < launchFilm.seconds * FPS; frame++) {
      expect(launchFilm.scenes.filter(scene => frame >= scene.from * FPS && frame < (scene.from + scene.duration) * FPS)).toHaveLength(1)
    }
  })

  it('画面只用确认过的句子', () => {
    expect(openParts.join('')).toBe('小程序里，也能这么写 Tailwind')
    expect(fanoutParts.join('')).toBe('同一套原子类，按目标端生成正确样式')
    expect(integrateParts.join('')).toBe('现有项目，直接接入')
    expect(launchCopy.open).toBe('小程序里，也能这么写 Tailwind')
    expect(launchCopy.fanout).toBe('同一套原子类，按目标端生成正确样式')
    expect(launchCopy.integrate).toBe('现有项目，直接接入')
    expect(launchCopy.promise).toBe('不用改路由 / 不用换打包')
    expect(installCommand).toBe('pnpm add -D tailwindcss weapp-tailwindcss')
    expect(launchCopy.install).toBe(installCommand)
    expect(launchCopy.product).toBe('weapp-tailwindcss')
    expect(launchCopy.url).toBe('tw.weapp.dev')
    expect(launchCopy.importLine).toBe('@import "tailwindcss";')
    expect(launchCopy.classes.join(' ')).toBe('px-4 py-2 text-white')
    expect([...launchCopy.targets]).toEqual(['微信', '支付宝', '抖音', 'Web'])
    expect([...launchCopy.platforms]).toEqual(['微信', '支付宝', '抖音', 'uni-app', 'Taro', 'Mpx'])
    expect(openStyles.map(style => style.css)).toEqual([
      'padding-inline: calc(var(--spacing) * 4)',
      'padding-block: calc(var(--spacing) * 2)',
      'color: #fff',
    ])
    expect(openStyles.find(style => style.className === 'text-white')?.css).not.toMatch(/background|blue|0EA5E9/i)
    expect(targetOutput.written).toBe('bg-[#07C160]')
    expect(targetOutput.web).toBe('bg-[#07C160]')
    expect(targetOutput.miniProgram).toBe('bg-_b_h07C160_B')
    expect(targetOutput.tailwindSelector).toBe(String.raw`.bg-\[\#07C160\]`)
    expect(targetOutput.miniProgram).not.toBe(targetOutput.web)
  })

  it('口播稿留到以后，不写进画面主标题', () => {
    expect(launchVoiceover.map(line => line.text)).toEqual([
      '小程序里，也能这么写 Tailwind。',
      'weapp-tailwindcss 用同一套原子类，按目标端生成正确样式。',
      '不用改路由，不用换打包。现有小程序、uni-app、Taro，直接接入。',
      '一行依赖，就能开始。',
      '把 Tailwind 写进小程序，带到全端。',
    ])
    expect(launchVoiceover.map(line => line.start)).toEqual([0, 5, 13, 22, 27])
    expect(launchCopy.open).not.toMatch(/一行依赖|带到全端/)
    expect(launchCopy.integrate).not.toContain('现有小程序')
  })

  it('子集字体覆盖画面和口播用字', () => {
    const glyphs = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/fonts/glyphs.txt'), 'utf8')
    const text = JSON.stringify({ launchCopy, launchVoiceover, openParts, fanoutParts, integrateParts })
    const missing = [...new Set(text)].filter(character => !glyphs.includes(character))
    expect(missing).toEqual([])
  })
})
