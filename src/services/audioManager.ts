import type { AnimalId } from '../components/animals/animalTypes'
import { ALL_ANIMAL_IDS } from '../components/animals/animalSoundSources'

type SoundType = 'pop' | 'chime' | 'whoosh' | 'splat' | 'peekaboo'

class AudioManagerClass {
  private ctx: AudioContext | null = null
  private unlocked = false
  private preferredVoice: SpeechSynthesisVoice | null = null
  private sampleCache = new Map<string, HTMLAudioElement>()

  unlock() {
    if (this.unlocked && this.ctx) return
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    this.ctx = new AudioCtx()
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    this.unlocked = true
    this.loadVoice()
    this.preloadAnimalSamples()
  }

  private loadVoice() {
    if (!window.speechSynthesis) return
    const pick = () => {
      const voices = window.speechSynthesis.getVoices()
      this.preferredVoice =
        voices.find((v) => v.lang.startsWith('en') && /female|samantha|karen|zira|fiona/i.test(v.name)) ??
        voices.find((v) => v.lang.startsWith('en')) ??
        null
    }
    pick()
    window.speechSynthesis.onvoiceschanged = pick
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx) this.unlock()
    return this.ctx
  }

  play(type: SoundType) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime

    switch (type) {
      case 'pop':
        this.playPop(ctx, now)
        break
      case 'chime':
        this.playChime(ctx, now)
        break
      case 'whoosh':
        this.playWhoosh(ctx, now)
        break
      case 'splat':
        this.playSplat(ctx, now)
        break
      case 'peekaboo':
        this.playPeekaboo(ctx, now)
        break
    }
  }

  playAnimal(id: AnimalId) {
    this.stopAnimalSounds()
    this.playSample(`animals/${id}.mp3`)
  }

  stopAnimalSounds() {
    this.sampleCache.forEach((audio) => {
      audio.pause()
      audio.currentTime = 0
    })
  }

  stopSpeech() {
    window.speechSynthesis?.cancel()
  }

  private preloadAnimalSamples() {
    ALL_ANIMAL_IDS.forEach((id) => {
      this.getSample(`animals/${id}.mp3`)
    })
  }

  private getSample(relativePath: string): HTMLAudioElement {
    let audio = this.sampleCache.get(relativePath)
    if (!audio) {
      audio = new Audio(`${import.meta.env.BASE_URL}sounds/${relativePath}`)
      audio.preload = 'auto'
      this.sampleCache.set(relativePath, audio)
    }
    return audio
  }

  private playSample(relativePath: string) {
    const audio = this.getSample(relativePath)
    audio.currentTime = 0
    void audio.play().catch(() => {})
  }

  speak(text: string) {
    if (!window.speechSynthesis) return
    this.stopSpeech()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.78
    utterance.pitch = 1.35
    utterance.volume = 0.95
    if (this.preferredVoice) utterance.voice = this.preferredVoice
    window.speechSynthesis.speak(utterance)
  }

  private connectFiltered(
    ctx: AudioContext,
    source: AudioNode,
    volume: number,
    startTime: number,
    duration: number,
    filterFreq = 2400,
  ) {
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(filterFreq, startTime)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)
    source.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    return { gain, filter }
  }

  private playPop(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(680, now)
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.12)
    this.connectFiltered(ctx, osc, 0.35, now, 0.14, 3200)
    osc.start(now)
    osc.stop(now + 0.16)

    const noise = this.createNoise(ctx, 0.06)
    this.connectFiltered(ctx, noise, 0.08, now, 0.06, 5000)
    noise.start(now)
    noise.stop(now + 0.08)
  }

  private playChime(ctx: AudioContext, now: number) {
    ;[523, 659, 784, 1047].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now + i * 0.07)
      this.connectFiltered(ctx, osc, 0.18 - i * 0.03, now + i * 0.07, 0.35, 4000)
      osc.start(now + i * 0.07)
      osc.stop(now + i * 0.07 + 0.4)
    })
  }

  private playWhoosh(ctx: AudioContext, now: number) {
    const noise = this.createNoise(ctx, 0.25)
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(800, now)
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.25)
    filter.Q.value = 0.8
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.12, now + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)
    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    noise.start(now)
    noise.stop(now + 0.28)
  }

  private playSplat(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(220, now)
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.1)
    this.connectFiltered(ctx, osc, 0.22, now, 0.12, 1800)
    osc.start(now)
    osc.stop(now + 0.14)

    const noise = this.createNoise(ctx, 0.05)
    this.connectFiltered(ctx, noise, 0.1, now, 0.05, 2500)
    noise.start(now)
    noise.stop(now + 0.06)
  }

  private playPeekaboo(ctx: AudioContext, now: number) {
    ;[440, 554, 659].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.09)
      this.connectFiltered(ctx, osc, 0.2, now + i * 0.09, 0.15, 3500)
      osc.start(now + i * 0.09)
      osc.stop(now + i * 0.09 + 0.18)
    })
  }

  private createNoise(ctx: AudioContext, duration: number) {
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    return source
  }
}

export const audioManager = new AudioManagerClass()

export function playAnimalSound(id: AnimalId) {
  audioManager.playAnimal(id)
}
