type SoundType =
  | 'pop'
  | 'chime'
  | 'whoosh'
  | 'moo'
  | 'baa'
  | 'oink'
  | 'meow'
  | 'woof'
  | 'quack'
  | 'roar'
  | 'splat'
  | 'peekaboo'
  | 'ribbit'
  | 'hoot'
  | 'monkey'
  | 'growl'
  | 'squeak'
  | 'yip'

class AudioManagerClass {
  private ctx: AudioContext | null = null
  private unlocked = false
  private preferredVoice: SpeechSynthesisVoice | null = null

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
      case 'moo':
        this.playMoo(ctx, now)
        break
      case 'baa':
        this.playBaa(ctx, now)
        break
      case 'oink':
        this.playOink(ctx, now)
        break
      case 'meow':
        this.playMeow(ctx, now)
        break
      case 'woof':
        this.playWoof(ctx, now)
        break
      case 'quack':
        this.playQuack(ctx, now)
        break
      case 'roar':
        this.playRoar(ctx, now)
        break
      case 'ribbit':
        this.playRibbit(ctx, now)
        break
      case 'hoot':
        this.playHoot(ctx, now)
        break
      case 'monkey':
        this.playMonkey(ctx, now)
        break
      case 'growl':
        this.playGrowl(ctx, now)
        break
      case 'squeak':
        this.playSqueak(ctx, now)
        break
      case 'yip':
        this.playYip(ctx, now)
        break
    }
  }

  speak(text: string) {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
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

  private playMoo(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(190, now)
    osc.frequency.linearRampToValueAtTime(130, now + 0.55)
    osc.frequency.linearRampToValueAtTime(110, now + 0.85)
    this.connectFiltered(ctx, osc, 0.28, now, 0.9, 900)
    osc.start(now)
    osc.stop(now + 0.95)
  }

  private playBaa(ctx: AudioContext, now: number) {
    ;[0, 0.18, 0.36].forEach((offset) => {
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(380, now + offset)
      osc.frequency.exponentialRampToValueAtTime(320, now + offset + 0.12)
      this.connectFiltered(ctx, osc, 0.14, now + offset, 0.14, 1200)
      osc.start(now + offset)
      osc.stop(now + offset + 0.16)
    })
  }

  private playOink(ctx: AudioContext, now: number) {
    ;[0, 0.12].forEach((offset) => {
      const osc = ctx.createOscillator()
      osc.type = 'square'
      osc.frequency.setValueAtTime(280, now + offset)
      osc.frequency.exponentialRampToValueAtTime(180, now + offset + 0.08)
      this.connectFiltered(ctx, osc, 0.12, now + offset, 0.1, 800)
      osc.start(now + offset)
      osc.stop(now + offset + 0.12)
    })
  }

  private playMeow(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(420, now)
    osc.frequency.linearRampToValueAtTime(680, now + 0.18)
    osc.frequency.linearRampToValueAtTime(520, now + 0.45)
    this.connectFiltered(ctx, osc, 0.2, now, 0.5, 2800)
    osc.start(now)
    osc.stop(now + 0.52)
  }

  private playWoof(ctx: AudioContext, now: number) {
    ;[0, 0.14].forEach((offset, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(i === 0 ? 180 : 140, now + offset)
      osc.frequency.exponentialRampToValueAtTime(90, now + offset + 0.1)
      this.connectFiltered(ctx, osc, 0.2, now + offset, 0.12, 700)
      osc.start(now + offset)
      osc.stop(now + offset + 0.14)
    })
  }

  private playQuack(ctx: AudioContext, now: number) {
    ;[0, 0.1].forEach((offset) => {
      const osc = ctx.createOscillator()
      osc.type = 'square'
      osc.frequency.setValueAtTime(420, now + offset)
      osc.frequency.exponentialRampToValueAtTime(280, now + offset + 0.07)
      this.connectFiltered(ctx, osc, 0.14, now + offset, 0.08, 1500)
      osc.start(now + offset)
      osc.stop(now + offset + 0.1)
    })
  }

  private playRoar(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(140, now)
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.5)
    this.connectFiltered(ctx, osc, 0.16, now, 0.55, 600)

    const noise = this.createNoise(ctx, 0.45)
    this.connectFiltered(ctx, noise, 0.08, now, 0.45, 500)

    osc.start(now)
    osc.stop(now + 0.58)
    noise.start(now)
    noise.stop(now + 0.48)
  }

  private playRibbit(ctx: AudioContext, now: number) {
    ;[0, 0.16].forEach((offset) => {
      const osc = ctx.createOscillator()
      osc.type = 'square'
      osc.frequency.setValueAtTime(320, now + offset)
      osc.frequency.exponentialRampToValueAtTime(180, now + offset + 0.08)
      this.connectFiltered(ctx, osc, 0.15, now + offset, 0.1, 1400)
      osc.start(now + offset)
      osc.stop(now + offset + 0.12)
    })
  }

  private playHoot(ctx: AudioContext, now: number) {
    ;[0, 0.35].forEach((offset) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(480, now + offset)
      osc.frequency.exponentialRampToValueAtTime(360, now + offset + 0.25)
      this.connectFiltered(ctx, osc, 0.18, now + offset, 0.28, 2000)
      osc.start(now + offset)
      osc.stop(now + offset + 0.3)
    })
  }

  private playMonkey(ctx: AudioContext, now: number) {
    ;[0, 0.08, 0.16, 0.28].forEach((offset, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(500 + i * 40, now + offset)
      osc.frequency.exponentialRampToValueAtTime(350, now + offset + 0.06)
      this.connectFiltered(ctx, osc, 0.14, now + offset, 0.08, 2500)
      osc.start(now + offset)
      osc.stop(now + offset + 0.1)
    })
  }

  private playGrowl(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(110, now)
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.35)
    this.connectFiltered(ctx, osc, 0.14, now, 0.38, 500)
    osc.start(now)
    osc.stop(now + 0.4)
  }

  private playSqueak(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, now)
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08)
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.2)
    this.connectFiltered(ctx, osc, 0.16, now, 0.22, 3500)
    osc.start(now)
    osc.stop(now + 0.24)
  }

  private playYip(ctx: AudioContext, now: number) {
    ;[0, 0.1, 0.2].forEach((offset, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(520 - i * 40, now + offset)
      osc.frequency.exponentialRampToValueAtTime(380, now + offset + 0.06)
      this.connectFiltered(ctx, osc, 0.13, now + offset, 0.08, 2200)
      osc.start(now + offset)
      osc.stop(now + offset + 0.1)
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

export type { AnimalSound } from '../components/animals/animalTypes'

export function playAnimalSound(sound: import('../components/animals/animalTypes').AnimalSound) {
  audioManager.play(sound)
}
