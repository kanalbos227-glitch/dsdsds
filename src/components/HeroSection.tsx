import { useState } from 'react';
import { HERO_CAMP_IMAGE } from '../data/campData';

interface HeroSectionProps {
  completedScenesCount: number;
  totalScenesCount: number;
  charterLocked: boolean;
  hoseaDeceased?: boolean;
  era1885Reached?: boolean;
}

export function HeroSection({
  completedScenesCount,
  totalScenesCount,
  charterLocked,
  hoseaDeceased = false,
  era1885Reached = false,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="ust" className="relative border-b border-[var(--t-border)]">
      <div className="relative min-h-[540px] lg:min-h-[600px] w-full overflow-hidden flex items-end">
        {!imgFailed ? (
          <img
            src={HERO_CAMP_IMAGE}
            alt="Blackwater sırtındaki Dutch van der Linde kamp ateşi"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#2B2018] via-[#1B1512] to-[#12100E]"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/60 to-[#12100E]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/85 via-[#12100E]/35 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-28">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.08em] text-[#C49A52] mb-4">
              {era1885Reached
                ? '19 Ağustos 1885 · Blackwater Güneybatı Sırtları · 3 Yıl Sonra'
                : '14 Ekim 1882 · Büyük Ova Sırtları · Dinlenme Aşaması'}
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-semibold leading-[1.08] tracking-[0.02em] text-[#EFE9DE]">
              {era1885Reached
                ? '1885 Kampı: Yeni Kanlar ve Soğuk Paylar'
                : 'Blackwater Öncesi: İlk Dörtlü ve Genç Arthur'}
            </h1>
            <p className="mt-5 text-[17px] leading-[1.7] text-[#D9D0C3] max-w-[62ch]">
              {era1885Reached
                ? 'Yıl 1885. Hosea’nın yağmur altında öldüğü gecenin üstünden neredeyse üç yıl geçti. Yirmi iki yaşındaki Arthur Morgan, otuzundaki Dutch ve yirmi beşindeki Micah’ın yanına artık üç çıkar odaklı yeni ortak katıldı.'
                : 'Yıl 1882. Red Dead Redemption 2 olaylarından tam on yedi yıl önce, henüz on dokuz yaşındaki Arthur Morgan’ın gözünden Dutch van der Linde çetesinin kuruluş kampı. İlk büyük Blackwater soygunu şimdilik beklemede; ateşin başında önce herkesin rolünü belirleme vakti.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#hikaye"
                className="inline-flex items-center justify-center bg-[var(--t-accent)] px-6 py-3 text-sm font-medium tracking-[0.03em] text-[var(--t-accent-text)] hover:bg-[var(--t-accent-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                Hikayeye Başla
              </a>
              <a
                href="#rol-dagilimi"
                className="text-sm text-[#EFE9DE] underline underline-offset-4 decoration-[#C49A52]/70 hover:decoration-[#C49A52] transition-colors whitespace-nowrap shrink-0"
              >
                Kamp Rollerini Belirle
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--t-bg-alt)] border-t border-[var(--t-border)]">
        <div className="mx-auto max-w-6xl px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="border-t border-[var(--t-border-strong)] pt-3 lg:border-t-0 lg:pt-0">
            <p className="font-mono text-xs text-[var(--t-muted)]">Zaman Dilimi</p>
            <p className="mt-1 font-display text-xl text-[var(--t-text)] tabular-nums">
              {era1885Reached ? '1885' : '1882'}
            </p>
            <p className="mt-0.5 text-xs text-[var(--t-text-soft)]">
              {era1885Reached ? '1899 yılından 14 yıl önce · +3 yıl' : '1899 yılından 17 yıl önce'}
            </p>
          </div>
          <div className="border-t border-[var(--t-border-strong)] pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8">
            <p className="font-mono text-xs text-[var(--t-muted)]">Çete Mevcudu</p>
            <p className="mt-1 font-display text-xl text-[var(--t-text)] tabular-nums">
              {era1885Reached ? '6 Kişi' : hoseaDeceased ? '3 Kişi' : '4 Kişi'}
            </p>
            <p className="mt-0.5 text-xs text-[var(--t-text-soft)]">
              {era1885Reached
                ? 'Arthur, Dutch, Micah, Caleb, Clara, Silas'
                : hoseaDeceased
                  ? 'Arthur, Dutch, Micah · Hosea öldü'
                  : 'Arthur, Dutch, Hosea, Micah'}
            </p>
          </div>
          <div className="border-t border-[var(--t-border-strong)] pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8">
            <p className="font-mono text-xs text-[var(--t-muted)]">Hikaye İlerlemesi</p>
            <p className="mt-1 font-display text-xl text-[var(--t-text)] tabular-nums">
              {completedScenesCount} / {totalScenesCount} Bölüm
            </p>
            <p className="mt-0.5 text-xs text-[var(--t-text-soft)]">Kararlar günlüğe kaydedilir</p>
          </div>
          <div className="border-t border-[var(--t-border-strong)] pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8">
            <p className="font-mono text-xs text-[var(--t-muted)]">Blackwater Planı</p>
            <p className="mt-1 font-display text-xl text-[var(--t-text)]">
              {charterLocked ? 'Roller Hazır' : 'Dinlenmede'}
            </p>
            <p className="mt-0.5 text-xs text-[var(--t-text-soft)]">
              {charterLocked ? 'Sessiz hazırlık aşamasında' : 'İlk büyük soygun beklemede'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
