import { installCommand, installTokens } from '../copy'
import { reveal, toneColor, Window } from '../ui'

export function InstallScene({ frame }: { frame: number }) {
  const count = Math.max(0, Math.min(installCommand.length, Math.floor((frame - 20) / 2)))
  const typed = frame >= 20
  const caretOn = count < installCommand.length || Math.floor(frame / 15) % 2 === 0
  let remaining = count
  return (
    <div style={{ position: 'absolute', left: 250, top: 400, ...reveal(frame, 0, 16, 16) }}>
      <Window title="terminal" width={1420} fontSize={48} minHeight={124}>
        <div style={{ display: 'flex', alignItems: 'center', minHeight: 64 }}>
          <span style={{ color: '#6E93A8', marginRight: 18 }}>$</span>
          <span style={{ whiteSpace: 'pre' }}>
            {installTokens.map((token) => {
              const visible = token.text.slice(0, Math.max(0, remaining))
              remaining -= token.text.length
              if (!visible) {
                return null
              }
              return <span key={token.text} style={{ color: toneColor(token.tone) }}>{visible}</span>
            })}
          </span>
          {typed && <span style={{ width: 3, height: 48, marginLeft: 4, background: '#C8F4FF', opacity: caretOn ? 1 : 0 }} />}
        </div>
      </Window>
    </div>
  )
}
