import { fanoutParts, launchCopy, targetOutput } from '../copy'
import { C } from '../../config'
import { enter } from '../../motion'
import { Headline, reveal } from '../ui'
import { Accent } from '../../components/Stage'

const source = { x: 72, y: 528, w: 620, h: 268 }
const targetX = 1088
const targetW = 748
const targetH = 128
const targetTops = [388, 528, 668, 808] as const

export function FanoutScene({ frame }: { frame: number }) {
  const sourceCenterY = source.y + source.h / 2
  const exitX = source.x + source.w
  const strike = enter(frame, 22, 28)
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
          const progress = enter(frame, 52 + index * 22, 30)
          const centerY = targetTops[index] + targetH / 2
          const path = `M ${exitX} ${sourceCenterY} C ${exitX + 160} ${sourceCenterY}, ${targetX - 170} ${centerY}, ${targetX} ${centerY}`
          const point = cubic(progress, exitX, sourceCenterY, exitX + 160, sourceCenterY, targetX - 170, centerY, targetX, centerY)
          return (
            <g key={name}>
              <path d={path} pathLength={1} stroke="#1C4258" strokeWidth={2} fill="none" />
              <path d={path} pathLength={1} stroke="url(#fan-stroke)" strokeWidth={3} fill="none" strokeDasharray={1} strokeDashoffset={1 - progress} strokeLinecap="round" />
              {progress > 0 && progress < 1 && <circle cx={point.x} cy={point.y} r={5} fill="#E8FFF6" />}
            </g>
          )
        })}
      </svg>
      <div style={{ position: 'absolute', left: source.x, top: source.y, width: source.w, height: source.h, borderRadius: 20, border: '1px solid #6E9BB86A', background: 'linear-gradient(180deg,#123044,#081621)', boxShadow: '0 24px 60px #00000040', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 32px', gap: 14, ...reveal(frame, 6) }}>
        <div className="mono" style={{ fontSize: 28, color: '#D8F6FF' }}>{launchCopy.importLine}</div>
        <div className="mono" style={{ fontSize: 22, color: '#E7F7FF' }}>
          {launchCopy.classes.join(' ')}
          <span style={{ color: '#8FD4F2' }}>{`  ${targetOutput.written}`}</span>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 14, letterSpacing: 0.6, color: '#8AA8BA', marginBottom: 6 }}>Tailwind CSS</div>
          <StruckSelector amount={strike} />
        </div>
      </div>
      {launchCopy.targets.map((name, index) => {
        const progress = enter(frame, 52 + index * 22, 30)
        const appear = enter(frame, 10, 16)
        const web = name === 'Web'
        const landed = web ? targetOutput.web : targetOutput.miniProgram
        return (
          <div key={name} style={{ position: 'absolute', left: targetX, top: targetTops[index], width: targetW, height: targetH, borderRadius: 18, border: `1px solid ${progress > 0.85 ? '#5DDCB0' : '#2C5168'}`, background: progress > 0.85 ? 'linear-gradient(90deg,#10362E,#0C2234)' : '#0A1A28', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', opacity: appear * (0.55 + progress * 0.45), transform: `translateY(${(1 - appear) * 12}px)` }}>
            <div style={{ width: 132, fontSize: 32, fontWeight: 680, letterSpacing: -0.4 }}>{name}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 16, color: '#8FB6C8' }}>{launchCopy.classes.join(' ')}</div>
              <div style={{ position: 'relative', height: 28, marginTop: 4 }}>
                {!web && (
                  <div className="mono" style={{ fontSize: 18, color: '#E7B4B4', opacity: 1 - progress, textDecoration: 'line-through', textDecorationColor: '#E07A7A' }}>{targetOutput.tailwindSelector}</div>
                )}
                <div className="mono" style={{ position: web ? 'relative' : 'absolute', left: 0, top: 0, fontSize: 20, color: '#C8FFE8', opacity: web ? 1 : progress }}>{landed}</div>
              </div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: '#F4F7FA', display: 'grid', placeItems: 'center', opacity: 0.45 + progress * 0.55 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: targetOutput.color, opacity: 0.15 + progress * 0.85 }} />
            </div>
          </div>
        )
      })}
    </>
  )
}

function StruckSelector({ amount }: { amount: number }) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <span className="mono" style={{ fontSize: 22, color: '#E7C2C2' }}>
        {targetOutput.tailwindSelector.split('').map((character, index) => (
          <span key={`${character}-${index}`} style={{ color: '\\[]#'.includes(character) ? '#F3A3A3' : '#D5E4EE' }}>{character}</span>
        ))}
      </span>
      <span style={{ position: 'absolute', left: 0, top: '55%', height: 2, width: `${amount * 100}%`, background: '#E07A7A' }} />
    </div>
  )
}

function cubic(t: number, x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) {
  const u = 1 - t
  const mix = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
  return { x: mix(x0, x1, x2, x3), y: mix(y0, y1, y2, y3) }
}
