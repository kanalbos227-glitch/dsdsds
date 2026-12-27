import { useState } from 'react';
import { getMemberById, getMemberDisplayAge, getRoleById } from '../data/campData';
import { MemberId } from '../types/story';
import { MemberThoughtsProfile } from '../utils/relations';

interface GangThoughtsBoardProps {
  profiles: MemberThoughtsProfile[];
  initialSpeakerId?: MemberId;
  compact?: boolean;
}

export function GangThoughtsBoard({
  profiles,
  initialSpeakerId = 'arthur',
  compact = false,
}: GangThoughtsBoardProps) {
  const [viewMode, setViewMode] = useState<'single' | 'matrix'>('single');
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<MemberId>(initialSpeakerId);

  const activeProfile =
    profiles.find((p) => p.member.id === selectedSpeakerId) ?? profiles[0];

  if (!activeProfile) return null;

  const episodeContext = activeProfile.episodeContext;
  const hoseaDeceased = Boolean(episodeContext?.hoseaDeceased);
  const era1885Reached = Boolean(episodeContext?.era1885Reached);
  const matrixColsLabel = `${profiles.length}×${Math.max(1, profiles.length - 1)}`;

  return (
    <div className="space-y-6">
      {/* Header and View Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--t-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[var(--t-highlight)]">
              Çete İçi Görüş Defteri · Canlı Kamp Nabzı · {era1885Reached ? '1885' : '1882'}
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--t-text-soft)]">
            Her çete üyesinin hem sana (Arthur) hem de diğer yoldaşlarına karşı son olaylara dayalı güncel düşüncesi.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Görünüm modu"
          className="inline-flex items-center gap-1 bg-[var(--t-bg)] p-1 border border-[var(--t-border)] shrink-0 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'single'}
            onClick={() => setViewMode('single')}
            className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'single'
                ? 'bg-[var(--t-accent)] text-[var(--t-accent-text)]'
                : 'text-[var(--t-text-soft)] hover:text-[var(--t-text)] hover:bg-[var(--t-surface-hover)]'
            }`}
          >
            Kişi Seçerek Bak
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'matrix'}
            onClick={() => setViewMode('matrix')}
            className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'matrix'
                ? 'bg-[var(--t-accent)] text-[var(--t-accent-text)]'
                : 'text-[var(--t-text-soft)] hover:text-[var(--t-text)] hover:bg-[var(--t-surface-hover)]'
            }`}
          >
            Hepsini Bir Arada Gör ({matrixColsLabel})
          </button>
        </div>
      </div>

      {/* Episode Context Banner */}
      {episodeContext && (
        <div className="border border-[var(--t-border-strong)] bg-gradient-to-r from-[var(--t-surface)] via-[var(--t-bg-alt)] to-[var(--t-bg)] p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--t-border)]/60 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-mono tracking-wider uppercase font-semibold bg-[var(--t-highlight)]/15 text-[var(--t-highlight)] border border-[var(--t-highlight)]/40">
                Düşüncelerin Kaynağı
              </span>
              <span className="font-mono text-xs font-bold text-[var(--t-text)]">
                {episodeContext.chapterNumber} · {episodeContext.title}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[var(--t-muted)]">
              <span className="px-2 py-0.5 bg-[var(--t-bg)] border border-[var(--t-border)]">
                📍 {episodeContext.location}
              </span>
              <span className="px-2 py-0.5 bg-[var(--t-bg)] border border-[var(--t-border)] text-[var(--t-highlight)] font-semibold">
                ⚡ {episodeContext.chosenPathLabel}
              </span>
            </div>
          </div>
          <p className="text-xs text-[var(--t-text-soft)] italic leading-relaxed">
            “{episodeContext.summary}”
          </p>
        </div>
      )}

      {viewMode === 'single' ? (
        <div className="space-y-6">
          {/* Character selection tab bar */}
          <div
            role="tablist"
            aria-label="Düşüncesi gösterilen çete üyesi"
            className={`grid grid-cols-2 ${
              profiles.length > 4 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
            } gap-2`}
          >
            {profiles.map((profile) => {
              const isSelected = profile.member.id === activeProfile.member.id;
              const isPlayer = profile.member.id === 'arthur';
              const isDeceased = Boolean(hoseaDeceased && profile.member.id === 'hosea');
              const hasFeud = profile.thoughts.some((t) => t.feudWarning || t.score < 10);
              const memberAge = getMemberDisplayAge(profile.member, era1885Reached);

              return (
                <button
                  key={profile.member.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSpeakerId(profile.member.id)}
                  className={`relative flex items-center gap-2.5 p-2.5 border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--t-highlight)] bg-[var(--t-surface-hover)]'
                      : 'border-[var(--t-border)] bg-[var(--t-surface)] hover:border-[var(--t-border-strong)]'
                  }`}
                >
                  <img
                    src={profile.member.portraitUrl}
                    alt={profile.member.name}
                    referrerPolicy="no-referrer"
                    className={`h-9 w-9 object-cover object-top border border-[var(--t-border-strong)] shrink-0 ${
                      isDeceased ? 'grayscale opacity-70' : ''
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[var(--t-text)] truncate">
                      {profile.member.name.split(' ')[0]}
                      {isPlayer ? ' (Sen)' : isDeceased ? ' †' : ''}
                    </p>
                    <p
                      className={`font-mono text-[10px] tabular-nums truncate ${
                        isDeceased ? 'text-red-400' : 'text-[var(--t-muted)]'
                      }`}
                    >
                      {isDeceased
                        ? '† Öldü (Bölüm 42)'
                        : `${memberAge} yaş · ${getRoleById(profile.roleId).title}`}
                    </p>
                  </div>
                  {hasFeud && (
                    <span
                      title="Bu üyenin açık atışması / çatışması var"
                      className="font-mono text-[10px] text-red-400 shrink-0"
                    >
                      !
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Profile Thought Cards */}
          <div className="border border-[var(--t-border)] bg-[var(--t-bg-alt)] p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--t-border)] pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeProfile.member.portraitUrl}
                  alt={activeProfile.member.name}
                  referrerPolicy="no-referrer"
                  className={`h-12 w-12 object-cover object-top border border-[var(--t-border-strong)] shrink-0 ${
                    hoseaDeceased && activeProfile.member.id === 'hosea'
                      ? 'grayscale opacity-75'
                      : ''
                  }`}
                />
                <div>
                  <h3 className="font-display text-lg text-[var(--t-text)]">
                    {activeProfile.member.name}
                    {activeProfile.member.id === 'arthur'
                      ? ' · Senin Karakterin'
                      : hoseaDeceased && activeProfile.member.id === 'hosea'
                        ? ' · † Öldü (Bölüm 42)'
                        : ''}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--t-muted)] tabular-nums">
                    {hoseaDeceased && activeProfile.member.id === 'hosea'
                      ? `${activeProfile.member.age1882} yaşında · 25 Ekim 1882’de kampta öldü`
                      : `${getMemberDisplayAge(activeProfile.member, era1885Reached)} yaşında · ${getRoleById(activeProfile.roleId).title}`}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-[var(--t-highlight)]">
                {activeProfile.member.id === 'arthur'
                  ? 'Arthur’un diğerlerine son olaylar sonrası bakışı'
                  : hoseaDeceased && activeProfile.member.id === 'hosea'
                    ? 'Ölümünden önceki son nefesi ve çete hafızası'
                    : 'Sana (Arthur) ve diğerlerine son olaylar sonrası bakışı'}
              </span>
            </div>

            <div className="space-y-4">
              {activeProfile.thoughts.map((item) => {
                const target = getMemberById(item.targetId);
                const isFeud = item.feudWarning || item.score < 10;
                const isOverHundred = item.score > 100;
                const barPct = Math.min(100, Math.round((item.score / 150) * 100));

                return (
                  <div
                    key={item.targetId}
                    className={`p-4 border transition-colors space-y-3 ${
                      isFeud
                        ? 'border-red-700/70 bg-gradient-to-br from-red-950/25 to-[var(--t-bg)]'
                        : isOverHundred
                          ? 'border-amber-600/40 bg-gradient-to-br from-amber-950/15 to-[var(--t-bg)]'
                          : 'border-[var(--t-border)] bg-[var(--t-surface)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={target.portraitUrl}
                          alt={target.name}
                          referrerPolicy="no-referrer"
                          className={`h-9 w-9 object-cover object-top border shrink-0 ${
                            isFeud
                              ? 'border-red-500/80 ring-1 ring-red-500/40'
                              : 'border-[var(--t-border-strong)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--t-text)] truncate">
                            {target.name}
                            {item.targetIsPlayer
                              ? ' · Sana Karşı (Arthur)'
                              : hoseaDeceased && target.id === 'hosea'
                                ? ' · † Öldü (Bölüm 42)'
                                : ''}
                          </p>
                          <p className="font-mono text-[11px] text-[var(--t-muted)] tabular-nums">
                            {getMemberDisplayAge(target, era1885Reached)} yaş · {item.statusLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isFeud ? (
                          <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-red-950/80 text-red-300 border border-red-600/60 uppercase tracking-wider">
                            ⚠️ Acımasız Düşmanlık (Atışma) · %{item.score}
                          </span>
                        ) : isOverHundred ? (
                          <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-amber-950/60 text-amber-300 border border-amber-600/50 uppercase tracking-wider">
                            ★ {item.statusLabel} · %{item.score}
                          </span>
                        ) : (
                          <span className="font-mono text-xs tabular-nums text-[var(--t-text-soft)]">
                            %{item.score} / %150
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-1.5 w-full bg-[var(--t-border)] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isFeud
                            ? 'bg-red-600'
                            : item.score < 40
                              ? 'bg-[var(--t-accent)]'
                              : 'bg-[var(--t-highlight)]'
                        }`}
                        style={{ width: `${barPct}%` }}
                      />
                      <span
                        aria-hidden="true"
                        title="%100 sınırı"
                        className="absolute top-0 bottom-0 left-[66.67%] w-px bg-[var(--t-bg)]/80"
                      />
                    </div>

                    {/* Dialogue quote */}
                    <div
                      className={`pl-3 border-l-2 ${
                        isFeud
                          ? 'border-red-600 text-red-100'
                          : isOverHundred
                            ? 'border-amber-500/70 text-amber-50/90'
                            : 'border-[var(--t-border-strong)] text-[var(--t-text)]'
                      }`}
                    >
                      <p className="text-sm leading-relaxed font-serif">
                        “{item.thought}”
                      </p>
                    </div>

                    {item.roleNote && (
                      <p className="font-mono text-[11px] text-[var(--t-muted)] pt-1">
                        Rol etkisi: {item.roleNote}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Matrix View (4x3 all profiles) */
        <div className={`grid grid-cols-1 ${compact ? 'gap-5' : 'lg:grid-cols-2 gap-6'}`}>
          {profiles.map((profile) => {
            const isPlayer = profile.member.id === 'arthur';
            return (
              <div
                key={profile.member.id}
                className="border border-[var(--t-border)] bg-[var(--t-bg-alt)] p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[var(--t-border)] pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={profile.member.portraitUrl}
                      alt={profile.member.name}
                      referrerPolicy="no-referrer"
                      className={`h-10 w-10 object-cover object-top border border-[var(--t-border-strong)] shrink-0 ${
                        hoseaDeceased && profile.member.id === 'hosea' ? 'grayscale opacity-70' : ''
                      }`}
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-base text-[var(--t-text)] truncate">
                        {profile.member.name}
                        {isPlayer
                          ? ' (Sen)'
                          : hoseaDeceased && profile.member.id === 'hosea'
                            ? ' · † Öldü'
                            : ''}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--t-muted)] tabular-nums truncate">
                        {hoseaDeceased && profile.member.id === 'hosea'
                          ? '† Bölüm 42’de kampta öldü'
                          : `${getMemberDisplayAge(profile.member, era1885Reached)} yaş · ${getRoleById(profile.roleId).title}`}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {profile.thoughts.map((item) => {
                    const target = getMemberById(item.targetId);
                    const isFeud = item.feudWarning || item.score < 10;
                    const isOverHundred = item.score > 100;

                    return (
                      <div
                        key={item.targetId}
                        className={`p-3 border space-y-2 ${
                          isFeud
                            ? 'border-red-800/60 bg-red-950/20'
                            : isOverHundred
                              ? 'border-amber-600/30 bg-amber-950/10'
                              : 'border-[var(--t-border)]/60 bg-[var(--t-surface)]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[var(--t-text)]">
                            → {target.name.split(' ')[0]}
                            {item.targetIsPlayer ? ' (Sana Karşı)' : ''}
                          </span>
                          <span
                            className={`font-mono text-[11px] tabular-nums shrink-0 ${
                              isFeud
                                ? 'text-red-400 font-bold'
                                : isOverHundred
                                  ? 'text-amber-300 font-semibold'
                                  : 'text-[var(--t-muted)]'
                            }`}
                          >
                            %{item.score} · {item.statusLabel}
                          </span>
                        </div>
                        <p
                          className={`text-xs leading-relaxed font-serif pl-2 border-l-2 ${
                            isFeud
                              ? 'border-red-600 text-red-200'
                              : isOverHundred
                                ? 'border-amber-500/60 text-amber-100'
                                : 'border-[var(--t-border)] text-[var(--t-text-soft)]'
                          }`}
                        >
                          “{item.thought}”
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
