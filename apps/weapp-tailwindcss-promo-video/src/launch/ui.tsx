import type { CSSProperties, ReactNode } from 'react'
import { interpolate, interpolateColors } from 'remotion'
import { C } from '../config'
import { clamp, ease, enter } from '../motion'

export function settle(frame: number, delay = 0, distance = 18, duration = 18): CSSProperties {
  const value = enter(frame, delay, duration)
  return { transform: `translateY(${(1 - value) * distance}px)` }
}

export function reveal(frame: number, delay = 0, distance = 14, duration = 16): CSSProperties {
  const value = enter(frame, delay, duration)
  return { opacity: value, transform: `translateY(${(1 - value) * distance}px)` }
}

export function paint(frame: number, range: [number, number], from: string, to: string) {
  const progress = interpolate(frame, range, [0, 1], { ...clamp, easing: ease })
  return interpolateColors(progress, [0, 1], [from, to])
}

export function Headline({ frame, children }: { frame: number, children: ReactNode }) {
  return (
    <div style={{ position: 'absolute', left: 96, top: 148, width: 1600, fontSize: 76, fontWeight: 720, lineHeight: 1.28, letterSpacing: -0.8, ...settle(frame) }}>
      {children}
    </div>
  )
}

export function Window({ title, width, children, fontSize = 32, minHeight = 0 }: { title: string, width: number, children: ReactNode, fontSize?: number, minHeight?: number }) {
  return (
    <div style={{ width, overflow: 'hidden', borderRadius: 22, border: '1px solid #6E9BB85C', background: 'linear-gradient(180deg,#122C40 0%,#07131E 100%)', boxShadow: '0 30px 80px #00000059' }}>
      <div style={{ height: 54, display: 'flex', alignItems: 'center', gap: 8, padding: '0 22px', borderBottom: '1px solid #3C6A8444' }}>
        {['#E7A3A3', '#E4D0A0', '#8FCBB4'].map(color => <i key={color} style={{ width: 9, height: 9, borderRadius: 9, background: color, display: 'block' }} />)}
        <span className="mono" style={{ marginLeft: 12, color: '#8AABBD', fontSize: 16, letterSpacing: 0.2 }}>{title}</span>
      </div>
      <div className="mono" style={{ minHeight, padding: '32px 36px', fontSize, lineHeight: 1.65, color: '#D7F2FF' }}>{children}</div>
    </div>
  )
}

export function toneColor(tone: string) {
  if (tone === 'flag' || tone === 'package') {
    return '#8FE5BA'
  }
  if (tone === 'plain') {
    return '#A9C3D2'
  }
  return C.text
}
