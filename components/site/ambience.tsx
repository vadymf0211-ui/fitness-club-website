'use client'

import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

/**
 * Subtle gym ambience synthesized with the Web Audio API:
 * low filtered noise (room tone) + a slow sub-bass pulse.
 */
export function Ambience() {
  const [on, setOn] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const nodesRef = useRef<{ stop: () => void } | null>(null)

  const start = () => {
    const ctx = new AudioContext()
    ctxRef.current = ctx

    // Room tone: brown-ish noise through a lowpass
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.5
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 220
    const noiseGain = ctx.createGain()
    noiseGain.gain.value = 0.05

    // Slow sub pulse like distant plates dropping
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 48
    const oscGain = ctx.createGain()
    oscGain.gain.value = 0
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.08
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.02
    lfo.connect(lfoGain)
    lfoGain.connect(oscGain.gain)

    noise.connect(lowpass).connect(noiseGain).connect(ctx.destination)
    osc.connect(oscGain).connect(ctx.destination)
    noise.start()
    osc.start()
    lfo.start()

    nodesRef.current = {
      stop: () => {
        noise.stop()
        osc.stop()
        lfo.stop()
        ctx.close()
      },
    }
  }

  const toggle = () => {
    if (on) {
      nodesRef.current?.stop()
      nodesRef.current = null
      ctxRef.current = null
      setOn(false)
    } else {
      start()
      setOn(true)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Выключить звук зала' : 'Включить звук зала'}
      className="fixed bottom-5 right-5 z-[70] flex size-11 items-center justify-center border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {on ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
    </button>
  )
}
