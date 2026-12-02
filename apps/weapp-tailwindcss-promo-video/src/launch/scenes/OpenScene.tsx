import { launchCopy, openParts, openStyles } from '../copy'
import { enter } from '../../motion'
import { Headline, paint, reveal, Window } from '../ui'
import { Accent } from '../../components/Stage'

const beats = [32, 66, 100] as const

export function OpenScene({ frame }: { frame: number }) {
  const lit = beats.map((_, index) => enter(frame, beats[index], 12))
  const padX = paintNumber(frame, [32, 64], 16, 72)
  const padY = paintNumber(frame, [66, 98], 8, 34)
  const ink = paint(frame, [100, 128], '#8EA3B5', '#FFFFFF')
  return (
    <>
      <Headline frame={frame}>
        <div>{openParts[0]}</div>
        <div>
          {openParts[1]}
          <Accent>{openParts[2]}</Accent>
        </div>
      </Headline>
      <div style={{ position: 'absolute', left: 96, top: 528, ...reveal(frame, 12) }}>
        <Window title="button" width={960} fontSize={32} minHeight={148}>
          <div style={{ whiteSpace: 'pre', display: 'flex', alignItems: 'center' }}>
            <span style={{ color: '#8FD4F2' }}>{'<button '}</span>
            <span style={{ color: '#93AFC0' }}>class=&quot;</span>
            {launchCopy.classes.map((name, index) => (
              <span key={name} style={{ display: 'inline-flex' }}>
                {index > 0 && <span style={{ color: '#93AFC0' }}> </span>}
                <span style={{ color: mixText('#8EACBE', '#D8FFE9', lit[index]), background: `rgba(18,111,83,${0.08 + lit[index] * 0.38})`, borderRadius: 6, boxShadow: lit[index] > 0.2 ? `inset 0 0 0 1px rgba(68,202,155,${lit[index]})` : undefined, padding: '0 6px' }}>{name}</span>
              </span>
            ))}
            <span style={{ color: '#93AFC0' }}>&quot;&gt;</span>
          </div>
        </Window>
      </div>
      <div style={{ position: 'absolute', left: 1128, top: 430, width: 696, height: 420, borderRadius: 28, background: 'linear-gradient(180deg,#F7FBFD,#E6EEF3)', boxShadow: '0 36px 90px #00000055', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, ...reveal(frame, 18) }}>
        <div style={{ padding: `${padY}px ${padX}px`, borderRadius: 18, background: '#1B2836', color: ink, border: '1.5px solid #314556', fontSize: 52, fontWeight: 720, lineHeight: 1.1, letterSpacing: 2 }}>{launchCopy.button}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 520 }}>
          {openStyles.map((style, index) => (
            <div key={style.className} className="mono" style={{ fontSize: 20, lineHeight: 1.3, color: '#1A3C4E', opacity: lit[index] }}>{style.css}</div>
          ))}
        </div>
      </div>
    </>
  )
}

function paintNumber(frame: number, range: [number, number], from: number, to: number) {
  const value = enter(frame, range[0], range[1] - range[0])
  return from + (to - from) * value
}

function mixText(from: string, to: string, amount: number) {
  const parse = (hex: string) => [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16))
  const start = parse(from)
  const end = parse(to)
  return `#${start.map((channel, index) => Math.round(channel + (end[index] - channel) * amount).toString(16).padStart(2, '0')).join('')}`
}
