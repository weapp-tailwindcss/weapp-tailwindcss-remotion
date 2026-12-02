import { integrateParts, launchCopy } from '../copy'
import { enter } from '../../motion'
import { Headline, reveal } from '../ui'
import { Accent } from '../../components/Stage'

export function IntegrateScene({ frame }: { frame: number }) {
  const promise = enter(frame, 8, 16)
  return (
    <>
      <Headline frame={frame}>
        <div>
          {integrateParts[0]}
          <Accent>{integrateParts[1]}</Accent>
        </div>
      </Headline>
      <div style={{ position: 'absolute', left: 96, top: 392, fontSize: 52, fontWeight: 650, letterSpacing: -0.4, opacity: promise, transform: `translateY(${(1 - promise) * 12}px)` }}>
        {launchCopy.promise}
      </div>
      <div style={{ position: 'absolute', left: 96, top: 548, width: 1728, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 18, ...reveal(frame, 28, 10, 14) }}>
        {launchCopy.platforms.map((name, index) => {
          const on = enter(frame, 48 + index * 26, 14)
          return (
            <div key={name} style={{ height: 132, borderRadius: 18, border: `1px solid rgba(${on > 0.5 ? '94,220,176' : '48,86,108'},${0.45 + on * 0.55})`, background: on > 0.65 ? 'linear-gradient(180deg,#12382F,#0C2233)' : '#0A1928', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on > 0.8 ? '0 0 36px #07C16022' : undefined }}>
              <span style={{ fontSize: 32, fontWeight: 680, letterSpacing: -0.3, color: mix('#7E98A8', '#F4FBFF', on) }}>{name}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}

function mix(from: string, to: string, amount: number) {
  const parse = (hex: string) => [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16))
  const start = parse(from)
  const end = parse(to)
  return `#${start.map((channel, index) => Math.round(channel + (end[index] - channel) * amount).toString(16).padStart(2, '0')).join('')}`
}
