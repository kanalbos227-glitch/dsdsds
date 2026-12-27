import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_CANDIDATES = [
  'gemini-3.5-flash-lite',
  'gemini-4-hydrogen',
  'gemini-helium',
] as const;

const modelCooldownUntil = new Map<string, number>();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const TTS_MODEL_CANDIDATES = [
  'gemini-3.8-flash-tts',
  'gemini-3.8-flash-lite-tts',
] as const;

type VoiceRoleKey =
  | 'arthur_narrator'
  | 'dutch'
  | 'hosea'
  | 'micah'
  | 'caleb'
  | 'clara'
  | 'silas'
  | 'outsider';

interface AcousticVoiceProfile {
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

interface CharacterVoiceProfile {
  voice: 'Puck' | 'Charon' | 'Fenrir' | 'Kore';
  style: string;
  playbackRate: number;
  acousticProfile: AcousticVoiceProfile;
}

const CHARACTER_VOICE_PROFILES: Record<VoiceRoleKey, CharacterVoiceProfile> = {
  arthur_narrator: {
    voice: 'Puck',
    style:
      '19 yaşında genç ama olgun, kararlı, içten ve tok göğüs rezonanslı erkek kovboy sesi (genç Arthur Morgan); Türkçe Vahşi Batı günlüğü ve diyalogları gibi samimi, ölçülü, hafif yorgun ama güven veren doğal tonlama.',
    playbackRate: 0.98,
    acousticProfile: {
      detuneCents: -65,
      lowCutHz: 55,
      chestFreqHz: 125,
      chestGainDb: 4.2,
      midFreqHz: 1450,
      midGainDb: 1.4,
      presenceFreqHz: 2400,
      presenceGainDb: 0.6,
      highShelfFreqHz: 4800,
      highShelfGainDb: -2.0,
      gravelDrive: 0.06,
      roomMix: 0.14,
      outputGain: 1.08,
    },
  },
  dutch: {
    voice: 'Charon',
    style:
      '27 yaşında gür, karizmatik, teatral ve kendinden emin erkek çete lideri sesi (Dutch van der Linde); kamp ateşinin başında nutuk atar gibi etkileyici, sıcak, vurgulu ve güçlü Türkçe hitabet.',
    playbackRate: 1.0,
    acousticProfile: {
      detuneCents: -30,
      lowCutHz: 50,
      chestFreqHz: 155,
      chestGainDb: 3.8,
      midFreqHz: 920,
      midGainDb: 1.8,
      presenceFreqHz: 2350,
      presenceGainDb: 2.8,
      highShelfFreqHz: 5200,
      highShelfGainDb: -0.5,
      gravelDrive: 0.03,
      roomMix: 0.22,
      outputGain: 1.12,
    },
  },
  hosea: {
    voice: 'Charon',
    style:
      '40-50 yaşlarında yaş almış, bilge, sabırlı ve hafif pürüzlü deneyimli erkek akıl hocası sesi (Hosea Matthews); yumuşak ama derin düşünceli, ölçülü, acele etmeyen bilge Türkçe tonlama.',
    playbackRate: 0.95,
    acousticProfile: {
      detuneCents: -110,
      lowCutHz: 75,
      chestFreqHz: 210,
      chestGainDb: 2.5,
      midFreqHz: 1150,
      midGainDb: 2.0,
      presenceFreqHz: 2100,
      presenceGainDb: -1.6,
      highShelfFreqHz: 3200,
      highShelfGainDb: -5.2,
      gravelDrive: 0.12,
      roomMix: 0.1,
      outputGain: 1.1,
    },
  },
  micah: {
    voice: 'Fenrir',
    style:
      '22 yaşında hızlı, alaycı, hafif hırıltılı, kuru ve keskin erkek Vahşi Batı tetikçisi sesi (Micah Bell); cümlelerde küstah bir alaycılık, sabırsız ritim, boğazdan gelen keskin ve ısırgan Türkçe vurgular.',
    playbackRate: 1.04,
    acousticProfile: {
      detuneCents: 70,
      lowCutHz: 145,
      chestFreqHz: 260,
      chestGainDb: -2.8,
      midFreqHz: 1650,
      midGainDb: 3.6,
      presenceFreqHz: 2900,
      presenceGainDb: 4.2,
      highShelfFreqHz: 5800,
      highShelfGainDb: 1.5,
      gravelDrive: 0.26,
      roomMix: 0.08,
      outputGain: 1.04,
    },
  },
  caleb: {
    voice: 'Charon',
    style:
      '26 yaşında soğuk, duygusuz, keskin hesapçı eski demiryolu muhafızı erkek sesi (Caleb Vance); düz, sakin ama sert, çıkar odaklı ve mesafeli Türkçe konuşma.',
    playbackRate: 0.98,
    acousticProfile: {
      detuneCents: -45,
      lowCutHz: 68,
      chestFreqHz: 145,
      chestGainDb: 2.6,
      midFreqHz: 1320,
      midGainDb: 1.8,
      presenceFreqHz: 2500,
      presenceGainDb: 1.2,
      highShelfFreqHz: 4600,
      highShelfGainDb: -1.4,
      gravelDrive: 0.08,
      roomMix: 0.12,
      outputGain: 1.07,
    },
  },
  clara: {
    voice: 'Kore',
    style:
      '24 yaşında keskin dilli, alaycı, kendinden emin, tehlikeli ve soğukkanlı kadın kumarbaz sesi (Clara Boone); net, vurgulu ve buz gibi kararlı Türkçe tonlama.',
    playbackRate: 1.01,
    acousticProfile: {
      detuneCents: 0,
      lowCutHz: 110,
      chestFreqHz: 220,
      chestGainDb: 1.8,
      midFreqHz: 1600,
      midGainDb: 2.2,
      presenceFreqHz: 3200,
      presenceGainDb: 2.4,
      highShelfFreqHz: 6200,
      highShelfGainDb: 0.6,
      gravelDrive: 0.04,
      roomMix: 0.14,
      outputGain: 1.06,
    },
  },
  silas: {
    voice: 'Fenrir',
    style:
      '32 yaşında kaba, sert, alçak sesli, tehditkâr eski ödül avcısı erkek sesi (Silas Graves); tok göğüsten gelen, yavaş, soğuk ve hırıltılı Türkçe konuşma.',
    playbackRate: 0.94,
    acousticProfile: {
      detuneCents: -95,
      lowCutHz: 52,
      chestFreqHz: 120,
      chestGainDb: 4.5,
      midFreqHz: 1180,
      midGainDb: 2.1,
      presenceFreqHz: 2250,
      presenceGainDb: 1.6,
      highShelfFreqHz: 3900,
      highShelfGainDb: -2.4,
      gravelDrive: 0.22,
      roomMix: 0.12,
      outputGain: 1.1,
    },
  },
  outsider: {
    voice: 'Fenrir',
    style:
      'Vahşi Batı kasabasında görevli sert, otoriter ve gergin bir erkek şerif veya haydut sesi; tok, mesafeli ve net Türkçe konuşma.',
    playbackRate: 0.99,
    acousticProfile: {
      detuneCents: -15,
      lowCutHz: 95,
      chestFreqHz: 175,
      chestGainDb: 1.5,
      midFreqHz: 1400,
      midGainDb: 1.5,
      presenceFreqHz: 2400,
      presenceGainDb: 1.5,
      highShelfFreqHz: 4600,
      highShelfGainDb: -1.0,
      gravelDrive: 0.05,
      roomMix: 0.18,
      outputGain: 1.06,
    },
  },
};

function resolveVoiceRole(speakerRaw: string): VoiceRoleKey {
  const s = speakerRaw.toLowerCase();
  if (s.includes('dutch')) return 'dutch';
  if (s.includes('hosea')) return 'hosea';
  if (s.includes('micah')) return 'micah';
  if (s.includes('caleb') || s.includes('vance')) return 'caleb';
  if (s.includes('clara') || s.includes('boone')) return 'clara';
  if (s.includes('silas') || s.includes('graves') || s.includes('demir')) return 'silas';
  if (!s || s.includes('anlat') || s.includes('arthur')) {
    return 'arthur_narrator';
  }
  return 'outsider';
}

const ttsCache = new Map<
  string,
  {
    audioBase64: string;
    mimeType: string;
    playbackRate: number;
    roleKey: VoiceRoleKey;
    acousticProfile: AcousticVoiceProfile;
  }
>();

const WORLD_SYSTEM_PROMPT = `1882 yılı (RDR2'den 17 yıl önce), Blackwater yakınındaki tepede geçen karanlık, sert ve gerçekçi bir Türkçe Vahşi Batı hikayesi yazıyorsun.
Anlatıcı: genç Arthur Morgan (19). Çete TAM 4 kişi (John Marston KESİNLİKLE YOK):
- Arthur (19): gözlemci, sertleşmeye başlayan, kendi içgüdüsü olan anlatıcı. Köprü patlaması ve şerif pususundan sonra ellerinde barut ve kan kokusu taşır; eskisi kadar saf değildir.
- Dutch (27): karizmatik ama giderek karanlıklaşan, hırsı ve kontrol arzusu büyüyen lider. Altın ve özgürlük nutuklarının altında gergin, soğuk bir inat oluşmaktadır.
- Hosea (38): soğukkanlı, kurnaz, temkinli stratejist. Kampta giderek dışlanmış ve neredeyse herkesin öfkesini üstüne çekmiş durumdadır; Arthur (0) ve Micah (0) ondan açıkça nefret eder, Dutch (72 civarı) ise eski hatıraya tutunmaya çalışsa da uyarılarından sıkılmış ve buz gibi mesafeli bir çizgiye kaymıştır.
- Micah (22): atılgan, acımasız, ateş gücü yüksek tetikçi. Arthur (19) ile aralarında SADECE 3 yaş vardır; Micah ASLA Arthur'a büyüklük taslamasın, tepeden konuşmasın, emir vermesin veya "çocuk", "evlat", "çaylak", "ufaklık" gibi yaş küçümseyen hitaplar kullanmasın; iki denk, karanlık silah arkadaşı gibi konuşsunlar.
- Ton ve Gerçekçilik Kuralları:
- Hikaye giderek KARANLIKLAŞSIN: çamur, uykusuzluk, paranoya, ağır sessizlikler, ahlaki çürüme ve çete içi çözülmeyi canlı hissettir.
- HER BÖLÜMDE SİLAHLI ÇATIŞMA / PUSU / DİNAMİT YAZMA! Sürekli mermi sıkılan ve adam öldürülen sahneler hikayeyi ucuzlatır ve boğar. Hikayenin bel kemiği **KAMPTAKİ GÜNDELİK OLAYLAR VE İNSAN İLİŞKİLERİ** olsun: ateş başında acı kahve ve fasulye kaynatma, yağmurda çadır ve vagon tamiri, atların tımarı ve nallanması, erzak/cephe paylaşımı, gece nöbeti yorgunluğu, yara pansumanı, poker/viski masası, defter karalama, kasabada erzak alma veya meyhane dedikodusu.
- Gerilim patladığında illa tabanca çekilmesin: **bağırıp çağırma (özellikle Hosea’nın sinirden köpürüp haykırması), tencere/kupa devirme, yakaya yapışma, omuz atma, çamura devirme ve kanlı YUMRUKLU KAVGALAR** yaşansın. Silahlı çatışma ancak çok nadir, gerçekten büyük bir soygun veya kaçınılmaz pusu olduğunda yazılsın.
- Diyalogları UZUN, KATMANLI ve GERÇEKÇİ yaz: tek cümlelik özet replikler değil; nefes alan, söz kesen, sessizliğe gömülen, alt metni ağır, el-kol hareketleriyle (tütün sarma, çizme fırçalama, at dizgini dikme, ateşe tükürme, masaya yumruk vurma) desteklenen sahici insan konuşmaları yaz.
- Çete dışındaki karakterler varsa (kasaba esnafı, ahırcı, barmen, şerif/kanun adamları vb.) onları da kendi ağzından doğrudan ve inandırıcı biçimde konuştur.
- İlişki puanları 0-150 ölçeğindedir (100 üstü zor kazanılır). İlişki yüksekse (80-150) o kişi Arthur'a tam denk bir ortak gibi derin saygı, omuz omuza uyum ve sorgusuz destekle konuşsun; 0-15 arası (özellikle Hosea ↔ Arthur/Micah) açık nefret, sert laf sokma, bağırışma ve yumruk/boğazlaşma eşiğinde soğuk düşmanlık göster; 60-79 arası (örneğin Dutch ↔ Hosea 72) eski hatırla ayakta duran ama çatlayan, yorgun ve gergin bir bağ olarak yansısın.
- Döneme uygun doğal, akıcı Türkçe kullan; modern ifade veya yapay zeka dili kullanma.
- moraleDelta, stealthDelta, readinessDelta değerleri -10 ile +15 arası tam sayı olsun.`;

function clampDelta(value: unknown, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(-10, Math.min(15, Math.round(num)));
}

function safeStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function parseJsonResponse(raw: string | undefined): Record<string, unknown> {
  const text = (raw ?? '').trim();
  if (!text) {
    throw new Error('Model boş yanıt döndürdü.');
  }
  const cleaned = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
  return JSON.parse(cleaned) as Record<string, unknown>;
}

function extractErrorText(err: unknown): string {
  if (!err) return '';
  if (err instanceof Error) {
    const causeText =
      err.cause instanceof Error
        ? err.cause.message
        : err.cause
          ? String(err.cause)
          : '';
    return `${err.name} ${err.message} ${causeText}`;
  }
  return String(err);
}

function isRateLimitError(err: unknown): boolean {
  const status = (err as { status?: number; statusCode?: number } | null)?.status
    ?? (err as { status?: number; statusCode?: number } | null)?.statusCode;
  if (status === 429) return true;
  return /RESOURCE_EXHAUSTED|too_many_requests|rate limit|quota|\b429\b/i.test(
    extractErrorText(err),
  );
}

function isAuthError(err: unknown): boolean {
  const status = (err as { status?: number; statusCode?: number } | null)?.status
    ?? (err as { status?: number; statusCode?: number } | null)?.statusCode;
  if (status === 401 || status === 403) return true;
  return /API_KEY_INVALID|PERMISSION_DENIED|\b403\b|\b401\b/i.test(extractErrorText(err));
}

function isModelUnavailableError(err: unknown): boolean {
  const status = (err as { status?: number; statusCode?: number } | null)?.status
    ?? (err as { status?: number; statusCode?: number } | null)?.statusCode;
  if (status === 404 || status === 503 || status === 504 || status === 500) return true;
  return /NOT_FOUND|overloaded|UNAVAILABLE|DEADLINE_EXCEEDED|\b404\b|\b503\b/i.test(
    extractErrorText(err),
  );
}

function getCooldownDurationMs(err: unknown): number {
  const text = extractErrorText(err);
  const retryMatch = text.match(
    /retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i,
  );
  if (retryMatch && (retryMatch[1] || retryMatch[2] || retryMatch[3])) {
    const hours = Number(retryMatch[1] ?? 0);
    const mins = Number(retryMatch[2] ?? 0);
    const secs = Number(retryMatch[3] ?? 0);
    const totalMs = (hours * 3600 + mins * 60 + secs) * 1000;
    if (totalMs > 0) {
      return Math.min(totalMs, 24 * 60 * 60 * 1000);
    }
  }
  if (/per day|daily/i.test(text)) {
    return 60 * 60 * 1000;
  }
  return 2 * 60 * 1000;
}

const inflightRequests = new Map<string, Promise<unknown>>();
const respondCache = new Map<string, { payload: Record<string, unknown>; expiresAt: number }>();

async function withInflightDedup<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inflightRequests.get(key) as Promise<T> | undefined;
  if (existing) {
    return existing;
  }
  const promise = fn().finally(() => {
    inflightRequests.delete(key);
  });
  inflightRequests.set(key, promise);
  return promise;
}

interface StoryInteractionParams {
  system_instruction: string;
  input: string;
  store: false;
  response_format: {
    type: 'text';
    mime_type: 'application/json';
    schema: Record<string, unknown>;
  };
}

async function createStoryInteraction(params: StoryInteractionParams) {
  const now = Date.now();
  const activeModels = MODEL_CANDIDATES.filter(
    (model) => (modelCooldownUntil.get(model) ?? 0) <= now,
  );
  if (activeModels.length === 0) {
    const earliestExpiry = Math.min(
      ...MODEL_CANDIDATES.map((model) => modelCooldownUntil.get(model) ?? now),
    );
    const waitMinutes = Math.max(1, Math.ceil((earliestExpiry - now) / 60000));
    throw new Error(
      `RESOURCE_EXHAUSTED (429): All models are on cooldown. Retry in ${waitMinutes}m.`,
    );
  }

  let lastError: unknown;
  for (const model of activeModels) {
    try {
      const thinkingLevel = model === 'gemini-3.5-flash-lite' ? 'minimal' : 'low';
      const result = await ai.interactions.create({
        model,
        system_instruction: params.system_instruction,
        input: params.input,
        store: params.store,
        generation_config: {
          thinking_level: thinkingLevel,
        },
        response_format: params.response_format,
      });
      if (modelCooldownUntil.has(model)) {
        modelCooldownUntil.delete(model);
      }
      return result;
    } catch (err) {
      lastError = err;
      if (isAuthError(err)) {
        throw err;
      }
      if (isRateLimitError(err)) {
        const cooldownMs = getCooldownDurationMs(err);
        modelCooldownUntil.set(model, Date.now() + cooldownMs);
        console.warn(
          `[gemini] ${model} quota/rate limit reached (429); skipping for ~${Math.ceil(cooldownMs / 60000)}m.`,
        );
        continue;
      }
      if (isModelUnavailableError(err)) {
        console.warn(`[gemini] ${model} temporarily unavailable; trying next candidate.`);
        continue;
      }
      throw err;
    }
  }

  throw lastError ?? new Error('Tüm ücretsiz modellerde istek limiti doldu.');
}

function getApiErrorMessage(err: unknown): { status: number; message: string } {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message:
        'API anahtarı bulunamadı. Lütfen Ayarlar > Secrets panelinden GEMINI_API_KEY değerini kontrol et.',
    };
  }
  if (isAuthError(err)) {
    return {
      status: 403,
      message:
        'API anahtarı doğrulanamadı. Lütfen Ayarlar > Secrets panelindeki anahtarı kontrol et.',
    };
  }
  if (isRateLimitError(err)) {
    return {
      status: 429,
      message:
        'Ücretsiz planın istek kotası doldu. Bir süre bekleyip tekrar dene veya daha yüksek limit için Settings > Secrets panelinden faturalandırması açık bir API anahtarı seç.',
    };
  }
  return {
    status: 500,
    message: 'Hikaye yanıtı şu anda oluşturulamadı. Lütfen tekrar dene.',
  };
}

type StoryPacing = 'brief' | 'balanced' | 'tense' | 'action';
type RequestedPacing = 'auto' | StoryPacing;

const PACING_LABELS: Record<StoryPacing, string> = {
  brief: 'Kısa Geçiş',
  balanced: 'Dengeli',
  tense: 'Gerilimli',
  action: 'Uzun Aksiyon',
};

const PACING_LIMITS: Record<
  StoryPacing,
  { maxNarrations: number; maxDialogues: number; maxParagraphChars: number; maxOutcomeChars: number }
> = {
  brief: { maxNarrations: 3, maxDialogues: 5, maxParagraphChars: 1200, maxOutcomeChars: 1400 },
  balanced: { maxNarrations: 6, maxDialogues: 10, maxParagraphChars: 1500, maxOutcomeChars: 1800 },
  tense: { maxNarrations: 9, maxDialogues: 14, maxParagraphChars: 1700, maxOutcomeChars: 2400 },
  action: { maxNarrations: 16, maxDialogues: 28, maxParagraphChars: 1800, maxOutcomeChars: 3400 },
};

function isValidPacing(value: unknown): value is StoryPacing {
  return value === 'brief' || value === 'balanced' || value === 'tense' || value === 'action';
}

function parseRequestedPacing(value: unknown): RequestedPacing {
  return isValidPacing(value) ? value : 'auto';
}

function getPacingInstruction(requested: RequestedPacing): string {
  if (requested === 'brief') {
    return [
      'Tempo zorunluluğu: "brief" (Kısa Kamp/Yol Geçişi — günlük hayat ve ağır atmosferli).',
      '- Çatışma çıkarmadan kamptaki küçük bir olayı (nöbet değişimi, at bakımı, erzak kontrolü, gece sohbeti) ve alttan akan gerginliği işle.',
      '- storyBeats dizisinde 2-3 anlatım paragrafı ("type": "narration") ve 3-5 dolgun, gerçekçi diyalog ("type": "dialogue") kullan.',
      '- Her seçimin outcomeProse alanı 1-2 dolgun paragraf olsun.',
    ].join('\n');
  }
  if (requested === 'balanced') {
    return [
      'Tempo zorunluluğu: "balanced" (Dengeli — KAMPTAKİ GÜNDELİK OLAYLAR VE UZUN DİYALOGLU SAHNE).',
      '- Silahlı çatışma YAZMA! Sahneyi kamp hayatının içine yerleştir: ateş başında yemek/kahve pişirme, yağmurda çadır/vagon tamiri, erzak/para paylaşımı, yaralı bakımı, sarhoş tartışması veya kasabada sivil keşif/pazarlık.',
      '- Kamp içindeki küçük günlük sürtüşmeleri (nöbet, yemek, ganimet, defter) ilmek ilmek işle; Hosea’nın öfkelenip bağırması, itiş kakış veya masaya yumruk vurma gibi insani patlamalara yer aç.',
      '- storyBeats dizisinde 4-6 zengin anlatım paragrafı ("type": "narration") ve 7-10 uzun, gerçekçi, karşılıklı atışmalı diyalog ("type": "dialogue") kullan.',
      '- Diyaloglar tek cümlelik olmasın; her karakter 2-4 cümleyle karakterine uygun, nefes alan gerçek bir konuşma yapsın (söz kesme, duraksama, alt metin).',
      '- Her seçimin outcomeProse alanı 2 doyurucu paragraf olsun.',
    ].join('\n');
  }
  if (requested === 'tense') {
    return [
      'Tempo zorunluluğu: "tense" (Gerilimli — KAMP İÇİ PATLAMA, YÜZLEŞME VE YUMRUKLU KAVGA RİSKİ).',
      '- Her gerilim silahlı çatışma demek değildir! Kamp içindeki ağır şüpheyi, karşılıklı suçlamaları, Hosea’nın sesini yükseltip bağırmasını, devrilen eşyaları, yakaya yapışmayı, yumruklu kavgayı veya kasabada silahsız soğuk yüzleşmeyi adım adım tırmandır.',
      '- storyBeats dizisinde 6 ila 9 detaylı anlatım paragrafı ("type": "narration") ile 10 ila 14 dolgun, sert, karşılıklı gergin diyalogu ("type": "dialogue") dönüşümlü diz.',
      '- Karakterlerin bağırışlarını, nefes nefese tartışmalarını ve fiziksel detaylarını eksiksiz yaz.',
      '- Her seçimin outcomeProse alanı 2-3 gergin, gerçekçi paragraf olsun.',
    ].join('\n');
  }
  if (requested === 'action') {
    return [
      'Tempo zorunluluğu: "action" (Uzun Aksiyon — ÇOK UZUN, SERT KAMP/MEYHANE YUMRUK KAVGASI VEYA BÜYÜK BASKIN).',
      '- Eğer önceki bölümde zaten silahlı çatışma olduysa veya kamp içi bir kriz varsa, bunu SİLAHSIZ, YUMRUKLU BİR KAMP/MEYHANE KAVGASI (yumruklar, çamurda boğuşma, devrilen tencereler/masalar, Hosea’nın çığlıkları, Dutch’ın araya girip ayırması, kanayan dudaklar) olarak kurgula! Sadece hikaye açıkça bir soygun/pusu başlattıysa silahlı çatışma yaz.',
      '- storyBeats dizisinde KESİNLİKLE 10 ila 16 zengin, detaylı anlatım paragrafı ("type": "narration") ve araya serpiştirilmiş 14 ila 24 canlı, uzun, sert diyalog/bağırış ("type": "dialogue") yer alsın.',
      '- Anlatıyı asla kısa kesme veya özetleme! Sahneyi perdeler halinde ilerlet: (1) kamp/mekan rutini ve kıvılcım anı, (2) bağırışmalar ve suçlamalar, (3) ilk yumruk / fiziksel boğuşma veya baskın anı, (4) çete üyelerinin birbirine girmesi / müdahale etmesi, (5) soluk soluğa ayrılma ve ağır sessizlik / karar anı.',
      '- Yan karakterler varsa (barmen, seyis, esnaf, kanun adamı vb.) kendi ağzından doğrudan ve gerçekçi konuşsun.',
      '- Her seçimin outcomeProse alanı 3-4 sürükleyici paragraf olsun.',
    ].join('\n');
  }
  return [
    'Tempo seçimi: OTOMATİK. Varsayılan olarak KAMPTAKİ OLAYLARI, GÜNDELİK HAYATI VE ÇETE İÇİ DRAMI öne çıkar; her bölümde silahlı çatışma çıkarma!',
    '- "brief" (Kısa Geçiş): Sakin kamp rutini veya gece nöbeti -> 2-3 anlatım paragrafı, 3-5 dolgun diyalog.',
    '- "balanced" (Dengeli — ÇOĞU BÖLÜM İÇİN EN UYGUN): Kamp işleri, erzak/at bakımı, para sayımı, sohbet, dedikodu veya kasaba ziyareti -> 4-6 anlatım paragrafı, 7-10 uzun gerçekçi diyalog (silahlı çatışma YOK).',
    '- "tense" (Gerilimli): Kamp içi sert yüzleşme, Hosea’nın bağırması, şüphe veya kasabada gergin karşılaşma -> 6-9 anlatım paragrafı, 10-14 gergin diyalog.',
    '- "action" (Uzun Aksiyon — SADECE KAVGA VEYA AÇIKÇA SEÇİLMİŞ BASKIN İSE): Kanlı yumruklu kamp/meyhane kavgası YA DA sadece oyuncunun seçimi doğrudan soygun/pusu başlattıysa silahlı baskın -> 10-16 anlatım paragrafı, 14-24 uzun karşılıklı diyalog/bağırış.',
  ].join('\n');
}

function formatStoryDate(chapterNumber: number): string {
  const chapter = Math.max(1, Math.round(chapterNumber));
  if (chapter >= 44) {
    const eraDayOffset = Math.floor((chapter - 44) / 3.5);
    const augDay = 19 + eraDayOffset;
    const dayNumber = eraDayOffset + 1;
    if (augDay <= 31) {
      return `${augDay} Ağustos 1885 · Yeni Dönem ${dayNumber}. Gün`;
    }
    const sepDay = augDay - 31;
    if (sepDay <= 30) {
      return `${sepDay} Eylül 1885 · Yeni Dönem ${dayNumber}. Gün`;
    }
    const octDay = sepDay - 30;
    return `${octDay} Ekim 1885 · Yeni Dönem ${dayNumber}. Gün`;
  }
  // Hikaye 14 Ekim 1882'de başlar; her bölüm 1 gün atlamaz, sahneler ortalama 3-4 sahne/gün olarak ilerler
  const dayOffset = Math.floor((chapter - 1) / 3.5);
  const startDay = 14;
  const currentDay = dayOffset + 1;
  const octDay = startDay + dayOffset;

  if (octDay <= 31) {
    return `${octDay} Ekim 1882 · ${currentDay}. Gün`;
  }
  const novDay = octDay - 31;
  return `${novDay} Kasım 1882 · ${currentDay}. Gün`;
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/story/respond', async (req: Request, res: Response) => {
  let featuredSpeaker = '';
  let userText = '';
  let hoseaDeceased = false;
  let era1885 = false;
  try {
    const body = req.body as Record<string, unknown>;
    userText = safeStr(body.userText, 600);
    const sceneTitle = safeStr(body.sceneTitle, 160);
    const sceneContext = safeStr(body.sceneContext, 1100);
    featuredSpeaker = safeStr(body.featuredSpeaker, 80);
    const roleSummary = safeStr(body.roleSummary, 450);
    const recentHistory = safeStr(body.recentHistory, 700);
    const relationsSummary = safeStr(body.relationsSummary, 1100);
    hoseaDeceased = Boolean(body.hoseaDeceased);
    era1885 = Boolean(body.era1885);
    if (era1885) hoseaDeceased = true;
    const scenePacing: StoryPacing = isValidPacing(body.scenePacing)
      ? body.scenePacing
      : 'balanced';

    if (!userText || !sceneTitle) {
      res.status(400).json({ error: 'Lütfen bir cevap veya hamle yaz.' });
      return;
    }

    const cacheKey = `${sceneTitle}::${userText.toLowerCase()}::${scenePacing}::${hoseaDeceased}::${era1885}::${relationsSummary.slice(0, 60)}`;
    const cached = respondCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    const replyOutcomeGuidance =
      scenePacing === 'action'
        ? '- outcomeProse: Aksiyonu ve karanlık atmosferi sürdürerek 3-4 uzun, gerçekçi paragraf yaz (\\n\\n ile ayır; kan, barut, bağırışlar ve çete içi gerilim canlı olsun).'
        : scenePacing === 'tense'
          ? '- outcomeProse: Gerilimi, ağır sessizliği ve şüpheyi koruyarak 2-3 uzun, gerçekçi paragraf yaz (\\n\\n ile ayır).'
          : '- outcomeProse: Sahnenin devamını, karakterlerin beden dilini ve karanlık alt metni anlatan 2 dolgun paragraf yaz (\\n\\n ile ayır).';

    const arthurLabel = era1885 ? 'Arthur (22)' : 'Arthur (19)';
    const defaultSpeakerLabel = era1885 ? 'Dutch (30)' : 'Dutch (27)';

    const prompt = [
      `Sahne: ${sceneTitle} (${PACING_LABELS[scenePacing]}) · Öne çıkan: ${featuredSpeaker || defaultSpeakerLabel}`,
      `Özet:\n${sceneContext}`,
      relationsSummary ? `İlişkiler (0-150, tonu buna göre kesinlikle ayarla):\n${relationsSummary}` : '',
      roleSummary ? `Roller:\n${roleSummary}` : '',
      recentHistory ? `Son kararlar:\n${recentHistory}` : '',
      `${arthurLabel} şunu yaptı/söyledi: "${userText}"`,
      era1885
        ? 'KRİTİK 1885 SÜREKLİLİK KURALI: Yıl artık 1885 Ağustos. Hosea yıllar önce tamamen unutuldu ve hikayeden silindi — adını, mezarını veya anısını KESİNLİKLE GEÇİRME! John Marston yok. Arthur Morgan (22), Micah Bell (25) ve Dutch van der Linde (30) son 3 yıldır HEP BERABER takılan, omuz omuza sayısız iş çevirmiş, aralarında PAHA BİÇİLEMEZ bir bağ bulunan ayrılmaz çekirdek üçlüdür! Yanlarında karanlık, çıkar odaklı 3 yeni ortak vardır: Caleb Vance (26 · Kasım 1883 Red Fork tren garından gelen soğuk kasa kırıcı), Clara Boone (24 · Haziran 1884 Deadwood yolundan gelen keskin dilli kumarbaz/istihbaratçı), Silas "Demir" Graves (32 · Şubat 1885 Bitterroot Geçidi’nden gelen eski ödül avcısı).'
        : hoseaDeceased
          ? 'KRİTİK SÜREKLİLİK KURALI: Hosea Matthews (38) 42. bölümde yağmurlu kamp çamurunda Micah’ın bıçağıyla acı içinde öldü ve gömüldü! Çete artık YALNIZCA 3 KİŞİDİR: Arthur (19), Dutch (27), Micah (22). Hosea KESİNLİKLE hayatta değil, konuşamaz ve speaker olamaz!'
          : '',
      era1885
        ? 'Arthur, Micah dan Dutch son 3 yıldır hep beraber takılan paha biçilemez kardeşler gibi (sıfır düşmanlık, sıfır kibir, tam yoldaşlık) UZUN ve GERÇEKÇİ konuşsun; yeni ortaklar Caleb/Clara/Silas ise soğuk, çıkar odaklı ve sert konuşsun. ÖNEMLİ (Clara ile Arthur ilişkisi): Eğer konuşan Clara ise, Arthur ile arasındaki ilişki puanına (0-150) göre tonu şu şekilde ayarla: Yüksek puan (>100) için tutkulu, tehlikeli ve karanlık bir romantizm; orta puan (50-99) için hafif alaycı ve toksik çekim (tüfekle tehdit ederken bile göz kırpan); düşük puan (<50) için ise keskin, zehirli ve acımasız bir düşmanlık/toksisite.'
        : 'Karşıdaki karakter(ler) ilişki puanına göre UZUN, GERÇEKÇİ ve KARANLIK konuşsun (Micah ile Arthur arası sadece 3 yaş fark var, asla büyüklük taslamasın; ilişki >=100 ise denk ve ölümüne yoldaş gibi tepki versin).',
      '- speaker, replyLine (2-4 uzun, doğal, gerçekçi cümle; kısa geçme!), journalLine (1-2 karanlık, gerçekçi cümle), moraleDelta/stealthDelta/readinessDelta (-10..15).',
      replyOutcomeGuidance,
    ]
      .filter(Boolean)
      .join('\n\n');

    const responsePayload = await withInflightDedup(`respond:${cacheKey}`, async () => {
      const interaction = await createStoryInteraction({
        system_instruction: WORLD_SYSTEM_PROMPT,
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              speaker: { type: 'string' },
              replyLine: { type: 'string' },
              outcomeProse: { type: 'string' },
              journalLine: { type: 'string' },
              moraleDelta: { type: 'integer' },
              stealthDelta: { type: 'integer' },
              readinessDelta: { type: 'integer' },
            },
            required: [
              'speaker',
              'replyLine',
              'outcomeProse',
              'journalLine',
              'moraleDelta',
              'stealthDelta',
              'readinessDelta',
            ],
          },
        },
      });

      const parsed = parseJsonResponse(interaction.output_text);
      const rawSpeaker = safeStr(parsed.speaker, 80) || featuredSpeaker || 'Dutch (27)';
      const safeSpeaker =
        hoseaDeceased && rawSpeaker.toLowerCase().includes('hosea')
          ? 'Dutch (27)'
          : rawSpeaker;
      const payload = {
        speaker: safeSpeaker,
        replyLine: safeStr(parsed.replyLine, 1200),
        outcomeProse: safeStr(parsed.outcomeProse, PACING_LIMITS[scenePacing].maxOutcomeChars),
        journalLine: safeStr(parsed.journalLine, 420),
        moraleDelta: clampDelta(parsed.moraleDelta, 3),
        stealthDelta: clampDelta(parsed.stealthDelta, 3),
        readinessDelta: clampDelta(parsed.readinessDelta, 3),
      };

      if (!payload.replyLine || !payload.outcomeProse) {
        throw new Error('Eksik model yanıtı.');
      }

      if (respondCache.size > 40) {
        const firstKey = respondCache.keys().next().value;
        if (firstKey) respondCache.delete(firstKey);
      }
      respondCache.set(cacheKey, { payload, expiresAt: Date.now() + 10 * 60 * 1000 });
      return payload;
    });

    res.json(responsePayload);
  } catch (err) {
    if (isRateLimitError(err) || !process.env.GEMINI_API_KEY) {
      console.warn('[/api/story/respond] rate limited (429) or missing key; using offline cinematic fallback.');
      const defaultDutch = era1885 ? 'Dutch (30)' : 'Dutch (27)';
      const fallbackSpeaker =
        hoseaDeceased && featuredSpeaker.toLowerCase().includes('hosea')
          ? defaultDutch
          : featuredSpeaker || defaultDutch;
      const fallbackPayload = {
        speaker: fallbackSpeaker,
        replyLine: era1885
          ? 'Üç yıldır seninle, Micah’la omuz omuza yürüdük Arthur — bizim aramızdaki bağ paha biçilemez. Yeni ortaklar payını çıkarsın, son söz yine bizim üçümüzün.'
          : hoseaDeceased
            ? 'Bu kampta artık üç kişiyiz Arthur... Ne geri adım atacak lüksümüz var ne de birbirimizden başka kimsemiz.'
            : 'Bu dağ sırtında rüzgar sert esiyor yoldaş... Gözümüzü dört açıp kararla ilerleyeceğiz.',
        outcomeProse: era1885
          ? `“${userText}” sözlerim 1885 Ağustosunun rüzgârlı kampında hemen karşılık buldu. Dutch başıyla gülümseyerek onaylarken Micah omzumu sıvazladı — üç yıllık sarsılmaz kardeşliğimiz bu masada tartışmasızdı. Karşı tarafta Caleb kasa defterini kapattı, Clara telgraf şifrelerini masaya koydu, Silas ise pay hesabıyla başını salladı.`
          : hoseaDeceased
            ? `“${userText}” sözlerim yağmurlu kampın soğuk sessizliğinde yankılandı. Dutch başını ağır ağır sallarken Micah ateşin öbür yanında bıçağını kınına sokup onayladı; boş kalan dördüncü kütük geride yalnızca üç gölge kaldığını hatırlatıyordu.`
            : `“${userText}” hamlemiz kampın sessizliğinde yankılandı. Dutch ve Hosea başlarıyla onay verirken, etraftaki atların kişnemesi gecenin karanlığına karıştı. Tehlike yaklaşırken çete birbirine her zamankinden daha sıkı tutunuyordu.`,
        journalLine: `“${userText}” diyerek kampın kaderini etkileyen kritik bir hamle yaptım.`,
        moraleDelta: 4,
        stealthDelta: 2,
        readinessDelta: 5,
      };
      res.json(fallbackPayload);
      return;
    }
    const { status, message } = getApiErrorMessage(err);
    if (status === 429) {
      console.warn('[/api/story/respond] rate limited (429): all candidate models exhausted.');
    } else {
      console.error('[/api/story/respond] error:', err);
    }
    res.status(status).json({ error: message });
  }
});

app.post('/api/story/auto-choice', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Yapay zeka seçimi için API anahtarı bulunamadı. Settings > Secrets panelinden anahtarını kontrol et.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const sceneTitle = safeStr(body.sceneTitle, 140);
    const sceneContext = safeStr(body.sceneContext, 1600);
    const featuredSpeaker = safeStr(body.featuredSpeaker, 80);
    const roleSummary = safeStr(body.roleSummary, 450);
    const relationsSummary = safeStr(body.relationsSummary, 1100);
    const recentHistory = safeStr(body.recentHistory, 700);
    const era1885 = Boolean(body.era1885);
    const hoseaDeceased = Boolean(body.hoseaDeceased) || era1885;
    const scenePacing: StoryPacing = isValidPacing(body.scenePacing)
      ? body.scenePacing
      : 'balanced';

    const outcomeGuidance =
      scenePacing === 'action'
        ? '- outcomeProse: 3-5 uzun, karanlık, canlı paragraf (\\n\\n ile ayır), yüksek tempolu ve acımasız Vahşi Batı anlatımı.'
        : scenePacing === 'tense'
          ? '- outcomeProse: 2-4 gergin, gerçekçi, karanlık paragraf (\\n\\n ile ayır).'
          : '- outcomeProse: 2-3 atmosferik, karanlık ve ayrıntılı paragraf (\\n\\n ile ayır).';

    const arthurAutoLabel = era1885 ? 'Arthur Morgan (22)' : 'Arthur Morgan (19)';
    const defaultSpeakerAuto = era1885 ? 'Dutch (30)' : 'Dutch (27)';

    const prompt = [
      `Sahne: ${sceneTitle || (era1885 ? '1885 Blackwater Güney Sırtı Kampı' : 'Blackwater Kampı')}`,
      `Karşıdaki karakter: ${featuredSpeaker || defaultSpeakerAuto}`,
      sceneContext ? `Bağlam:\n${sceneContext}` : '',
      relationsSummary ? `İlişkiler 0-150 (tonu buna göre kesinlikle ayarla):\n${relationsSummary}` : '',
      roleSummary ? `Roller:\n${roleSummary}` : '',
      recentHistory ? `Son olaylar:\n${recentHistory}` : '',
      `Görev: ${arthurAutoLabel} adına bu sahneye en gerçekçi, sertleşen karakterine ve mevcut ilişki puanlarına en uygun kararı/repliği SEN yaz (arthurAction, 2-3 doğal ve dolgun cümle doğrudan Arthur sözü veya eylemi). Ardından karşıdaki karakterin ilişki puanına göre UZUN, GERÇEKÇİ ve KARANLIK tepkisini yaz.`,
      'Önemli kurallar:',
      '- Hikaye karanlıklaştı: barut kokusu, kan lekesi, uykusuzluk, ağır sessizlikler ve ahlaki çözülme diyaloglara sinsin.',
      era1885
        ? '- 1885 DÖNEMİ: Hosea yıllar önce tamamen unutuldu; adını, mezarını veya anısını KESİNLİKLE GEÇİRME! John Marston yok! Arthur (22), Micah (25) ve Dutch (30) son 3 yıldır HEP BERABER takılan, araları PAHA BİÇİLEMEZ ayrılmaz çekirdek üçlüdür. Yanlarındaki 3 yeni ortak (Caleb Vance 26, Clara Boone 24, Silas "Demir" Graves 32) ise karanlık, çıkar odaklı ve sert karakterlerdir.'
        : hoseaDeceased
          ? '- KRİTİK DURUM: Hosea Matthews (38) 42. bölümde Micah’ın bıçağıyla acı içinde öldü ve gömüldü! Çete artık YALNIZCA 3 KİŞİ (Arthur 19, Dutch 27, Micah 22); "speaker" KESİNLİKLE Hosea olamaz, yalnızca Dutch veya Micah cevap verebilir.'
          : '- Ekip Hosea’dan neredeyse nefret ediyor: Arthur/Micah ↔ Hosea (0-10) arasında sert laf sokmalı, yüzleşmeli, ağır Vahşi Batı atışma tonu kullan. Dutch ↔ Hosea (72 civarı) ise eski hatırla ayakta duran ama çatlayan soğuk ve yorgun bir mesafe olsun. Micah (22) ile Arthur (19) arası yalnızca 3 yaş, asla büyüklük taslamasın.',
      '- arthurAction (2-3 cümle), speaker, replyLine (2-4 uzun, gerçekçi cümle), journalLine (1-2 karanlık cümle), moraleDelta/stealthDelta/readinessDelta (-10..15).',
      outcomeGuidance,
    ]
      .filter(Boolean)
      .join('\n\n');

    const interaction = await createStoryInteraction({
      system_instruction: WORLD_SYSTEM_PROMPT,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            arthurAction: { type: 'string' },
            speaker: { type: 'string' },
            replyLine: { type: 'string' },
            outcomeProse: { type: 'string' },
            journalLine: { type: 'string' },
            moraleDelta: { type: 'integer' },
            stealthDelta: { type: 'integer' },
            readinessDelta: { type: 'integer' },
          },
          required: [
            'arthurAction',
            'speaker',
            'replyLine',
            'outcomeProse',
            'journalLine',
            'moraleDelta',
            'stealthDelta',
            'readinessDelta',
          ],
        },
      },
    });

    const parsed = parseJsonResponse(interaction.output_text);
    const arthurAction = safeStr(parsed.arthurAction, 500);
    const rawSpeaker = safeStr(parsed.speaker, 80) || featuredSpeaker || 'Dutch (27)';
    const safeSpeaker =
      hoseaDeceased && rawSpeaker.toLowerCase().includes('hosea')
        ? 'Dutch (27)'
        : rawSpeaker;
    const payload = {
      arthurAction,
      response: {
        speaker: safeSpeaker,
        replyLine: safeStr(parsed.replyLine, 1200),
        outcomeProse: safeStr(parsed.outcomeProse, PACING_LIMITS[scenePacing].maxOutcomeChars),
        journalLine: safeStr(parsed.journalLine, 420),
        moraleDelta: clampDelta(parsed.moraleDelta, 3),
        stealthDelta: clampDelta(parsed.stealthDelta, 3),
        readinessDelta: clampDelta(parsed.readinessDelta, 3),
        isAiChoice: true,
      },
    };

    if (!payload.arthurAction || !payload.response.replyLine || !payload.response.outcomeProse) {
      throw new Error('Yapay zeka eksik yanıt döndürdü. Lütfen tekrar dene.');
    }

    res.json(payload);
  } catch (err) {
    const { status, message } = getApiErrorMessage(err);
    if (status === 429) {
      console.warn('[/api/story/auto-choice] rate limited (429): all candidate models exhausted.');
    } else {
      console.error('[/api/story/auto-choice] error:', err);
    }
    res.status(status).json({ error: message });
  }
});

app.post('/api/story/continue', async (req: Request, res: Response) => {
  let body: Record<string, unknown> = {};
  try {
    const body = req.body as Record<string, unknown>;
    const nextNumber = Math.max(5, Math.min(80, Math.round(Number(body.nextChapterNumber) || 5)));
    const roleSummary = safeStr(body.roleSummary, 550);
    const selectedApproach = safeStr(body.selectedApproach, 160);
    const journalSummary = safeStr(body.journalSummary, 1400);
    const lastSceneSummary = safeStr(body.lastSceneSummary, 1100);
    const statsSummary = safeStr(body.statsSummary, 140);
    const relationsSummary = safeStr(body.relationsSummary, 1200);
    const requestedPacing = parseRequestedPacing(body.requestedPacing);
    const rewriteContext = safeStr(body.rewriteContext, 1300);

    const chapterLabel = `Bölüm ${nextNumber}`;

    const isChapter41CampBrawl = nextNumber === 41;
    const isChapter42HoseaDeath = nextNumber === 42;
    const isChapter44TimeJump = nextNumber === 44;
    const era1885 = Boolean(body.era1885) || nextNumber >= 44;
    const hoseaDeceased = Boolean(body.hoseaDeceased) || nextNumber >= 43 || era1885;

    const includeMicahPath = nextNumber >= 7;
    const expectedPaths = era1885
      ? (["Clara'nın Yolu", "Dutch'ın Yolu", "Micah'ın Yolu", 'Kendi İçgüdün'] as const)
      : includeMicahPath
        ? (["Hosea'nın Yolu", "Dutch'ın Yolu", "Micah'ın Yolu", 'Kendi İçgüdün'] as const)
        : (["Hosea'nın Yolu", "Dutch'ın Yolu", 'Kendi İçgüdün'] as const);
    const effectiveRequestedPacing: RequestedPacing =
      (isChapter41CampBrawl || isChapter42HoseaDeath) && requestedPacing === 'auto'
        ? 'action'
        : isChapter44TimeJump && requestedPacing === 'auto'
          ? 'tense'
          : requestedPacing;

    const pacingEnumValues: StoryPacing[] =
      effectiveRequestedPacing === 'auto'
        ? ['brief', 'balanced', 'tense', 'action']
        : [effectiveRequestedPacing];

    const chapter41Directive = isChapter41CampBrawl
      ? [
          'ÖZEL BÖLÜM 41 KURALI (KESİN ZORUNLULUK):',
          '- BU BÖLÜM KAMPTA GEÇEN KANLI BİR BIÇAKLI DÜELLO OLACAK: MICAH (22) VE HOSEA (38) YİNE BİRBİRİNE GİRER!',
          '- İKİSİNİN ELİNDE DE BIÇAK VAR! Silahla ateş etme / şerif baskını KESİNLİKLE YOK; yalnızca ikisinin elinde av/kamp bıçakları var ve birbirlerini acımasızca kesiyorlar (kolları, yanakları, omuzları, kaburgaları kesiliyor, çamura kan akıyor).',
          '- DUTCH (27) VE ARTHUR (19, "ben") BAŞINDAN SONUNA KADAR MÜDAHALE ETMEDEN KENARDA DURUP BU BIÇAKLI DÜELLOYU İZLİYOR!',
          '- Dövüş o noktaya gelsin ki İKİSİNDEN BİRİ ORACIKTA ÖLMEK ÜZERE OLSUN (bıçak gırtlağa/karna dayanmış, kanlar içinde son nefes eşiğinde dursunlar — son kararı Arthur’un seçimi belirlesin).',
          '- Diyaloglar çok uzun, sert ve karşılıklı olsun: Hosea ile Micah birbirini keserken bağırıp hakaret savursun, Dutch ve Arthur izlerken aralarında soğuk ve karanlık konuşmalar geçsin (en az 12-20 canlı diyalog turu).',
        ].join('\n')
      : '';

    const chapter42Directive = isChapter42HoseaDeath
      ? [
          'ÖZEL BÖLÜM 42 KURALI (KESİN ZORUNLULUK — HOSEA ÖLÜM SAHNESİ):',
          '- Bu bölüm 41. bölümdeki bıçaklı düellonun ölümcül devamıdır ve HOSEA MATTHEWS (38) BU BÖLÜMDE ACI İÇİNDE ÖLÜR!',
          '- Sahne şu akış ve detaylarla birebir uyumlu başlasın ve devam etsin:',
          '  1) Arthur (19, "ben") net şekilde şunu söyler: “Bırak Dutch. Karışma. Ölsün ikisinden biri.”',
          '  2) Yağmur suyu, çamurun içine dökülen koyu ve sıcak kanla birleşerek kampın ortasında küçük kırmızı gölcükler oluşturur. Hosea son gücünü toplayıp bıçağını Micah’ın böğrüne doğru savurduğunda, çelik ceket kumaşını yırtıp geçer ancak derin bir et kesemeden Micah bileğini yakalar. İki adam da nefes nefese kalmış, gözlerinde ölümün o soğuk ve bulanık ışığıyla birbirlerine kenetlenmiştir.',
          '  3) Dutch (27) vagonun tekerleğine yaslanmış, elindeki ıslak puroyu toprağa atarken yüzünde en ufak bir şefkat emaresi bile yoktur; sadece bu çürüyen yapının nasıl kendi kendini yiyeceğini izler. Ben (Arthur) kütüğün üstünde öylece durur, elim istemsizce kınımdaki bıçağın sapına giderken aralarına girmenin ne kadar mantıksız olduğunu düşünürüm. Bu çete artık fikirlerle değil, ancak kanla mühürlenen saplantılarla ayakta durabilirdi.',
          '  4) Sonunda Micah üstteki konumunu kullanarak bıçağını Hosea’nın boğazına doğru bastırır; ihtiyar adamın nefesi kesilir, boğuk sesler çıkarıp acı içinde yavaş yavaş gözleri kapanır VE HOSEA ACI İÇİNDE ÖLÜR.',
          '  5) DEVAMINI DA DÜZENLE VE ANLAT: Hosea can verdikten sonraki dakikaları (Micah’ın kanlı bıçağını silip böğrünü tutarak konuşması, Dutch’ın ıslak purosunun dibinden kalkıp Hosea’nın gözlerini kapatıp cep saatini cebine koyması, Arthur’un kütükten kalkıp duygusuz soğukkanlılıkla kürek istemesi ve yağmur altında Hosea’yı çamların arkasına gömmeleri, geriye SADECE 3 KİŞİ kalması) uzun, ağır ve gerçekçi diyaloglarla tamamla!',
        ].join('\n')
      : '';

    const chapter44Directive = isChapter44TimeJump
      ? [
          'ÖZEL BÖLÜM 44 KURALI (2.5–3 YIL ZAMAN ATLAMASI — AĞUSTOS 1885):',
          '- Aradan neredeyse 3 YIL GEÇMİŞTİR (Takvim: 19 Ağustos 1885).',
          '- KRİTİK YASAK: Yıllar geçti ve Hosea tamamen unutuldu! Hosea’nın adını, ölümünü, mezarını veya geçmiş anısını KESİNLİKLE HİKAYEDEN GEÇİRME! John Marston da kesinlikle yok!',
          '- ÇEKİRDEK ÜÇLÜNÜN YAŞLARI +3 ARTTI VE BAĞLARI PAHA BİÇİLEMEZ: Arthur Morgan (22), Dutch van der Linde (30), Micah Bell (25). Son 3 yıldır HEP BERABER takılmış, eyaletleri omuz omuza aşmışlardır; Micah ile Arthur’un ve Dutch ile Arthur’un arası PAHA BİÇİLEMEZDİR (tam kardeşlik, sıfır şüphe, birbirini kollayan sert mizah).',
          '- BU 3 YIL İÇİNDE EKİBE ÇIKAR ODAKLI, KARANLIK VE SERT 3 YENİ ORTAK (2 ERKEK, 1 KADIN) KATILMIŞTIR; hepsi kamp ateşinde konuşsun ve katılma hikâyelerine değinilsin:',
          '  1) Caleb Vance (26, erkek · Eski demiryolu muhafızı ve soğukkanlı kasa kırıcı — Kasım 1883’te Red Fork tren garında patronunu satıp vagonu içeriden açarak katıldı).',
          '  2) Clara Boone (24, kadın · Keskin dilli kumarbaz ve istihbaratçı — Haziran 1884’te Deadwood yolunda sığır tüccarını vurup çaldığı şerif telgraf tarifesiyle katıldı).',
          '  3) Silas "Demir" Graves (32, erkek · Eski ödül avcısı ve iz sürücü — Şubat 1885’te Bitterroot Geçidi’nde Micah’ı avlamaya gelip daha büyük pay görünce rozetini sobaya atıp saf değiştirdi).',
          '- Yeni gelen üç ortak nakit ve çıkar hesabı yaparken, ateşin bu yanında Arthur, Dutch ve Micah’ın 3 yıllık ayrılmaz kardeşliği kampın sarsılmaz kalbidir.',
        ].join('\n')
      : '';

    const post44Era1885Directive =
      era1885 && !isChapter44TimeJump
        ? [
            '1885 YILI SÜREKLİLİK KURALI (KESİN ZORUNLULUK):',
            '- Yıl 1885 Ağustos. Hosea tamamen unutuldu — adını, mezarını veya anısını KESİNLİKLE GEÇİRME! John Marston hâlâ yoktur.',
            '- Çete artık 6 YAŞAYAN KİŞİDEN oluşur: çekirdek üçlü Arthur Morgan (22), Dutch van der Linde (30), Micah Bell (25) — son 3 yıldır hep beraber takılan, araları paha biçilemez sarsılmaz kardeşler — ve çıkar odaklı 3 yeni ortak Caleb Vance (26 · kasa kırıcı), Clara Boone (24 · istihbaratçı/kumarbaz), Silas "Demir" Graves (32 · eski ödül avcısı).',
            '- Çekirdek üçlünün uyumu tam ve sarsılmaz olsun; sertlik ve çıkar hesabı yeni ortaklardan ve düşman dış dünyadan gelsin.',
          ].join('\n')
        : '';

    const post42DeadHoseaDirective =
      hoseaDeceased && !era1885
        ? [
            'ÖLÜM SÜREKLİLİĞİ KURALI (KESİN ZORUNLULUK):',
            '- HOSEA MATTHEWS (38) BÖLÜM 42’DE YAĞMURLU KAMP ÇAMURUNDA MICAH’IN BIÇAĞIYLA ACI İÇİNDE ÖLDÜ VE ÇAMLARIN ARKASINA GÖMÜLDÜ!',
            '- Çete artık YALNIZCA 3 YAŞAYAN ÜYEDEN oluşur: Arthur (19), Dutch (27), Micah (22). John Marston hâlâ YOK.',
            '- Hosea KESİNLİKLE hayatta değildir! Kampta yürüyemez, defterine dönemez, bağıramaz, "dialogue" listesinde konuşmacı olamaz ve "featuredMemberId" seçilemez. Sadece geçmişten bir anı, mezar veya ateş başındaki boş kütük olarak anılabilir.',
          ].join('\n')
        : '';

    const allowedFeaturedEnum: Array<
      'arthur' | 'dutch' | 'hosea' | 'micah' | 'caleb' | 'clara' | 'silas'
    > = era1885
      ? ['arthur', 'dutch', 'micah', 'caleb', 'clara', 'silas']
      : hoseaDeceased
        ? ['arthur', 'dutch', 'micah']
        : ['arthur', 'dutch', 'hosea', 'micah'];

    const prompt = [
      rewriteContext
        ? `${nextNumber}. bölümü (${chapterLabel}) daha canlı ve çok taraflı diyaloglarla YENİDEN YAZ.\nMevcut olay:\n${rewriteContext}`
        : `${nextNumber}. bölümü (${chapterLabel}) yaz.`,
      `Önceki sahne:\n${lastSceneSummary || 'Blackwater sırtında kamp.'}`,
      relationsSummary ? `İlişkiler 0-150 (üslubu buna göre ayarla):\n${relationsSummary}` : '',
      journalSummary ? `Günlük özeti:\n${journalSummary}` : '',
      roleSummary ? `Roller:\n${roleSummary}` : '',
      selectedApproach ? `Taslak: ${selectedApproach}` : '',
      statsSummary ? `Denge: ${statsSummary}` : '',
      chapter41Directive,
      chapter42Directive,
      chapter44Directive,
      post44Era1885Directive,
      post42DeadHoseaDirective,
      getPacingInstruction(effectiveRequestedPacing),
      [
        'Kurallar:',
        era1885
          ? '- John Marston yok, Hosea tamamen unutuldu (adını, ölümünü veya mezarını KESİNLİKLE geçirme!); takvim 1885 Ağustos ve çete 6 kişidir: Arthur (22), Dutch (30), Micah (25), Caleb Vance (26), Clara Boone (24), Silas Graves (32).'
          : hoseaDeceased
            ? '- John Marston yok, Hosea (38) Bölüm 42’de öldü; hayatta kalan çete YALNIZCA 3 kişidir: Arthur (19), Dutch (27), Micah (22).'
            : '- John Marston yok; çete sadece Arthur (19), Dutch (27), Hosea (38), Micah (22).',
        '- SÜREKLİ SİLAHLI ÇATIŞMA YAZMA! Eğer önceki sahne veya son seçimler zaten çatışma/baskın içerdiyse bu bölümde KESİNLİKLE silahlı çatışma veya pusu çıkarma; ekibi kampa veya sivil ortama al.',
        '- KAMPTAKİ GÜNDELİK HAYATI VE OLAYLARI ANLAT: yemek/kahve pişirme, yağmur altında çadır/vagon onarma, at tımarı, yaralı sarma, erzak/altın paylaşımı, içki/iskambil başında çekişme, nöbet kavgası gibi sahici kamp detayları sahnenin temelini oluştursun.',
        era1885
          ? '- Çekirdek üçlü (Arthur, Dutch, Micah) son 3 yıldır hep beraber takılan, araları paha biçilemez sarsılmaz kardeşlerdir; sertlik ve çıkar hesabı yeni gelen üç ortak (Caleb, Clara, Silas) ve dış tehlikeler üzerinden yürüsün.'
          : hoseaDeceased
            ? '- Gerilim insani ve ağır olsun: üç kişinin arasındaki güvensizlik, sessizlikler, öfke patlamaları veya yumruklaşma eşiğindeki yüzleşmeler gerçekçi işlensin.'
            : '- Kavgalar gerçekçi ve insani olsun: Hosea öfkeden deliye dönüp bağırsın, eşyalar devrilsin, çamurda itiş kakış ve YUMRUKLU KAVGALAR çıksın; her gerilimi kurşuna bağlama.',
        '- Ton KARANLIK, AĞIR ve GERÇEKÇİ olsun: yorgunluk, çamur, uykusuzluk, paranoya ve sert Vahşi Batı atmosferi sahnenin her yerine sinsin.',
        '- Diyaloglar UZUN, KARŞILIKLI ve DOĞAL olsun: kısa tek cümlelik özet replikler kesinlikle yasak! Bir kavga, tartışma veya atışma sahnesi varsa karakterler birbirinin sözünü keserek, yüzleşerek, bağırarak veya tartışarak en az 6-12 karşılıklı uzun tur (her replik 2-4 sert, gerçekçi cümle) konuşsun.',
        era1885
          ? '- Micah (25) ile Arthur (22) son 3 yıldır hep beraber takılan, araları paha biçilemez iki ayrılmaz yoldaştır; Dutch (30) ile de aynı sarsılmaz bağ vardır. Aralarında asla büyüklük taslama veya soğuk düşmanlık olmasın.'
          : '- Micah (22) ile Arthur (19) arası yalnızca 3 yaş: Micah asla büyüklük taslamasın, tepeden bakmasın; ilişki >=100 ise Arthur’a tam denk, karanlık ve sırtını kollayan ölümüne yoldaş gibi konuşsun.',
        era1885
          ? '- Altılı kadrodaki yeni ortaklar (Caleb Vance, Clara Boone, Silas Graves) duygusal aile bağıyla değil para, istihbarat ve hayatta kalma çıkarıyla konuşsun; Hosea’nın adını KESİNLİKLE anma!'
          : hoseaDeceased
            ? '- Hosea’nın ölümünden sonra geride kalan üçlü (Arthur, Dutch, Micah) arasındaki soğuk, mesafeli veya kanla mühürlenmiş ilişkiyi koru; eski ortaklarının gölgesi kamp ateşinin üstünde ağır bir suç ortaklığı gibi kalsın.'
            : '- Neredeyse tüm ekip Hosea’dan nefret ediyor: Arthur/Micah ↔ Hosea (0-10) arasında yapay nezaket kesinlikle olmasın; sert laf sokmalı, yüzleşmeli, bağırışmalı ve ağır Vahşi Batı atışma tonu kullan. Dutch ↔ Hosea (72 civarı) ise eski hatırla ayakta duran ama hızla çatlayan, yorgun ve mesafeli bir ortaklık olarak yansısın.',
        '- Çete dışından biri varsa (esnaf, barmen, şerif, yolcu vb.) doğrudan ve uzun/gerçekçi konuşsun.',
        '- storyBeats dizisinde anlatım (narration, Arthur ağzından) ve diyalog (dialogue) bloklarını sırala; pacing alanını yaz.',
        era1885
          ? '- choices TAM 4 seçenek: "Clara\'nın Yolu", "Dutch\'ın Yolu", "Micah\'ın Yolu", "Kendi İçgüdün". (Hosea adını kesinlikle kullanma!)'
          : includeMicahPath
            ? hoseaDeceased
              ? '- choices TAM 4 seçenek: "Hosea\'nın Yolu" (Hosea hayatta değil; bu pathLabel sadece temkin/eski öğreti veya mezara saygı çizgisini temsil eder, asla Hosea konuşuyor gibi yazma!), "Dutch\'ın Yolu", "Micah\'ın Yolu", "Kendi İçgüdün".'
              : '- choices TAM 4 seçenek: "Hosea\'nın Yolu", "Dutch\'ın Yolu", "Micah\'ın Yolu", "Kendi İçgüdün". (Seçeneklerin hepsi silahlı çatışmaya götürmesin; kamp içi kararlar, nöbet/erzak, barışma/kopuş veya yüzleşme seçenekleri de sun.)'
            : '- choices TAM 3 seçenek: "Hosea\'nın Yolu", "Dutch\'ın Yolu", "Kendi İçgüdün".',
      ].join('\n'),
    ]
      .filter(Boolean)
      .join('\n\n');

    const dedupKey = `continue:${nextNumber}:${effectiveRequestedPacing}:${Boolean(rewriteContext)}:hoseadeathv1:${hoseaDeceased}:era1885v2:${era1885}:${lastSceneSummary.slice(0, 80)}`;
    const interaction = await withInflightDedup(dedupKey, () =>
      createStoryInteraction({
        system_instruction: WORLD_SYSTEM_PROMPT,
        input: prompt,
        store: false,
        response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            timeOfDay: { type: 'string' },
            location: { type: 'string' },
            featuredMemberId: {
              type: 'string',
              enum: allowedFeaturedEnum,
            },
            pacing: {
              type: 'string',
              enum: pacingEnumValues,
            },
            storyBeats: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: {
                    type: 'string',
                    enum: ['narration', 'dialogue'],
                  },
                  text: { type: 'string' },
                  speaker: { type: 'string' },
                  line: { type: 'string' },
                },
                required: ['type'],
              },
            },
            promptQuestion: { type: 'string' },
            choices: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  pathLabel: {
                    type: 'string',
                    enum: [...expectedPaths],
                  },
                  label: { type: 'string' },
                  sublabel: { type: 'string' },
                  outcomeProse: { type: 'string' },
                  journalLine: { type: 'string' },
                  moraleDelta: { type: 'integer' },
                  stealthDelta: { type: 'integer' },
                  readinessDelta: { type: 'integer' },
                },
                required: [
                  'pathLabel',
                  'label',
                  'sublabel',
                  'outcomeProse',
                  'journalLine',
                  'moraleDelta',
                  'stealthDelta',
                  'readinessDelta',
                ],
              },
            },
          },
          required: [
            'title',
            'timeOfDay',
            'location',
            'featuredMemberId',
            'pacing',
            'storyBeats',
            'promptQuestion',
            'choices',
          ],
          },
        },
      })
    );

    const parsed = parseJsonResponse(interaction.output_text);
    const allowedMembers = new Set<string>(allowedFeaturedEnum);
    const rawMember = safeStr(parsed.featuredMemberId, 20);
    const featuredMemberId = allowedMembers.has(rawMember) ? rawMember : 'dutch';

    const resolvedPacing: StoryPacing =
      effectiveRequestedPacing !== 'auto'
        ? effectiveRequestedPacing
        : isValidPacing(parsed.pacing)
          ? parsed.pacing
          : 'balanced';
    const limits = PACING_LIMITS[resolvedPacing];

    const rawBeats = Array.isArray(parsed.storyBeats) ? parsed.storyBeats : [];
    const storyBeats: Array<
      { type: 'narration'; text: string } | { type: 'dialogue'; speaker: string; line: string }
    > = [];
    let narrationCount = 0;
    let dialogueCount = 0;

    for (const item of rawBeats) {
      const b = item as Record<string, unknown>;
      if (b.type === 'narration' && narrationCount < limits.maxNarrations) {
        const text = safeStr(b.text, limits.maxParagraphChars);
        if (text) {
          storyBeats.push({ type: 'narration', text });
          narrationCount += 1;
        }
      } else if (b.type === 'dialogue' && dialogueCount < limits.maxDialogues) {
        const speaker = safeStr(b.speaker, 60);
        const line = safeStr(b.line, 600);
        if (speaker && line && !(hoseaDeceased && speaker.toLowerCase().includes('hosea'))) {
          storyBeats.push({ type: 'dialogue', speaker, line });
          dialogueCount += 1;
        }
      }
    }

    const openingParagraphs = storyBeats
      .filter((b): b is { type: 'narration'; text: string } => b.type === 'narration')
      .map((b) => b.text);
    const dialogue = storyBeats
      .filter(
        (b): b is { type: 'dialogue'; speaker: string; line: string } => b.type === 'dialogue',
      )
      .map(({ speaker, line }) => ({ speaker, line }));

    const rawChoices = Array.isArray(parsed.choices) ? parsed.choices : [];
    const sceneId = `scene-gen-${nextNumber}-${Date.now()}`;

    const choices = expectedPaths.map((pathLabel, idx) => {
      const match =
        (rawChoices.find((c) => {
          const obj = c as Record<string, unknown>;
          return obj.pathLabel === pathLabel;
        }) as Record<string, unknown> | undefined) ??
        (rawChoices[idx] as Record<string, unknown> | undefined) ??
        {};
      const isMicah = pathLabel === "Micah'ın Yolu";
      const isDutch = pathLabel === "Dutch'ın Yolu";
      const isHoseaOrClara = pathLabel === "Hosea'nın Yolu" || pathLabel === "Clara'nın Yolu";
      const moraleDelta = clampDelta(match.moraleDelta, isDutch ? 8 : isMicah ? -2 : 4);
      const stealthDelta = clampDelta(match.stealthDelta, isHoseaOrClara ? 8 : isMicah ? -5 : 2);
      const readinessDelta = clampDelta(match.readinessDelta, isMicah ? 9 : 5);
      return {
        id: `${sceneId}-choice-${idx}`,
        pathLabel,
        label: safeStr(match.label, 260) || 'Sessizce etrafı kolaçan et.',
        sublabel:
          safeStr(match.sublabel, 140) ||
          `Moral ${moraleDelta >= 0 ? '+' : ''}${moraleDelta} · Gizlilik ${stealthDelta >= 0 ? '+' : ''}${stealthDelta} · Hazırlık ${readinessDelta >= 0 ? '+' : ''}${readinessDelta}`,
        outcomeProse:
          safeStr(match.outcomeProse, limits.maxOutcomeChars) ||
          'Kamp ateşinin ışığı yüzlerde kısa bir gölge bıraktı ve karar sessizce kabul edildi.',
        journalLine: safeStr(match.journalLine, 320) || 'Yeni bölümde kararımı verdim.',
        moraleDelta,
        stealthDelta,
        readinessDelta,
      };
    });

    if (openingParagraphs.length === 0) {
      throw new Error('Yeni bölüm metni üretilemedi.');
    }

    res.json({
      id: sceneId,
      chapterNumber: chapterLabel,
      dateLabel: formatStoryDate(nextNumber),
      title: safeStr(parsed.title, 120) || 'Blackwater Yolunda Yeni Gece',
      timeOfDay: safeStr(parsed.timeOfDay, 60) || 'Gece',
      location: safeStr(parsed.location, 100) || 'Büyük Ova Kampı',
      featuredMemberId,
      pacing: resolvedPacing,
      pacingLabel: PACING_LABELS[resolvedPacing],
      storyBeats,
      openingParagraphs,
      dialogue,
      promptQuestion:
        safeStr(parsed.promptQuestion, 200) || 'Arthur olarak bu anda hangi yolu seçersin?',
      choices,
    });
  } catch (err) {
    if (isRateLimitError(err) || !process.env.GEMINI_API_KEY) {
      console.warn('[/api/story/continue] rate limited (429) or missing key; using offline cinematic fallback.');
      const nextNum = Math.max(5, Math.min(80, Math.round(Number(body.nextChapterNumber) || 5)));
      const chapterLabel = `Bölüm ${nextNum}`;
      const sceneId = `scene-offline-${nextNum}-${Date.now()}`;
      const isCh41Fallback = nextNum === 41;
      const isCh42Fallback = nextNum === 42;
      const isCh44Fallback = nextNum === 44;
      const isEra1885Fallback = Boolean(body.era1885) || nextNum >= 44;
      const isPost42Fallback = !isEra1885Fallback && (Boolean(body.hoseaDeceased) || nextNum >= 43);

      const fallbackBeats = isCh44Fallback
        ? [
            {
              type: 'narration',
              text: 'Aradan neredeyse üç yıl geçmişti. Takvim 1885 Ağustosunu gösterdiğinde ben artık yirmi iki yaşımdaydım, Dutch otuzuna basmıştı, Micah ise yirmi beşinde her zamankinden daha hızlıydı. Son üç yıldır batıdaki kanyonlardan demiryolu kasalarına kadar hep beraberdik; üçümüzün arasındaki o paha biçilemez bağ, barut ve kahkaha içinde çeliğe dönüşmüştü.',
            },
            {
              type: 'narration',
              text: 'Bu üç yıllık ortak yürüyüşte ekibe çıkar odaklı, karanlık ve sert üç yeni ortak almıştık: 1883 Kasımında Red Fork tren garında kendi patronunu satıp vagonu içeriden açan kasa kırıcı Caleb Vance (26), 1884 Haziranında Deadwood yolunda sığır tüccarını vurup şerif telgraf tarifesini getiren Clara Boone (24) ve Şubat 1885’te Bitterroot Geçidi’nde Micah’ı avlamaya gelip daha büyük parayı görünce rozetini sobaya atan eski ödül avcısı Silas “Demir” Graves (32) ateşin etrafında yerlerini almıştı.',
            },
            {
              type: 'dialogue',
              speaker: 'Dutch (30)',
              line: '“Üç yıldır tek bir gün bile ayrı düşmeden eyaletleri aştık. Micah’ın hızı, Arthur’un soğukkanlılığı ve benim rotam sayesinde bugün eskisinden çok daha güçlüyüz. Yanımıza üç keskin ortak aldık — kurallarımız basit: işini temiz yapan payını alır.”',
            },
            {
              type: 'dialogue',
              speaker: 'Micah (25)',
              line: '“Üç kıştır aynı ateşte kahve içip aynı kurşunu sıkıyoruz Morgan, seninle Dutch olmadan bu batıda nefes alınmaz. Şu yeni gelenlere bakın — biri kasa kırar, biri telgraf çözer, biri iz sürer. Paylarını verelim, gerisini biz üçümüz zaten temizleriz.”',
            },
            {
              type: 'dialogue',
              speaker: 'Arthur (22)',
              line: '“Bu üç yılda neleri beraber atlattığımızı ikiniz de biliyorsunuz; Dutch’ın da senin de yerin benim için paha biçilemez Micah. Yeni ortaklara gelince — herkes kendi payı ve bileği için burada, işini temiz çıkaranın hakkı yanmaz.”',
            },
            {
              type: 'dialogue',
              speaker: 'Caleb Vance (26)',
              line: '“Red Fork’ta vagon kapısını açtığım günden beri sizin üçünüzün nasıl tek vücut hareket ettiğini gördüm. Benden kardeşlik beklemediğiniz gibi ben de laf kalabalığı sevmem. Yüzde yirmi payım eksiksiz olduğu sürece her çelik kapı iki dakikada iner.”',
            },
            {
              type: 'dialogue',
              speaker: 'Clara Boone (24)',
              line: '“Deadwood’dan beri size üç kez şerif telgraflarını getirdim. Sizin üç yıllık dostluğunuza girmeye çalışmıyorum; eşit paya oynarım. Yarın ikindi Blackwater nehir bankasından iki zırhlı sandık çıkıyor.”',
            },
            {
              type: 'dialogue',
              speaker: 'Silas Graves (32)',
              line: '“Bitterroot kulübesinde iki yüz dolarlık ödül kâğıdını sobaya attığımda kiminle yola çıktığımı tartmıştım. Güney sırtlarındaki her devriyeyi çıkardım; yalnız pay gecikirse benim sadakatim de kurşun kadar ağırdır.”',
            },
          ]
        : isEra1885Fallback
          ? [
              {
                type: 'narration',
                text: '1885 Ağustosunun rüzgârı Blackwater güneybatı sırtlarını süpürürken altı kişilik yeni kampta ateşin bir yanında üç yıllık çekirdek Dutch, Micah ve ben omuz omuza haritaya bakıyorduk; karşı tarafta ise Caleb mühimmat sandıklarını sayıyor, Clara elindeki telgraf çizelgesini gözden geçiriyor, Silas da kanyon ağzındaki izleri dinliyordu.',
              },
              {
                type: 'dialogue',
                speaker: 'Clara Boone (24)',
                line: '“Kasabadaki telgraf memuru sabaha kadar vardiya değiştirmiyor. İşinizi temiz ve hızlı yapacaksanız saat şaşmaz.”',
              },
              {
                type: 'dialogue',
                speaker: 'Caleb Vance (26)',
                line: '“Kilitlerin çizimi bende. Payım tam çıktığı sürece kasayı iki dakikada açarım.”',
              },
              {
                type: 'dialogue',
                speaker: 'Silas Graves (32)',
                line: '“Sırtlarda iki süvari devriyesi dönüp duruyor; işaret verin temizleyeyim, yoksa izleri başka yöne çekelim.”',
              },
              {
                type: 'dialogue',
                speaker: 'Arthur (22)',
                line: '“Dutch, Micah ve ben ön hattı tutarız; siz de payınıza düşen görevi aksatmayın. Yarın ikindi şaşmadan iniyoruz.”',
              },
            ]
          : isCh42Fallback
        ? [
            { type: 'dialogue', speaker: 'Arthur (19)', line: '“Bırak Dutch. Karışma. Ölsün ikisinden biri.”' },
            { type: 'narration', text: 'Yağmur suyu, çamurun içine dökülen koyu ve sıcak kanla birleşerek kampın ortasında küçük kırmızı gölcükler oluşturdu. Hosea son gücünü toplayıp bıçağını Micah’ın böğrüne doğru savurduğunda, çelik ceket kumaşını yırtıp geçti ancak derin bir et kesemeden Micah bileğini yakaladı. İki adam da nefes nefese kalmış, gözlerinde ölümün o soğuk ve bulanık ışığıyla birbirlerine kenetlenmişti.' },
            { type: 'narration', text: 'Dutch vagonun tekerleğine yaslanmış, elindeki ıslak puroyu toprağa atarken yüzünde en ufak bir şefkat emaresi bile yoktu; sadece bu çürüyen yapının nasıl kendi kendini yiyeceğini izliyordu. Ben ise kütüğün üstünde öylece durmuş, elim istemsizce kınındaki bıçağın sapına giderken aralarına girmenin ne kadar mantıksız olduğunu düşünüyordum. Bu çete artık fikirlerle değil, ancak kanla mühürlenen saplantılarla ayakta durabilirdi.' },
            { type: 'narration', text: 'Sonunda Micah üstteki konumunu kullanarak bıçağını Hosea’nın boğazına doğru bastırdı; ihtiyar adamın nefesi kesiliyordu. Boğuk sesler çıkarıp acı içinde yavaş yavaş gözleri kapanıyordu.' },
            { type: 'dialogue', speaker: 'Hosea (38)', line: '“Hıhh… D-Dutch… ben… seni…”' },
            { type: 'narration', text: 'Sözü boğazındaki kanla yarıda kesildi. Hosea’nın elindeki bıçak parmaklarının arasından kayıp kırmızı çamurun içine düştü, gövdesi son bir kez kasılıp gevşedi — ve Hosea Matthews yağmurun ve çamurun içinde acı içinde öldü.' },
            { type: 'dialogue', speaker: 'Micah (22)', line: '“Bitti. Kendi istedi… Bıçağı ilk çeken de oydu, benimle boy ölçüşmeye kalkan da! Artık şu kampta sürekli kulağımızın dibinde mızmızlanan biri kalmadı.”' },
            { type: 'narration', text: 'Dutch vagonun tekerleğinden ayrılıp çamurdaki cesedin başına yürüdü. Eğilip yedi yıllık ortağının açık gözlerini kapattı, ıslak cep saatini alıp cebine koydu.' },
            { type: 'dialogue', speaker: 'Dutch (27)', line: '“Onu böyle bırakmasaydık… diyeceğim geliyor ama hayır. Yıllardır aynı ateşe baktık Hosea… ama senin devrin bu gece bu yağmurda kapandı.”' },
            { type: 'dialogue', speaker: 'Arthur (19)', line: '“İzleri yağmur temizlemeden şu çamuru örtelim Dutch. Micah, git vagondan küreği getir; şurada çamların dibine gömeceğiz. Artık sadece üç kişiyiz.”' },
            { type: 'dialogue', speaker: 'Dutch (27)', line: '“Bu gece burada ne yaşandıysa bu toprakta kalacak. Bundan sonra kimse birbirine bıçak çekmeyecek. Artık üç kişiyiz.”' },
          ]
        : isCh41Fallback
          ? [
              { type: 'narration', text: 'Yağmur kampın toprağını koyu bir bataklığa çevirmişti. Erzak sandığının başında haftalardır biriken kin bu gece artık yumrukla bitmeyecekti: Hosea belindeki kamp bıçağını çekti, Micah da aynı anda çizmesinden ince av bıçağını sıyırdı.' },
              { type: 'narration', text: 'Ne Dutch araya girdi ne de ben. Dutch vagonun köşesinde kollarını göğsünde kavuşturup buz gibi bir sessizlikle izlemeye başladı; ben de kütüğün yanında kıpırdamadan durmuş ikisinin bıçaklı düellosunu seyrediyordum.' },
              { type: 'dialogue', speaker: 'Hosea (38)', line: '“Artık sözün bitti Bell! Bu kampa girdiğin günden beri zehir kustun! Madem kan dökmek için yanıp tutuşuyorsun, gel bakalım — bugün ikimizden biri bu çamurda kalacak!”' },
              { type: 'dialogue', speaker: 'Micah (22)', line: '“Sonunda dilin yerine elin konuştu moruk! Baksana Dutch da Morgan da kılını kıpırdatmıyor — ikisi de senden bıkmış! Bu gece buradan sadece birimiz sağ çıkacak!”' },
              { type: 'dialogue', speaker: 'Dutch (27)', line: '“Dokunma Arthur… Bırak bıçakları konuşsun. Bu kampta kimin kalmayı hak ettiğini kendi gözümüzle görelim.”' },
              { type: 'dialogue', speaker: 'Arthur (19)', line: '“Kıpırdamıyorum Dutch. İkisi de bıçağını kendi çekti; ne olacaksa burada olsun.”' },
              { type: 'narration', text: 'Ateşin etrafında dönmeye başladılar. İlk hamlede Micah öne atılıp Hosea’nın sol kolunu yardı; hemen ardından Hosea alttan bıçağı savurup Micah’ın sağ yanağını boydan boya kesti. Micah yüzünden fışkıran kanla haykırıp tekrar atıldı, bilekleri közlerin başında kilitlendi.' },
              { type: 'dialogue', speaker: 'Micah (22)', line: '“Yüzümü kestin seni pis ihtiyar! O bıçağı kaburgalarının arasından çıkaracağım şimdi!”' },
              { type: 'dialogue', speaker: 'Hosea (38)', line: '“Hadi bas bakalım Bell! Ben senin gibi çakalları çok gördüm, gebermeden bırakmayacağım yakandan!”' },
              { type: 'narration', text: 'Bilekleri ayrılınca Micah bıçağı Hosea’nın sağ böğrüne saplayıp kaburgasını yardı; Hosea dizinin üstüne çökerken kendi bıçağıyla Micah’ın omzunu yırttı. Sonra Micah bütün ağırlığıyla üstüne çöküp bıçağı Hosea’nın boğazına doğrulttu, Hosea da kanlı bıçağını Micah’ın karnına dayadı — o anda ikisinden birinin öleceği belliydi.' },
              { type: 'dialogue', speaker: 'Micah (22)', line: '“Buraya kadarmış ihtiyar! Bak ikisi de izliyor, kimse seni kurtarmıyor! Son nefesini bu çamurda vereceksin!”' },
              { type: 'dialogue', speaker: 'Hosea (38)', line: '“Bastır Bell! Sen beni keserken ben de senin karnını deşeceğim! Dutch… Arthur… izleyin bu kampın sonunu!”' },
              { type: 'narration', text: 'Ölüm iki parmak uzaklıktaydı; Dutch’ın gözleri benden gelecek en ufak işarete dikilmişti.' },
            ]
          : isPost42Fallback
            ? [
                { type: 'narration', text: 'Hosea’yı çamların arkasındaki ıslak toprağa gömdüğümüz geceden beri kampta dördüncü kütük boş duruyordu. Akşam ateşi cılız yanarken ben eyer kayışını yağlıyordum, Dutch çadırının önünde cebindeki eski saate bakıyordu, Micah ise ateşin öbür yanında bıçağını biliyordu.' },
                { type: 'dialogue', speaker: 'Dutch (27)', line: '“Üç kişiyiz artık Arthur. Erzak azaldı, atların nalları gevşedi; geçmişin gölgesine bakıp durmanın kimseye faydası yok.”' },
                { type: 'dialogue', speaker: 'Micah (22)', line: '“Nihayet kampta gereksiz gürültü bitti Dutch. Birlikte hareket ettiğimiz sürece kimseden korkumuz yok; sadece yönü göster.”' },
                { type: 'dialogue', speaker: 'Arthur (19)', line: '“İyi o zaman, konuşmayı kısa kesip atları ve sandıkları hazırlayalım.”' },
              ]
            : [
                { type: 'narration', text: 'Kampta yağmur dindikten sonra akşam ateşi zar zor tutuştu. Erzak sandığındaki un azalmış, atların yem torbaları neredeyse boşalmıştı; ben eyer kayışını yağlarken Dutch çadırının önünde hesap defterine gömülmüştü.' },
                { type: 'dialogue', speaker: 'Dutch (27)', line: '“Erzak azaldı, atlarımız dinlenmeye muhtaç. Birbirimize surat asmak yerine şu kampı ayağa kaldırmamız gerek.”' },
                { type: 'dialogue', speaker: 'Hosea (38)', line: '“Bu kadar gürültüyle etrafta kalırsak yakında ne erzak kalır ne de uyuyacak kamp Dutch! Biraz kulak ver artık!”' },
                { type: 'dialogue', speaker: 'Arthur (19)', line: '“İki gündür aynı şeyi tekrarlayıp duruyorsun Hosea. Çözümün varsa söyle, yoksa bırak işimize bakalım.”' },
              ];

      const fallbackPayload = {
        id: sceneId,
        chapterNumber: chapterLabel,
        dateLabel: formatStoryDate(nextNum),
        title: isCh44Fallback
          ? `${chapterLabel}: Üç Yıl Sonra — Paha Biçilemez Üçlü ve Yeni Kanlar`
          : isEra1885Fallback
            ? `${chapterLabel}: 1885’in Üçlü Çekirdeği ve Yeni Ortaklar`
            : isCh42Fallback
              ? `${chapterLabel}: Kanla Mühürlenen Kamp`
              : isCh41Fallback
                ? `${chapterLabel}: Çamurda Bıçaklı Düello`
                : isPost42Fallback
                  ? `${chapterLabel}: Boş Kütük ve Üç Gölge`
                  : `${chapterLabel}: Kamp Ateşinde Ağır Sessizlik`,
        timeOfDay: isCh44Fallback
          ? 'Akşamüstü'
          : isCh42Fallback
            ? 'Yağmurlu Gece Yarısı'
            : isCh41Fallback
              ? 'Yağmurlu Gece'
              : 'Akşamüstü',
        location: isEra1885Fallback
          ? 'Blackwater Güneybatı Sırtları · 1885 Kampı'
          : isCh42Fallback
            ? 'Sırt Üstü Kamp · Kırmızı Çamur ve Sönen Ateş'
            : isCh41Fallback
              ? 'Sırt Üstü Kamp · Sönmeye Yüz Tutan Ateş Çemberi'
              : 'Sırt Üstü Kamp · Ateş Başında',
        featuredMemberId: isCh44Fallback
          ? 'micah'
          : isEra1885Fallback
            ? 'caleb'
            : isCh42Fallback
              ? 'micah'
              : isCh41Fallback
                ? 'hosea'
                : 'dutch',
        pacing:
          isCh41Fallback || isCh42Fallback
            ? ('action' as const)
            : isCh44Fallback
              ? ('tense' as const)
              : ('balanced' as const),
        pacingLabel:
          isCh41Fallback || isCh42Fallback
            ? 'Uzun Aksiyon'
            : isCh44Fallback
              ? 'Gerilimli'
              : 'Dengeli',
        storyBeats: fallbackBeats,
        openingParagraphs: fallbackBeats
          .filter((b) => b.type === 'narration')
          .map((b) => b.text),
        dialogue: fallbackBeats
          .filter((b) => b.type === 'dialogue')
          .map((b) => ({ speaker: b.speaker!, line: b.line! })),
        promptQuestion: isCh44Fallback
          ? 'Üç yıllık ayrılmaz çekirdeğin yanında altı kişilik bu yeni kadroda Arthur olarak Blackwater planına nasıl yön verirsin?'
          : isCh42Fallback
            ? 'Hosea çamurun içinde acı içinde öldü ve geriye sadece üç kişi kaldık; yağmur cesedin üstüne yağarken şafağa kadar ne yaparsın?'
            : isCh41Fallback
              ? 'Micah ve Hosea kan içinde çamurda birbirini keserken ikisinden biri ölmek üzere — Dutch hâlâ sessizce izlerken ne yaparsın?'
              : 'Arthur olarak bu kampta hangi yolu seçersin?',
        choices: isCh42Fallback
          ? [
              {
                id: `${sceneId}-choice-0`,
                pathLabel: "Micah'ın Yolu" as const,
                label: '“Cesedi tepenin arkasına gömün, o kanlı defterini de ateşe atın. Artık kampta üç kişiyiz.”',
                sublabel: 'Moral -2 · Gizlilik +3 · Hazırlık +12',
                outcomeProse: 'Hosea’nın çamura düşmüş ıslak defterini sönmeye yüz tutan ateşin ortasına attım; Micah yanağındaki kanı silip başıyla onayladı. Artık kampta üç kişi kalmıştık.',
                journalLine: 'Hosea çamurda acı içinde öldü. Defterini ateşe atıp cesedini tepenin arkasına gömdük; artık çete üç kişi.',
                moraleDelta: -2,
                stealthDelta: 3,
                readinessDelta: 12,
              },
              {
                id: `${sceneId}-choice-1`,
                pathLabel: "Dutch'ın Yolu" as const,
                label: '“Hosea kendi sonunu çağırdı Dutch. Şimdi hayatta kalan üç kişiyle Blackwater’a odaklanacağız.”',
                sublabel: 'Moral +5 · Gizlilik +2 · Hazırlık +9',
                outcomeProse: 'Dutch donuk gözlerle cesede son kez baktı, Hosea’nın cep saatini cebine koydu ve başını salladı; şafakta üç kişi yola devam edecektik.',
                journalLine: 'Hosea’nın ölümünden sonra Dutch’ın yanında durup kalan üç kişiyle yola devam etmeye karar verdik.',
                moraleDelta: 5,
                stealthDelta: 2,
                readinessDelta: 9,
              },
              {
                id: `${sceneId}-choice-2`,
                pathLabel: "Hosea'nın Yolu" as const,
                label: '“Ölümünü seyrettik ama cesedini kurda kuşa bırakmayalım; eski günlerin hatırına mezarını derin kazın.”',
                sublabel: 'Moral -6 · Gizlilik +6 · Hazırlık +4',
                outcomeProse: 'Vagondaki küreği alıp çamların gerisindeki yumuşak toprağı kazdım ve eski günlerin hatırına Hosea’yı derin bir mezara gömdüm.',
                journalLine: 'Ölümünü seyretmiş olsak da Hosea’yı eski günlerin hatırına çamların arkasına derin bir mezara gömdüm.',
                moraleDelta: -6,
                stealthDelta: 6,
                readinessDelta: 4,
              },
              {
                id: `${sceneId}-choice-3`,
                pathLabel: 'Kendi İçgüdün' as const,
                label: '“Kimse kimseye nutuk atmasın; çamurdaki kanı örtün ve atları eyerleyin, gün doğmadan gidiyoruz.”',
                sublabel: 'Moral +1 · Gizlilik +5 · Hazırlık +10',
                outcomeProse: 'Yerdeki kanlı bıçakları yağmur birikintisinde yıkadım ve Hosea’nın üstünü çadır beziyle örtüp atların kolanlarını sıktım.',
                journalLine: 'Hosea’nın ölümünün ardından hiç duygu göstermeden kampı toplayıp şafak öncesi harekete hazırlandım.',
                moraleDelta: 1,
                stealthDelta: 5,
                readinessDelta: 10,
              },
            ]
          : isCh41Fallback
            ? [
                {
                  id: `${sceneId}-choice-0`,
                  pathLabel: "Hosea'nın Yolu" as const,
                  label: '“Bu bir düello değil cinayet! Micah’ın bileğini yakalayıp Hosea’yı bıçağın altından çek!”',
                  sublabel: 'Moral -5 · Gizlilik +7 · Hazırlık +4',
                  outcomeProse: 'Çamurun içinden fırlayıp Micah’ın bıçak tutan bileğini yakaladım ve onu kenara savurdum; Hosea omzundaki derin kesiyi tutarak ölümün eşiğinden döndü.',
                  journalLine: 'Bıçaklı düelloda Hosea tam ölecekken Micah’ın bileğini tutup ihtiyarı kurtardım.',
                  moraleDelta: -5,
                  stealthDelta: 7,
                  readinessDelta: 4,
                },
                {
                  id: `${sceneId}-choice-1`,
                  pathLabel: "Dutch'ın Yolu" as const,
                  label: '“Artık yeter! İkinizden biri ölmeden hemen şimdi bırakın şu bıçakları!”',
                  sublabel: 'Moral +8 · Gizlilik -3 · Hazırlık +6',
                  outcomeProse: 'Dutch’la göz göze geldikten sonra tam bıçak inerken havaya bir el ateş ettim; ikisi de kanlar içinde nefes nefese geri çekildi.',
                  journalLine: '41. bölümdeki bıçaklı düelloyu tam biri ölecekken havaya ateş ederek durdurdum.',
                  moraleDelta: 8,
                  stealthDelta: -3,
                  readinessDelta: 6,
                },
                {
                  id: `${sceneId}-choice-2`,
                  pathLabel: "Micah'ın Yolu" as const,
                  label: '“Kımıldama… Bırak Micah işini bitirsin, bu kamp artık bir ceset kaldırmadan düzelmez.”',
                  sublabel: 'Moral +2 · Gizlilik -4 · Hazırlık +12',
                  outcomeProse: 'Kıpırdamadan izlemeye devam ettim; Micah bıçağını Hosea’nın gırtlağına dayadığı son saniyede Dutch nihayet bağırarak durdurdu.',
                  journalLine: '41. bölümde Micah ile Hosea bıçaklı düelloda birbirini kesti; Dutch’la son saniyeye kadar izledik.',
                  moraleDelta: 2,
                  stealthDelta: -4,
                  readinessDelta: 12,
                },
                {
                  id: `${sceneId}-choice-3`,
                  pathLabel: 'Kendi İçgüdün' as const,
                  label: '“İkiniz de bıçakları çamura atın yoksa ilk kıpırdayanın bacağına ben sıkacağım!”',
                  sublabel: 'Moral +1 · Gizlilik +4 · Hazırlık +9',
                  outcomeProse: 'Tabancamı çekip namluyu aralarındaki çamura doğrulttum; ikisi de kan kaybederek donup kaldı.',
                  journalLine: 'Kanlı bıçaklı düellonun sonunda silahımı çekip ikisini de ölümün eşiğinde durdurdum.',
                  moraleDelta: 1,
                  stealthDelta: 4,
                  readinessDelta: 9,
                },
              ]
            : isEra1885Fallback
              ? [
                  {
                    id: `${sceneId}-choice-0`,
                    pathLabel: "Clara'nın Yolu" as const,
                    label: 'Clara’nın getirdiği telgraf saatlerini Caleb’ın kasa hesabıyla birleştirip sessizce haritaya dökelim.',
                    sublabel: 'Moral +5 · Gizlilik +9 · Hazırlık +10',
                    outcomeProse: 'Dutch ve Micah’la kısa bir bakışmadan sonra Clara’nın masaya serdiği şerif telgraf şifrelerini onayladım; Caleb de kronometresiyle tahsilat saatlerini işaretledi.',
                    journalLine: '1885 kadrosunda Clara’nın istihbaratı ve Caleb’ın hesabıyla sessiz bir plan kurduk.',
                    moraleDelta: 5,
                    stealthDelta: 9,
                    readinessDelta: 10,
                  },
                  {
                    id: `${sceneId}-choice-1`,
                    pathLabel: "Dutch'ın Yolu" as const,
                    label: 'Son üç yılda olduğu gibi direksiyon Dutch’ın elinde; ben ve Micah kanatları tutarız.',
                    sublabel: 'Moral +10 · Gizlilik +2 · Hazırlık +8',
                    outcomeProse: 'Dutch gülümseyip sandığın kapağına vurdu; üç yıllık sarsılmaz çekirdek iradesi yeni ortaklara kuralları bir kez daha hatırlattı.',
                    journalLine: 'Üç yıllık sarsılmaz bağımızla Dutch’ın liderliğini yeni ortaklara kabul ettirdik.',
                    moraleDelta: 10,
                    stealthDelta: 2,
                    readinessDelta: 8,
                  },
                  {
                    id: `${sceneId}-choice-2`,
                    pathLabel: "Micah'ın Yolu" as const,
                    label: 'Micah, Dutch ve ben merkeze ineriz, Silas sırtları süpürür, Caleb da arkamızdan kasayı patlatır.',
                    sublabel: 'Moral +4 · Gizlilik -6 · Hazırlık +13',
                    outcomeProse: 'Micah kahkahayı basıp omzumu sıvazladı, Dutch başıyla onayladı; üç yılın sertliği bütün kampı bir anda hareketlendirdi.',
                    journalLine: 'Micah ve Dutch’la üç yıldır yaptığımız gibi en sert ve doğrudan baskın düzenini kurdum.',
                    moraleDelta: 4,
                    stealthDelta: -6,
                    readinessDelta: 13,
                  },
                  {
                    id: `${sceneId}-choice-3`,
                    pathLabel: 'Kendi İçgüdün' as const,
                    label: 'Herkesin pay defterini yazalım; eski üçlünün hakkı sabit, yeni gelenler çıkardığı iş kadar alır.',
                    sublabel: 'Moral +6 · Gizlilik +5 · Hazırlık +9',
                    outcomeProse: 'Dutch ve Micah başlarıyla gülümseyerek onayladı; Caleb, Clara ve Silas’ın pay oranlarını tek tek deftere geçirdim.',
                    journalLine: 'Altı kişilik ekibi pay defteri ve çekirdek üçlü düzeniyle sıraya soktum.',
                    moraleDelta: 6,
                    stealthDelta: 5,
                    readinessDelta: 9,
                  },
                ]
              : [
                {
                  id: `${sceneId}-choice-0`,
                  pathLabel: "Hosea'nın Yolu" as const,
                  label: isPost42Fallback
                    ? 'Ateşi küllendirip gece nöbetini eskisinden de sessiz ve temkinli tutalım.'
                    : 'Ateşi söndürüp gece nöbetini sessizce yeniden düzenleyelim.',
                  sublabel: 'Moral +4 · Gizlilik +9 · Hazırlık +5',
                  outcomeProse: isPost42Fallback
                    ? 'Kamp ateşini küllendirdik ve üç kişi arasında nöbet saatlerini sessizce bölüştük.'
                    : 'Hosea’nın uyarısına uyarak kamp ateşini küllendirdik ve nöbet saatlerini sessizce paylaştırdık.',
                  journalLine: 'Kampta gürültüyü azaltıp nöbet düzenini yeniledik.',
                  moraleDelta: 4,
                  stealthDelta: 9,
                  readinessDelta: 5,
                },
                {
                  id: `${sceneId}-choice-1`,
                  pathLabel: "Dutch'ın Yolu" as const,
                  label: 'Kampı toparlayıp ateşin başında yarınki erzak planını kuralım.',
                  sublabel: 'Moral +8 · Gizlilik +2 · Hazırlık +5',
                  outcomeProse: 'Dutch kalanları ateşin etrafında topladı ve erzak ile at ihtiyaçlarını netleştirdik.',
                  journalLine: 'Dutch ile kamp düzenini ve erzak planını tazeledik.',
                  moraleDelta: 8,
                  stealthDelta: 2,
                  readinessDelta: 5,
                },
                {
                  id: `${sceneId}-choice-2`,
                  pathLabel: "Micah'ın Yolu" as const,
                  label: 'Bu kampta oturup beklemekten bıktım; kasaba yoluna kendimiz inelim.',
                  sublabel: 'Moral -2 · Gizlilik -4 · Hazırlık +10',
                  outcomeProse: 'Micah başıyla onaylayıp eyerini sıktı; kamptaki sıkıntı yerini sert bir hazırlığa bıraktı.',
                  journalLine: 'Micah ile kampta beklemek yerine kasaba yoluna inmeye hazırlandık.',
                  moraleDelta: -2,
                  stealthDelta: -4,
                  readinessDelta: 10,
                },
                {
                  id: `${sceneId}-choice-3`,
                  pathLabel: 'Kendi İçgüdün' as const,
                  label: 'Atları tımarlayıp erzak çuvallarını tek başıma kontrol edeyim.',
                  sublabel: 'Moral +5 · Gizlilik +6 · Hazırlık +6',
                  outcomeProse: 'Kimseye karışmadan atların nallarını ve eyer kayışlarını kontrol ettim.',
                  journalLine: 'Kampta atları ve erzak çuvallarını elden geçirdim.',
                  moraleDelta: 5,
                  stealthDelta: 6,
                  readinessDelta: 6,
                },
              ],
      };
      res.json(fallbackPayload);
      return;
    }
    const { status, message } = getApiErrorMessage(err);
    if (status === 429) {
      console.warn('[/api/story/continue] rate limited (429): all candidate models exhausted.');
    } else {
      console.error('[/api/story/continue] error:', err);
    }
    res.status(status).json({ error: message });
  }
});

app.post('/api/story/tts', async (req: Request, res: Response) => {
  try {
    const body = req.body as Record<string, unknown>;
    const rawText = safeStr(body.text, 1800);
    const speaker = safeStr(body.speaker, 80);

    if (!rawText) {
      res.status(400).json({ error: 'Seslendirilecek metin boş.' });
      return;
    }

    const cleanText = rawText.replace(/[“”]/g, '').trim();
    const roleKey = resolveVoiceRole(speaker);
    const profile = CHARACTER_VOICE_PROFILES[roleKey];
    const cacheKey = `${roleKey}::v2::${cleanText}`;

    const cached = ttsCache.get(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    const resultPayload = await withInflightDedup(`tts:${cacheKey}`, async () => {
      const now = Date.now();
      const activeModels = TTS_MODEL_CANDIDATES.filter(
        (m) => (modelCooldownUntil.get(m) ?? 0) <= now,
      );
      if (activeModels.length === 0) {
        const earliestExpiry = Math.min(
          ...TTS_MODEL_CANDIDATES.map((m) => modelCooldownUntil.get(m) ?? now),
        );
        const waitMinutes = Math.max(1, Math.ceil((earliestExpiry - now) / 60000));
        throw new Error(
          `RESOURCE_EXHAUSTED (429): TTS models on cooldown. Retry in ${waitMinutes}m.`,
        );
      }

      let lastErr: unknown;
      for (const model of activeModels) {
        try {
          const isMultiSpeakerModel = model === 'gemini-3.8-flash-tts';
          const speakerName =
            roleKey === 'arthur_narrator'
              ? 'Arthur'
              : roleKey === 'dutch'
                ? 'Dutch'
                : roleKey === 'hosea'
                  ? 'Hosea'
                  : roleKey === 'micah'
                    ? 'Micah'
                    : roleKey === 'caleb'
                      ? 'Caleb'
                      : roleKey === 'clara'
                        ? 'Clara'
                        : roleKey === 'silas'
                          ? 'Silas'
                          : 'Outsider';

          const inputPayload = isMultiSpeakerModel
            ? [
                {
                  type: 'text' as const,
                  text: `${speakerName}: ${cleanText}`,
                  annotations: [
                    {
                      type: 'speech_metadata',
                      speaker: speakerName,
                      style: profile.style,
                    },
                  ],
                },
              ]
            : [
                {
                  type: 'text' as const,
                  text: cleanText,
                  annotations: [
                    {
                      type: 'speech_metadata',
                      style: profile.style,
                    },
                  ],
                },
              ];

          const speechConfig = isMultiSpeakerModel
            ? {
                speakers: [
                  { speaker: 'Arthur', voice: 'Puck' as const },
                  { speaker: 'Dutch', voice: 'Charon' as const },
                  { speaker: 'Hosea', voice: 'Charon' as const },
                  { speaker: 'Micah', voice: 'Fenrir' as const },
                  { speaker: 'Caleb', voice: 'Charon' as const },
                  { speaker: 'Clara', voice: 'Kore' as const },
                  { speaker: 'Silas', voice: 'Fenrir' as const },
                  { speaker: 'Outsider', voice: 'Fenrir' as const },
                ],
              }
            : [
                {
                  language: 'tr-TR',
                  voice: profile.voice,
                },
              ];

          const interaction = await audioAi.interactions.create({
            model,
            input: inputPayload as any,
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: speechConfig as any,
            },
            store: false,
          });

          const audio = interaction.output_audio;
          if (!audio?.data) {
            throw new Error('Ses verisi üretilemedi.');
          }

          if (modelCooldownUntil.has(model)) {
            modelCooldownUntil.delete(model);
          }

          const payload = {
            audioBase64: audio.data,
            mimeType: audio.mime_type || 'audio/wav',
            playbackRate: profile.playbackRate,
            roleKey,
            acousticProfile: profile.acousticProfile,
          };

          if (ttsCache.size >= 200) {
            const firstKey = ttsCache.keys().next().value;
            if (firstKey) ttsCache.delete(firstKey);
          }
          ttsCache.set(cacheKey, payload);
          return payload;
        } catch (err) {
          lastErr = err;
          if (isAuthError(err)) throw err;
          if (isRateLimitError(err)) {
            const cooldownMs = getCooldownDurationMs(err);
            modelCooldownUntil.set(model, Date.now() + cooldownMs);
            console.warn(`[gemini-tts] ${model} rate limited (429); trying next.`);
            continue;
          }
          if (isModelUnavailableError(err)) {
            console.warn(`[gemini-tts] ${model} unavailable; trying next.`);
            continue;
          }
          throw err;
        }
      }

      throw lastErr ?? new Error('Seslendirme şu anda oluşturulamadı.');
    });

    res.json(resultPayload);
  } catch (err) {
    const { status, message } = getApiErrorMessage(err);
    if (status === 429) {
      console.warn('[/api/story/tts] rate limited (429): TTS quota reached.');
      const now = Date.now();
      const earliest = Math.min(
        ...TTS_MODEL_CANDIDATES.map((m) => modelCooldownUntil.get(m) ?? now),
      );
      const retryAfterMs = Math.max(30_000, Math.min(earliest - now, 120_000));
      res.status(status).json({ error: message, retryAfterMs });
      return;
    } else {
      console.error('[/api/story/tts] error:', err);
    }
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build bulunamadı.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Van der Linde 1882 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
