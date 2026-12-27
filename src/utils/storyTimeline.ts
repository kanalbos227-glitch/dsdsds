/**
 * Van der Linde 1882 - Hikaye Zaman Çizgisi Motoru
 * Başlangıç: 14 Ekim 1882 (Sırttaki İlk Kamp)
 *
 * Her bölüm 1 gün atlamaz! Bölümler olay ve sahne akışına (timeOfDay ve hikaye
 * örgüsüne) göre doğal bir şekilde ilerler. Aynı gece veya aynı günün farklı
 * saatlerinde (öğle, gün batımı, gece) geçen bölümler aynı gün içinde kalır;
 * zaman şafağa/sabaha döndüğünde veya anlatıda gün geçtiğinde gün ilerler.
 */

import { StoryScene } from '../types/story';

export function parseTimeOfDayPhase(timeStr: string): number {
  const s = (timeStr || '').toLowerCase().trim();
  if (s.includes('şafak') || s.includes('seher') || s.includes('tan')) return 1; // Şafak
  if (s.includes('sabah') || s.includes('kuşluk')) return 2; // Sabah
  if (s.includes('öğle') || s.includes('öğlen')) return 3; // Öğle
  if (s.includes('ikindi')) return 4; // İkindi
  if (s.includes('batım') || s.includes('alaca') || s.includes('günbatım')) return 5; // Gün Batımı / Alacakaranlık
  if (s.includes('akşam')) return 6; // Akşam
  if (s.includes('gece') || s.includes('yarı')) return 7; // Gece / Gece Yarısı
  return 3;
}

export function formatCalendarDate(dayOffset: number): string {
  const startDay = 14; // 14 Ekim 1882
  const octDay = startDay + dayOffset;
  const currentDayNumber = dayOffset + 1;

  if (octDay <= 31) {
    return `${octDay} Ekim 1882 · ${currentDayNumber}. Gün`;
  }
  const novDay = octDay - 31;
  if (novDay <= 30) {
    return `${novDay} Kasım 1882 · ${currentDayNumber}. Gün`;
  }
  const decDay = novDay - 30;
  return `${decDay} Aralık 1882 · ${currentDayNumber}. Gün`;
}

export function formatCalendarDate1885(eraDayOffset: number): string {
  const startDay = 19; // 19 Ağustos 1885 (Ekim 1882'den ~2 yıl 10 ay sonra)
  const augDay = startDay + eraDayOffset;
  const dayNumber = eraDayOffset + 1;

  if (augDay <= 31) {
    return `${augDay} Ağustos 1885 · Yeni Dönem ${dayNumber}. Gün`;
  }
  const sepDay = augDay - 31;
  if (sepDay <= 30) {
    return `${sepDay} Eylül 1885 · Yeni Dönem ${dayNumber}. Gün`;
  }
  const octDay = sepDay - 30;
  if (octDay <= 31) {
    return `${octDay} Ekim 1885 · Yeni Dönem ${dayNumber}. Gün`;
  }
  const novDay = octDay - 31;
  return `${novDay} Kasım 1885 · Yeni Dönem ${dayNumber}. Gün`;
}

export function isChapter44TimeJumpScene(scene: StoryScene, idx: number): boolean {
  if (idx >= 43) return true;
  if (scene.id === 'scene-44-three-years-later') return true;
  if (/\bBölüm\s*(?:4[4-9]|[5-9]\d)\b/i.test(scene.chapterNumber || '')) return true;
  if ((scene.dateLabel || '').includes('1885')) return true;
  return false;
}

export function hasReached1885Era(scenes: StoryScene[]): boolean {
  return (
    scenes.length >= 44 ||
    scenes.some((scene, idx) => isChapter44TimeJumpScene(scene, idx))
  );
}

/**
 * Verilen sahne listesindeki her bölüm için hikayenin doğal akışına uygun
 * gerçekçi tarih etiketini hesaplar (Bölüm 44'te Ağustos 1885'e atlar).
 */
export function computeStoryTimeline(scenes: StoryScene[]): string[] {
  let dayOffset = 0;
  let era1885Offset = 0;
  let in1885Era = false;
  let lastPhase = 5; // Bölüm 1 Alacakaranlık (phase 5) ile başlar

  return scenes.map((scene, idx) => {
    const phase = parseTimeOfDayPhase(scene.timeOfDay || '');
    const starts1885Now =
      !in1885Era &&
      (idx === 43 ||
        scene.id === 'scene-44-three-years-later' ||
        /\bBölüm\s*44\b/i.test(scene.chapterNumber || ''));

    if (idx === 0) {
      dayOffset = 0;
      lastPhase = phase;
    } else if (starts1885Now) {
      in1885Era = true;
      era1885Offset = 0;
      lastPhase = phase;
    } else {
      const text = [
        scene.title || '',
        ...(scene.openingParagraphs || []),
        ...(scene.storyBeats?.map((b) => (b.type === 'narration' ? b.text : '')) || []),
      ]
        .join(' ')
        .toLowerCase();

      let step = 0;
      if (text.includes('üç gün sonra') || text.includes('3 gün sonra')) {
        step = 3;
      } else if (
        text.includes('iki gün sonra') ||
        text.includes('2 gün sonra') ||
        text.includes('iki gün boyunca')
      ) {
        step = 2;
      } else if (
        text.includes('ertesi gün') ||
        text.includes('ertesi sabah') ||
        text.includes('birkaç gün sonra')
      ) {
        step = 1;
      } else if (phase < lastPhase) {
        step = 1;
      } else if (phase === 7 && lastPhase === 7 && idx > 1) {
        step = 1;
      }

      if (in1885Era) {
        era1885Offset += step;
      } else {
        dayOffset += step;
      }

      lastPhase = phase;
    }

    return in1885Era
      ? formatCalendarDate1885(era1885Offset)
      : formatCalendarDate(dayOffset);
  });
}

/**
 * Belirli bir sahne ve indeksi için geçerli hikaye tarihini döndürür.
 */
export function getSceneStoryDate(
  sceneIndex: number,
  allScenes: StoryScene[]
): string {
  if (sceneIndex < 0) return formatCalendarDate(0);
  const timeline = computeStoryTimeline(allScenes.slice(0, sceneIndex + 1));
  return timeline[sceneIndex] || formatCalendarDate(0);
}
