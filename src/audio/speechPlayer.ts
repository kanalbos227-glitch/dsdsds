import { audioEngine } from './audioEngine';

export interface SpeechCueItem {
  id: string;
  speaker: string;
  text: string;
}

export interface AcousticVoiceProfile {
  detuneCents: number;
  lowCutHz: number;
  chestFreqHz: number;
  chestGainDb: number;
  midFreqHz: number;
  midGainDb: number;
  presenceFreqHz: number;
  presenceGainDb: number;
  highShelfFreqHz: number;
  highShelfGainDb: number;
  gravelDrive: number;
  roomMix: number;
  outputGain: number;
}

interface CachedSpeechAudio {
  audioBase64: string;
  mimeType: string;
  playbackRate: number;
  acousticProfile: AcousticVoiceProfile;
  decodedBuffer?: AudioBuffer;
}

const DEFAULT_ACOUSTIC_PROFILE: AcousticVoiceProfile = {
  detuneCents: 0,
  lowCutHz: 85,
  chestFreqHz: 160,
  chestGainDb: 1.5,
  midFreqHz: 1400,
  midGainDb: 1.0,
  presenceFreqHz: 2400,
  presenceGainDb: 1.0,
  highShelfFreqHz: 4800,
  highShelfGainDb: -1.0,
  gravelDrive: 0.05,
  roomMix: 0.14,
  outputGain: 1.05,
};

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function makeGravelCurve(drive: number): Float32Array<ArrayBuffer> {
  const n = 1024;
  const buffer = new ArrayBuffer(n * 4);
  const curve = new Float32Array(buffer);
  const amount = Math.max(0.05, drive) * 8.5;
  for (let i = 0; i < n; i += 1) {
    const x = (i * 2) / n - 1;
    // Smooth warm asymmetric saturation that emphasizes vocal rasp without harsh digital clipping
    const shaped =
      x >= 0
        ? Math.tanh(x * (1 + amount * 0.45))
        : Math.tanh(x * (1 + amount * 0.3));
    curve[i] = shaped / Math.tanh(1 + amount * 0.4);
  }
  return curve;
}

class StorySpeechPlayer {
  private speechCtx: AudioContext | null = null;
  private roomConvolver: ConvolverNode | null = null;
  private activeSource: AudioBufferSourceNode | null = null;
  private activeCleanup: (() => void) | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private cache = new Map<string, CachedSpeechAudio>();
  private inflight = new Map<string, Promise<CachedSpeechAudio>>();
  private activeId: string | null = null;
  private loadingId: string | null = null;
  private sequenceToken = 0;
  private geminiCooldownUntil = 0;
  private browserSpeaking = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Pre-load browser voice list so natural/online Turkish voices are immediately selectable
      try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices();
        };
      } catch {
        // ignore if unsupported
      }
    }
  }

  private resolveRole(speaker: string): 'arthur' | 'dutch' | 'hosea' | 'micah' | 'outsider' {
    const s = speaker.toLowerCase();
    if (s.includes('dutch')) return 'dutch';
    if (s.includes('hosea')) return 'hosea';
    if (s.includes('micah')) return 'micah';
    if (!s || s.includes('anlat') || s.includes('arthur')) return 'arthur';
    return 'outsider';
  }

  private getBrowserVoiceProfile(speaker: string): { pitch: number; rate: number } {
    // Keep pitch very close to 1.0 so Turkish neural/browser voices stay clear and natural
    const role = this.resolveRole(speaker);
    switch (role) {
      case 'arthur':
        return { pitch: 0.98, rate: 0.99 };
      case 'dutch':
        return { pitch: 0.96, rate: 1.01 };
      case 'hosea':
        return { pitch: 0.94, rate: 0.96 };
      case 'micah':
        return { pitch: 1.03, rate: 1.04 };
      default:
        return { pitch: 1.0, rate: 1.0 };
    }
  }

  private pickTurkishVoice(speaker: string): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const trVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('tr'));
    if (trVoices.length === 0) return null;

    // Rank Natural/Online/Neural/Google voices far above legacy robotic desktop SAPI voices
    const scoreVoice = (v: SpeechSynthesisVoice): number => {
      const name = v.name.toLowerCase();
      let score = 0;
      if (/natural|neural|online/i.test(name)) score += 100;
      if (/google/i.test(name)) score += 70;
      if (/ahmet|tolga|cem|murat|mehmet/i.test(name)) score += 20;
      if (!v.localService) score += 15;
      return score;
    };

    const sorted = [...trVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    const role = this.resolveRole(speaker);

    // Only pick secondary voice if it is also high-quality
    const topScore = scoreVoice(sorted[0]);
    const highQuality = sorted.filter((v) => scoreVoice(v) >= Math.min(topScore, 70));
    const pool = highQuality.length > 0 ? highQuality : sorted;

    if (role === 'dutch' && pool.length > 1) return pool[1];
    if (role === 'hosea' && pool.length > 1) return pool[pool.length - 1];
    return pool[0];
  }

  private splitSentences(text: string): string[] {
    const cleaned = text.replace(/[“”"]/g, '').replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    if (cleaned.length <= 180) return [cleaned];
    const parts = cleaned.match(/[^.!?…]+[.!?…]*\s*/g) ?? [cleaned];
    const chunks: string[] = [];
    let current = '';
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if ((current + ' ' + trimmed).trim().length <= 180) {
        current = (current + ' ' + trimmed).trim();
      } else {
        if (current) chunks.push(current);
        current = trimmed;
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  private ensureSpeechContext(): AudioContext | null {
    try {
      if (this.speechCtx) {
        if (this.speechCtx.state === 'suspended') {
          void this.speechCtx.resume();
        }
        return this.speechCtx;
      }

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      this.speechCtx = ctx;

      // Short warm wooden-camp early reflection impulse for character projection
      const len = Math.floor(ctx.sampleRate * 0.38);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i += 1) {
          const decay = Math.pow(1 - i / len, 3.6);
          const raw = (Math.random() * 2 - 1) * decay * 0.25;
          lp = lp * 0.72 + raw * 0.28;
          data[i] = lp;
        }
      }
      const convolver = ctx.createConvolver();
      convolver.normalize = true;
      convolver.buffer = ir;
      convolver.connect(ctx.destination);
      this.roomConvolver = convolver;
      return ctx;
    } catch {
      return null;
    }
  }

  private makeKey(speaker: string, text: string): string {
    const role = this.resolveRole(speaker);
    return `${role}::v2::${text.replace(/[“”]/g, '').trim()}`;
  }

  private async fetchAudio(speaker: string, text: string): Promise<CachedSpeechAudio> {
    const key = this.makeKey(speaker, text);
    const existing = this.cache.get(key);
    if (existing) return existing;

    if (Date.now() < this.geminiCooldownUntil) {
      const err = new Error('QUOTA_COOLDOWN');
      err.name = 'GeminiTtsFallbackError';
      throw err;
    }

    const pending = this.inflight.get(key);
    if (pending) return pending;

    const promise = (async () => {
      const res = await fetch('/api/story/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ speaker, text }),
      });

      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
        playbackRate?: number;
        acousticProfile?: AcousticVoiceProfile;
        retryAfterMs?: number;
        error?: string;
      };

      if (!res.ok || !data.audioBase64) {
        if (res.status === 429 || res.status === 503) {
          const cooldownMs =
            typeof data.retryAfterMs === 'number' && data.retryAfterMs > 0
              ? Math.min(data.retryAfterMs, 120_000)
              : 60_000;
          this.geminiCooldownUntil = Date.now() + cooldownMs;
          const err = new Error(data.error || 'Ses kotası doldu.');
          err.name = 'GeminiTtsFallbackError';
          throw err;
        }
        throw new Error(data.error || 'Seslendirme oluşturulamadı.');
      }

      this.geminiCooldownUntil = 0;

      const entry: CachedSpeechAudio = {
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || 'audio/wav',
        playbackRate: typeof data.playbackRate === 'number' ? data.playbackRate : 1,
        acousticProfile: data.acousticProfile ?? DEFAULT_ACOUSTIC_PROFILE,
      };
      if (this.cache.size >= 160) {
        const firstKey = this.cache.keys().next().value;
        if (firstKey) this.cache.delete(firstKey);
      }
      this.cache.set(key, entry);
      return entry;
    })().finally(() => {
      this.inflight.delete(key);
    });

    this.inflight.set(key, promise);
    return promise;
  }

  private stopCurrentElement() {
    if (this.activeSource) {
      try {
        this.activeSource.onended = null;
        this.activeSource.stop();
      } catch {
        // ignore if already stopped
      }
      this.activeSource = null;
    }
    if (this.activeCleanup) {
      this.activeCleanup();
      this.activeCleanup = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.onended = null;
      this.audioEl.onerror = null;
      this.audioEl = null;
    }
    if (this.browserSpeaking && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore cancel errors
      }
      this.browserSpeaking = false;
    }
    this.activeId = null;
    this.loadingId = null;
    audioEngine.setSpeechDucking(false);
  }

  stop(onStateChange?: (activeId: string | null, loadingId: string | null) => void) {
    this.sequenceToken += 1;
    this.stopCurrentElement();
    onStateChange?.(null, null);
  }

  private playFallbackHtmlAudio(
    itemId: string,
    audioData: CachedSpeechAudio,
    onStateChange: (activeId: string | null, loadingId: string | null) => void,
    onComplete?: () => void,
    onError?: (message: string) => void
  ) {
    const el = new Audio(`data:${audioData.mimeType};base64,${audioData.audioBase64}`);
    el.playbackRate = audioData.playbackRate;
    el.preservesPitch = true;
    this.audioEl = el;
    this.loadingId = null;
    this.activeId = itemId;
    audioEngine.setSpeechDucking(true);
    onStateChange(itemId, null);

    el.onended = () => {
      if (this.audioEl === el) {
        this.audioEl = null;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onComplete?.();
      }
    };

    el.onerror = () => {
      if (this.audioEl === el) {
        this.audioEl = null;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onError?.('Ses dosyası oynatılamadı.');
      }
    };

    el.play().catch(() => {
      if (this.audioEl === el) {
        this.audioEl = null;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onError?.('Tarayıcı ses oynatmayı engelledi.');
      }
    });
  }

  private async playWithCharacterDsp(
    itemId: string,
    token: number,
    audioData: CachedSpeechAudio,
    onStateChange: (activeId: string | null, loadingId: string | null) => void,
    onComplete?: () => void,
    onError?: (message: string) => void
  ) {
    const ctx = this.ensureSpeechContext();
    if (!ctx) {
      this.playFallbackHtmlAudio(itemId, audioData, onStateChange, onComplete, onError);
      return;
    }

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (!audioData.decodedBuffer) {
        const rawBuf = base64ToArrayBuffer(audioData.audioBase64);
        audioData.decodedBuffer = await ctx.decodeAudioData(rawBuf);
      }
    } catch {
      if (token === this.sequenceToken) {
        this.playFallbackHtmlAudio(itemId, audioData, onStateChange, onComplete, onError);
      }
      return;
    }

    if (token !== this.sequenceToken || !audioData.decodedBuffer) return;

    const p = audioData.acousticProfile;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = audioData.decodedBuffer;
    src.playbackRate.setValueAtTime(1.0, now);

    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(1.0, now);

    // Direct clean routing for pure original AI voice quality
    src.connect(outGain);
    outGain.connect(ctx.destination);

    const nodesToDisconnect: AudioNode[] = [src, outGain];

    const cleanupChain = () => {
      nodesToDisconnect.forEach((node) => {
        try {
          node.disconnect();
        } catch {
          // ignore already disconnected
        }
      });
    };

    this.activeSource = src;
    this.activeCleanup = cleanupChain;
    this.loadingId = null;
    this.activeId = itemId;
    audioEngine.setSpeechDucking(true);
    onStateChange(itemId, null);

    src.onended = () => {
      if (this.activeSource === src) {
        this.activeSource = null;
        this.activeCleanup = null;
        cleanupChain();
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onComplete?.();
      }
    };

    src.start(now);
  }

  private playBrowserFallback(
    item: SpeechCueItem,
    token: number,
    onStateChange: (activeId: string | null, loadingId: string | null) => void,
    onComplete?: () => void,
    onError?: (message: string) => void
  ): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }

    const chunks = this.splitSentences(item.text);
    if (chunks.length === 0) return false;

    const { pitch, rate } = this.getBrowserVoiceProfile(item.speaker);
    const voice = this.pickTurkishVoice(item.speaker);

    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }

    this.browserSpeaking = true;
    this.loadingId = null;
    this.activeId = item.id;
    audioEngine.setSpeechDucking(true);
    onStateChange(item.id, null);

    let chunkIdx = 0;

    const speakNext = () => {
      if (token !== this.sequenceToken) return;
      if (chunkIdx >= chunks.length) {
        this.browserSpeaking = false;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onComplete?.();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[chunkIdx]);
      utterance.lang = 'tr-TR';
      utterance.pitch = pitch;
      utterance.rate = rate;
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (token !== this.sequenceToken) return;
        chunkIdx += 1;
        speakNext();
      };

      utterance.onerror = (evt) => {
        if (token !== this.sequenceToken) return;
        if (evt.error === 'canceled' || evt.error === 'interrupted') return;
        this.browserSpeaking = false;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onError?.('Tarayıcı seslendirmesi oynatılamadı.');
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        this.browserSpeaking = false;
        this.activeId = null;
        audioEngine.setSpeechDucking(false);
        onStateChange(null, null);
        onError?.('Tarayıcı seslendirmesi başlatılamadı.');
      }
    };

    speakNext();
    return true;
  }

  private isQuotaFallbackError(err: unknown): boolean {
    return (
      err instanceof Error &&
      (err.name === 'GeminiTtsFallbackError' ||
        /kota|quota|429|RESOURCE_EXHAUSTED|rate limit|COOLDOWN/i.test(err.message))
    );
  }

  async toggleSingle(
    item: SpeechCueItem,
    onStateChange: (activeId: string | null, loadingId: string | null) => void,
    onError: (message: string) => void
  ) {
    const wasPlayingThis = this.activeId === item.id || this.loadingId === item.id;
    this.stop(onStateChange);
    if (wasPlayingThis) return;

    this.ensureSpeechContext();
    const token = ++this.sequenceToken;
    this.loadingId = item.id;
    onStateChange(null, item.id);

    try {
      const audioData = await this.fetchAudio(item.speaker, item.text);
      if (token !== this.sequenceToken) return;
      await this.playWithCharacterDsp(item.id, token, audioData, onStateChange, undefined, onError);
    } catch (err) {
      if (token !== this.sequenceToken) return;
      if (this.isQuotaFallbackError(err)) {
        const started = this.playBrowserFallback(item, token, onStateChange, undefined, onError);
        if (started) {
          onError('Ücretsiz AI ses kotası geçici olarak dolu — tarayıcı Türkçe sesiyle devam ediliyor.');
          return;
        }
      }
      this.loadingId = null;
      onStateChange(null, null);
      onError(err instanceof Error ? err.message : 'Seslendirme başarısız oldu.');
    }
  }

  async toggleSequence(
    items: SpeechCueItem[],
    onStateChange: (activeId: string | null, loadingId: string | null) => void,
    onSequenceChange: (isPlayingSequence: boolean) => void,
    onError: (message: string) => void,
    currentlyPlayingSequence: boolean
  ) {
    if (currentlyPlayingSequence) {
      this.stop(onStateChange);
      onSequenceChange(false);
      return;
    }

    if (items.length === 0) return;

    this.stop(onStateChange);
    this.ensureSpeechContext();
    const token = ++this.sequenceToken;
    onSequenceChange(true);
    let notifiedFallback = false;

    const playIndex = async (idx: number) => {
      if (token !== this.sequenceToken || idx >= items.length) {
        if (token === this.sequenceToken) {
          this.stopCurrentElement();
          onStateChange(null, null);
          onSequenceChange(false);
        }
        return;
      }

      const item = items[idx];
      this.loadingId = item.id;
      onStateChange(null, item.id);

      try {
        const audioData = await this.fetchAudio(item.speaker, item.text);
        if (token !== this.sequenceToken) return;

        await this.playWithCharacterDsp(
          item.id,
          token,
          audioData,
          onStateChange,
          () => {
            if (token === this.sequenceToken) {
              void playIndex(idx + 1);
            }
          },
          (msg) => {
            if (token === this.sequenceToken) {
              onSequenceChange(false);
              onError(msg);
            }
          }
        );
      } catch (err) {
        if (token !== this.sequenceToken) return;
        if (this.isQuotaFallbackError(err)) {
          const started = this.playBrowserFallback(
            item,
            token,
            onStateChange,
            () => {
              if (token === this.sequenceToken) {
                void playIndex(idx + 1);
              }
            },
            (msg) => {
              if (token === this.sequenceToken) {
                onSequenceChange(false);
                onError(msg);
              }
            }
          );
          if (started) {
            if (!notifiedFallback) {
              notifiedFallback = true;
              onError('Ücretsiz AI ses kotası geçici olarak dolu — tarayıcı Türkçe sesiyle devam ediliyor.');
            }
            return;
          }
        }
        this.loadingId = null;
        onStateChange(null, null);
        onSequenceChange(false);
        onError(err instanceof Error ? err.message : 'Seslendirme başarısız oldu.');
      }
    };

    void playIndex(0);
  }
}

export const storySpeechPlayer = new StorySpeechPlayer();
