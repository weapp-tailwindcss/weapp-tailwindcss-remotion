import type { ReactNode } from 'react'
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import { Brand } from '../components/Stage'
import { C, FPS, launchFilm, type LaunchSceneId } from '../config'
import { clamp } from '../motion'
import { EndScene } from './scenes/EndScene'
import { FanoutScene } from './scenes/FanoutScene'
import { InstallScene } from './scenes/InstallScene'
import { IntegrateScene } from './scenes/IntegrateScene'
import { OpenScene } from './scenes/OpenScene'

const overlap = 8

export function LaunchVideo() {
  const frame = useCurrentFrame()
  const active = launchFilm.scenes.find(scene => frame >= scene.from * FPS && frame < (scene.from + scene.duration) * FPS) ?? launchFilm.scenes[launchFilm.scenes.length - 1]
  return (
    <LaunchStage frame={frame} hideBrand={active.id === 'end'}>
      {launchFilm.scenes.map((scene, index) => {
        const start = scene.from * FPS
        const end = (scene.from + scene.duration) * FPS
        const last = index === launchFilm.scenes.length - 1
        const visibleEnd = last ? end : end + overlap
        if (frame < start || frame >= visibleEnd) {
          return null
        }
        const fadeIn = index === 0 ? 1 : interpolate(frame, [start, start + overlap], [0, 1], clamp)
        const fadeOut = last ? 1 : interpolate(frame, [end, visibleEnd], [1, 0], clamp)
        return (
          <AbsoluteFill key={scene.id} style={{ opacity: fadeIn * fadeOut }}>
            <SceneBody id={scene.id} frame={frame - start} />
          </AbsoluteFill>
        )
      })}
    </LaunchStage>
  )
}

export function LaunchCover() {
  return (
    <LaunchStage frame={146} cover>
      <OpenScene frame={146} />
    </LaunchStage>
  )
}

function SceneBody({ id, frame }: { id: LaunchSceneId, frame: number }) {
  if (id === 'open') {
    return <OpenScene frame={frame} />
  }
  if (id === 'fanout') {
    return <FanoutScene frame={frame} />
  }
  if (id === 'integrate') {
    return <IntegrateScene frame={frame} />
  }
  if (id === 'install') {
    return <InstallScene frame={frame} />
  }
  return <EndScene frame={frame} />
}

export function LaunchStage({ children, frame, hideBrand = false, cover = false }: { children: ReactNode, frame: number, hideBrand?: boolean, cover?: boolean }) {
  const { durationInFrames } = useVideoConfig()
  const total = Math.max(durationInFrames - 1, 1)
  const brand = hideBrand ? interpolate(frame, [27 * FPS, 27 * FPS + 10], [1, 0], clamp) : 1
  return (
    <AbsoluteFill style={{ background: C.background, color: C.text, overflow: 'hidden', fontFamily: 'Noto Sans SC Variable' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(980px 560px at 76% 38%, #0B4A6A44, transparent 68%), radial-gradient(720px 480px at 12% 88%, #07C16014, transparent 70%), linear-gradient(180deg,#071422,#040D1A 70%)' }} />
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(#8FB4C822 0.8px, transparent 0.8px)', backgroundSize: '32px 32px', opacity: hideBrand ? 0.08 : 0.2 }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 45%, #02060C 100%)', opacity: 0.45 }} />
      <div style={{ position: 'absolute', left: 96, top: 44, opacity: brand }}>
        <Brand size={40} />
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 108, height: 1, background: '#7EB5CF24', opacity: brand }} />
      {children}
      {!cover && (
        <div style={{ position: 'absolute', left: 96, right: 96, bottom: 36, height: 2, background: '#41657844' }}>
          <div style={{ width: `${frame / total * 100}%`, height: 2, background: `linear-gradient(90deg,${C.green},${C.blue})` }} />
        </div>
      )}
    </AbsoluteFill>
  )
}
