import { AbsoluteFill, Img, staticFile } from 'remotion'
import { launchCopy } from '../copy'
import { C } from '../../config'
import { enter } from '../../motion'

export function EndScene({ frame }: { frame: number }) {
  const logo = enter(frame, 0, 16)
  const name = enter(frame, 6, 16)
  const url = enter(frame, 12, 16)
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Img src={staticFile('brand/logo.svg')} style={{ width: 112, height: 112, opacity: logo, transform: `translateY(${(1 - logo) * 12}px)` }} />
        <div className="mono" style={{ marginTop: 36, fontSize: 68, fontWeight: 640, letterSpacing: -1.2, opacity: name, transform: `translateY(${(1 - name) * 12}px)` }}>{launchCopy.product}</div>
        <div style={{ width: 72, height: 3, marginTop: 28, borderRadius: 3, background: `linear-gradient(90deg,${C.green},${C.blue})`, opacity: url }} />
        <div className="mono" style={{ marginTop: 24, fontSize: 36, color: C.ice, opacity: url, transform: `translateY(${(1 - url) * 10}px)` }}>{launchCopy.url}</div>
      </div>
    </AbsoluteFill>
  )
}
