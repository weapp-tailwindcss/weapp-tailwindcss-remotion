import { fanoutParts, launchCopy } from '../copy'
import { C } from '../../config'
import { enter } from '../../motion'
import { Headline, reveal } from '../ui'
import { Accent } from '../../components/Stage'

const source = { x: 96, y: 608, w: 620, h: 150 }
const targetX = 1100
const targetW = 724
const targetH = 112
const targetTops = [412, 548, 684, 820] as const

export function FanoutScene({ frame }: { frame: number }) {
  const sourceCenterY = source.y + source.h / 2
  const exitX = source.x + source.w
  return (
    <>
      <Headline frame={frame}>
        <div>{fanoutParts[0]}</div>
        <div>
          {fanoutParts[1]}
          <Accent>{fanoutParts[2]}</Accent>
        </div>
      </Headline>
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <defs>
          <linearGradient id="fan-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C.green} />
            <stop offset="1" stopColor={C.blue} />
          </linearGradient>
        </defs>
        {launchCopy.targets.map((name, index) => {
          const progress = enter(frame, 34 + index * 26, 34)
          const centerY = targetTops[index] + targetH / 2
          const path = `M ${exitX} ${sourceCenterY} C ${exitX + 150} ${sourceCenterY}, ${targetX - 160} ${centerY}, ${targetX} ${centerY}`
          const point = cubic(progress, exitX, sourceCenterY, exitX + 150, sourceCenterY, targetX - 160, centerY, targetX, centerY)
          return (
            <g key={name}>
              <path d={path} pathLength={1} stroke="#1C4258" strokeWidth={2} fill="none" />
              <path d={path} pathLength={1} stroke="url(#fan-stroke)" strokeWidth={3} fill="none" strokeDasharray={1} strokeDashoffset={1 - progress} strokeLinecap="round" />
              {progress > 0 && progress < 1 && <circle cx={point.x} cy={point.y} r={5} fill="#E8FFF6" />}
            </g>
          )
        })}
      </svg>
      <div style={{ position: 'absolute', left: source.x, top: source.y, width: source.w, height: source.h, borderRadius: 20, border: '1px solid #6E9BB86A', background: 'linear-gradient(180deg,#123044,#081621)', boxShadow: '0 24px 60px #00000040', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 36px', ...reveal(frame, 8) }}>
        <div className="mono" style={{ fontSize: 30, color: '#D8F6FF' }}>{launchCopy.importLine}</div>
        <div className="mono" style={{ marginTop: 14, fontSize: 18, color: '#8FB6C8' }}>{launchCopy.classes.join(' ')}</div>
      </div>
      {launchCopy.targets.map((name, index) => {
        const progress = enter(frame, 34 + index * 26, 34)
        const appear = enter(frame, 12, 16)
        return (
          <div key={name} style={{ position: 'absolute', left: targetX, top: targetTops[index], width: targetW, height: targetH, borderRadius: 18, border: `1px solid ${progress > 0.85 ? '#5DDCB0' : '#2C5168'}`, background: progress > 0.85 ? 'linear-gradient(90deg,#10362E,#0C2234)' : '#0A1A28', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 32px', opacity: appear * (0.45 + progress * 0.55), transform: `translateY(${(1 - appear) * 12}px)` }}>
            <div style={{ fontSize: 36, fontWeight: 680, letterSpacing: -0.4 }}>{name}</div>
            <div className="mono" style={{ marginTop: 6, fontSize: 16, color: '#9FE6C8', opacity: progress }}>{launchCopy.classes.join(' ')}</div>
          </div>
        )
      })}
    </>
  )
}

function cubic(t: number, x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) {
  const u = 1 - t
  const mix = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
  return { x: mix(x0, x1, x2, x3), y: mix(y0, y1, y2, y3) }
}
