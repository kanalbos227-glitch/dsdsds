import { useState } from 'react';
import { X } from 'lucide-react';
import {
  getMemberById,
  getMemberDisplayAge,
  getRoleById,
  getVisibleChronology,
  getVisibleMembers,
} from '../data/campData';
import { GangMember, MemberId, RoleAssignment } from '../types/story';
import { MemberThoughtsProfile } from '../utils/relations';

interface GangRosterSectionProps {
  assignments: Record<MemberId, RoleAssignment>;
  thoughtProfiles: MemberThoughtsProfile[];
  onOpenThoughts: () => void;
  hoseaDeceased?: boolean;
  era1885Reached?: boolean;
}

function PortraitImage({
  member,
  displayAge,
  eraYear,
  className,
}: {
  member: GangMember;
  displayAge: number;
  eraYear: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-b from-[#2A221D] to-[#171411] text-center p-4 ${className}`}
      >
        <span className="font-display text-2xl text-[#EFE9DE]">{member.name.charAt(0)}</span>
        <span className="mt-1 font-mono text-xs text-[#B5AA9C] tabular-nums">
          {displayAge} yaş
        </span>
      </div>
    );
  }

  return (
    <img
      src={member.portraitUrl}
      alt={`${member.name} — ${eraYear} yılında ${displayAge} yaşında`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${member.portraitCropClass ?? ''}`}
    />
  );
}

export function GangRosterSection({
  assignments,
  thoughtProfiles,
  onOpenThoughts,
  hoseaDeceased = false,
  era1885Reached = false,
}: GangRosterSectionProps) {
  const [activeMember, setActiveMember] = useState<GangMember | null>(null);
  const [historyTab, setHistoryTab] = useState<'origins' | 'chronology'>('origins');
  const activeThoughtsProfile = activeMember
    ? thoughtProfiles.find((p) => p.member.id === activeMember.id) ?? null
    : null;

  const rawVisibleMembers = getVisibleMembers(era1885Reached);
  const visibleMembers = era1885Reached && hoseaDeceased
    ? [
        ...rawVisibleMembers.filter((m) => m.id !== 'hosea'),
        ...rawVisibleMembers.filter((m) => m.id === 'hosea'),
      ]
    : rawVisibleMembers;
  const visibleChronology = getVisibleChronology(era1885Reached);
  const eraYear = era1885Reached ? '1885' : '1882';

  return (
    <section id="kamptakiler" className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[var(--t-border)] pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.06em] text-[var(--t-highlight)]">
              {era1885Reached
                ? '1885 Çete Kayıtları · +3 Yıl Sonra · 6 Yaşayan Ortak'
                : '1882 Çete Kayıtları · RDR2 Yaşları − 17 Yıl'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--t-text)]">
              {era1885Reached
                ? '1885 Kampındaki Altı Ortak (ve Hosea Anısı)'
                : hoseaDeceased
                  ? 'Ateşin Başındaki Üç Kişi · Hosea Matthews Kaybı'
                  : 'Ateşin Başındaki Dört Kişi'}
            </h2>
          </div>
          <div className="max-w-md space-y-2.5">
            <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
              {era1885Reached
                ? 'Hosea’nın ölümünün ardından geçen üç yılda hayatta kalanlar sertleşti ve ekibe üç yeni ortak katıldı. Kartlara tıklayarak katılım dosyalarını inceleyebilirsin.'
                : '1899 yılındaki ana hikayeden on yedi yıl gerideyiz. Her üyenin kartına tıklayarak karakter dosyasını, Arthur’un notunu ve çete içi ilişkilerini inceleyebilirsin.'}
            </p>
            <button
              type="button"
              onClick={onOpenThoughts}
              className="text-xs font-mono text-[var(--t-highlight)] hover:underline underline-offset-4 cursor-pointer"
            >
              Herkesin Birbirine ve Sana Karşı Düşüncesini Gör →
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleMembers.map((member) => {
            const assignedRole = getRoleById(
              assignments[member.id]?.roleId ?? member.defaultRoleId
            );
            const isDeceased = Boolean(hoseaDeceased && member.id === 'hosea');
            const displayAge = getMemberDisplayAge(member, era1885Reached);
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveMember(member)}
                className="group text-left flex flex-col h-full cursor-pointer focus-visible:outline-[var(--t-highlight)]"
              >
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden bg-[var(--t-surface)] border transition-colors ${
                    isDeceased
                      ? 'border-red-900/60 group-hover:border-red-700'
                      : 'border-[var(--t-border)] group-hover:border-[var(--t-highlight)]'
                  }`}
                >
                  <PortraitImage
                    member={member}
                    displayAge={displayAge}
                    eraYear={eraYear}
                    className={`h-full w-full object-cover transition-transform duration-300 ${
                      isDeceased ? 'grayscale contrast-110 opacity-70 ' : ''
                    }${
                      member.portraitCropClass
                        ? 'object-center group-hover:scale-[1.31]'
                        : 'object-top group-hover:scale-[1.03]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#12100E]/95 to-transparent"
                  />
                  <p className="absolute bottom-3 left-3 font-mono text-xs text-[#F5EFE6] tabular-nums">
                    {isDeceased ? `${displayAge} yaş (†)` : `${displayAge} yaşında`}
                  </p>
                  {isDeceased && (
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-red-950/90 border border-red-700/70 font-mono text-[10px] text-red-200 tracking-wide">
                      † Öldü · Ekim 1882
                    </span>
                  )}
                </div>

                <div className="pt-4 flex flex-col flex-1">
                  <p className="font-mono text-[11px] text-[var(--t-muted)] tabular-nums">
                    Katılım: {member.joinDateLabel} · {member.birthYear} doğumlu
                  </p>
                  <h3
                    className={`mt-1 font-display text-lg font-medium transition-colors ${
                      isDeceased
                        ? 'text-[var(--t-text-soft)] group-hover:text-red-300'
                        : 'text-[var(--t-text)] group-hover:text-[var(--t-highlight)]'
                    }`}
                  >
                    {member.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs ${
                      isDeceased ? 'text-red-400 font-mono' : 'text-[var(--t-highlight)]'
                    }`}
                  >
                    {isDeceased
                      ? '† 25 Ekim 1882 · Kampta Öldü (Bölüm 42)'
                      : assignedRole.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--t-text-soft)] line-clamp-3">
                    {member.joinSummary}
                  </p>
                  <span className="mt-auto pt-3 text-xs text-[var(--t-text)] underline underline-offset-4 decoration-[var(--t-border-strong)] group-hover:decoration-[var(--t-highlight)] transition-colors">
                    Dosyayı ve Geçmişi İncele
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 border-t border-[var(--t-border)] pt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--t-border)] font-mono text-xs text-[var(--t-muted)]">
                <th className="py-3 pr-4 font-normal">Üye</th>
                <th className="py-3 px-4 font-normal">Katılım Tarihi</th>
                <th className="py-3 px-4 font-normal">Doğum Yılı</th>
                <th className="py-3 px-4 font-normal">{era1885Reached ? '1885 Yaşı' : '1882 Yaşı'}</th>
                <th className="py-3 px-4 font-normal">1899 Yaşı</th>
                <th className="py-3 pl-4 font-normal">Güncel Kamp Rolü</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {visibleMembers.map((member) => {
                const isDeceased = Boolean(hoseaDeceased && member.id === 'hosea');
                const displayAge = getMemberDisplayAge(member, era1885Reached);
                const roleTitle = getRoleById(
                  assignments[member.id]?.roleId ?? member.defaultRoleId
                ).title;
                return (
                  <tr
                    key={member.id}
                    className={`border-b border-[var(--t-border)] ${
                      isDeceased ? 'opacity-80 bg-red-950/10' : ''
                    }`}
                  >
                    <td className="py-3 pr-4 font-medium text-[var(--t-text)]">
                      {member.name}
                      {isDeceased ? ' (†)' : ''}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[var(--t-highlight)] tabular-nums">
                      {member.joinDateLabel}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[var(--t-text-soft)] tabular-nums">
                      {member.birthYear}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[var(--t-text)] tabular-nums">
                      {isDeceased ? `${displayAge} (1882)` : `${displayAge} yaş`}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[var(--t-text-soft)] tabular-nums">
                      {isDeceased ? "— (1882'de öldü)" : `${member.age1899} yaş`}
                    </td>
                    <td
                      className={`py-3 pl-4 text-xs ${
                        isDeceased ? 'text-red-400 font-mono' : 'text-[var(--t-text-soft)]'
                      }`}
                    >
                      {isDeceased
                        ? "† 25 Ekim 1882 · Kampta Öldü (Bölüm 42)"
                        : roleTitle}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-14 border-t border-[var(--t-border)] pt-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.06em] text-[var(--t-highlight)]">
                {era1885Reached
                  ? '1876 – 1885 Çete Tarihçesi · Tüm Katılımlar'
                  : '1876 – 1882 Çete Tarihçesi · Dört Üyenin Geçmişi'}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--t-text)]">
                Çeteye Nasıl Katıldılar ve Yaşanan Önemli Olaylar
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Çete geçmişi görünümü"
              className="inline-flex items-center gap-1 bg-[var(--t-bg-alt)] p-1 border border-[var(--t-border)] self-start md:self-auto shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={historyTab === 'origins'}
                onClick={() => setHistoryTab('origins')}
                className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  historyTab === 'origins'
                    ? 'bg-[var(--t-accent)] text-[var(--t-accent-text)]'
                    : 'text-[var(--t-text-soft)] hover:text-[var(--t-text)] hover:bg-[var(--t-surface-hover)]'
                }`}
              >
                Katılım Hikayeleri ({visibleMembers.length} Üye)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={historyTab === 'chronology'}
                onClick={() => setHistoryTab('chronology')}
                className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  historyTab === 'chronology'
                    ? 'bg-[var(--t-accent)] text-[var(--t-accent-text)]'
                    : 'text-[var(--t-text-soft)] hover:text-[var(--t-text)] hover:bg-[var(--t-surface-hover)]'
                }`}
              >
                {era1885Reached ? '1876–1885 Olay Kronolojisi' : '1876–1882 Olay Kronolojisi'}
              </button>
            </div>
          </div>

          {historyTab === 'origins' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleMembers.map((member) => (
                <div
                  key={member.id}
                  className="border border-[var(--t-border)] bg-[var(--t-bg-alt)] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--t-border)] pb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={member.portraitUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 object-cover object-top border border-[var(--t-border-strong)] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[var(--t-highlight)] tabular-nums">
                          Katılım: {member.joinDateLabel} · {member.joinAgeLabel}
                        </p>
                        <h4 className="mt-0.5 font-display text-lg text-[var(--t-text)] truncate">
                          {member.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-[1.7] text-[var(--t-text)]">{member.joinStory}</p>

                  <div className="border-t border-[var(--t-border)] pt-3.5 space-y-2.5">
                    <p className="font-mono text-[11px] text-[var(--t-muted)]">
                      Öne Çıkan Geçmiş Olayları
                    </p>
                    <ul className="space-y-2">
                      {member.pastEvents.map((ev) => (
                        <li key={ev.title} className="text-xs leading-relaxed text-[var(--t-text-soft)]">
                          <span className="font-mono text-[var(--t-highlight)] tabular-nums mr-1.5">
                            {ev.dateLabel} ·
                          </span>
                          <span className="font-medium text-[var(--t-text)]">{ev.title}:</span>{' '}
                          {ev.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[var(--t-border)] border-y border-[var(--t-border)] bg-[var(--t-bg-alt)] px-6">
              {visibleChronology.map((item) => (
                <div
                  key={item.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 items-start"
                >
                  <div>
                    <p className="font-mono text-xs text-[var(--t-highlight)] tabular-nums">
                      {item.dateLabel}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--t-muted)]">
                      {item.location}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg text-[var(--t-text)]">{item.title}</h4>
                      <span className="font-mono text-[11px] text-[var(--t-muted)]">
                        {item.involvedNames}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveMember(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--t-surface)] border border-[var(--t-border-strong)] grid grid-cols-1 md:grid-cols-[260px_1fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[var(--t-bg)] min-h-[280px] md:min-h-full overflow-hidden">
              <PortraitImage
                member={activeMember}
                displayAge={getMemberDisplayAge(activeMember, era1885Reached)}
                eraYear={eraYear}
                className={`h-full w-full object-cover ${
                  hoseaDeceased && activeMember.id === 'hosea'
                    ? 'grayscale contrast-110 opacity-75 '
                    : ''
                }${activeMember.portraitCropClass ? 'object-center' : 'object-top'}`}
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--t-border)] pb-4">
                <div>
                  <p className="font-mono text-xs text-[var(--t-highlight)] tabular-nums">
                    {hoseaDeceased && activeMember.id === 'hosea'
                      ? `${activeMember.age1882} yaşında · ${activeMember.birthYear} doğumlu · † 25 Ekim 1882 (Kampta Öldü)`
                      : `${getMemberDisplayAge(activeMember, era1885Reached)} yaşında · ${activeMember.birthYear} doğumlu · 1899’da ${activeMember.age1899}`}
                  </p>
                  <h3
                    id="member-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-[var(--t-text)]"
                  >
                    {activeMember.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--t-text-soft)]">{activeMember.archetype}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMember(null)}
                  aria-label="Kapat"
                  className="p-2 text-[var(--t-text-soft)] hover:text-[var(--t-text)] cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div>
                <p className="text-[15px] leading-relaxed text-[var(--t-text)]">
                  {activeMember.summary}
                </p>
                <p className="mt-3 text-sm italic text-[var(--t-text-soft)] border-y border-[var(--t-border)] py-3">
                  {activeMember.campfireQuote}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-[var(--t-muted)]">
                  Çeteye Katılımı ({activeMember.joinDateLabel} · {activeMember.joinAgeLabel})
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--t-text)]">
                  {activeMember.joinStory}
                </p>
              </div>

              <div className="border-t border-[var(--t-border)] pt-4">
                <h4 className="font-mono text-xs text-[var(--t-muted)] mb-2">
                  Katıldığı Önemli Olaylar (1876 – {eraYear})
                </h4>
                <ul className="space-y-2 text-sm">
                  {activeMember.pastEvents.map((ev) => (
                    <li key={ev.title} className="text-[var(--t-text-soft)] leading-relaxed">
                      <span className="font-mono text-xs text-[var(--t-highlight)] tabular-nums mr-1.5">
                        {ev.dateLabel} ·
                      </span>
                      <span className="font-medium text-[var(--t-text)]">{ev.title}:</span>{' '}
                      {ev.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--t-border)] pt-4">
                <h4 className="font-mono text-xs text-[var(--t-muted)]">Arthur’un Günlük Notu</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  {activeMember.arthurNote}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--t-border)] pt-4">
                <div>
                  <h4 className="font-mono text-xs text-[var(--t-muted)]">
                    {hoseaDeceased && activeMember.id === 'hosea' ? 'Son Durum' : 'Atanan Rol'}
                  </h4>
                  <p
                    className={`mt-1 text-sm ${
                      hoseaDeceased && activeMember.id === 'hosea'
                        ? 'text-red-400 font-mono'
                        : 'text-[var(--t-highlight)]'
                    }`}
                  >
                    {hoseaDeceased && activeMember.id === 'hosea'
                      ? '† Bölüm 42’de Micah’ın bıçağıyla acı içinde öldü'
                      : getRoleById(assignments[activeMember.id]?.roleId ?? activeMember.defaultRoleId).title}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[var(--t-muted)]">Öne Çıkan Özellikler</h4>
                  <p className="mt-1 text-sm text-[var(--t-text)]">
                    {activeMember.traits.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--t-border)] pt-4">
                <h4 className="font-mono text-xs text-[var(--t-muted)] mb-2.5">
                  {activeMember.id === 'arthur'
                    ? 'Arthur’un Diğer Üyeler Hakkındaki Güncel Düşünceleri'
                    : hoseaDeceased && activeMember.id === 'hosea'
                      ? 'Hosea’nın Ölümünden Önceki Son Nefesi ve Çete Hafızası'
                      : `${activeMember.name.split(' ')[0]}’ın Sana (Arthur) ve Diğerlerine Düşüncesi`}
                </h4>
                <dl className="space-y-2.5 text-sm">
                  {(activeThoughtsProfile?.thoughts ?? []).map((item) => {
                    const target = getMemberById(item.targetId);
                    const isFeud = item.feudWarning || item.score < 10;
                    const isOverHundred = item.score > 100;
                    const isLow = item.score < 40;
                    return (
                      <div
                        key={item.targetId}
                        className={`border-b pb-2.5 last:border-b-0 space-y-1 ${
                          isFeud
                            ? 'border-red-900/40 bg-red-950/20 p-2 -mx-2'
                            : 'border-[var(--t-border)]'
                        }`}
                      >
                        <dt className="flex items-baseline justify-between gap-2">
                          <span className={`font-medium ${isFeud ? 'text-red-300' : 'text-[var(--t-text)]'}`}>
                            {target.name}
                            {item.targetIsPlayer ? ' (Sen)' : ''}
                          </span>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              isFeud
                                ? 'text-red-400 font-bold'
                                : isLow
                                  ? 'text-[var(--t-warning)]'
                                  : isOverHundred
                                    ? 'text-[var(--t-highlight)] font-semibold'
                                    : 'text-[var(--t-muted)]'
                            }`}
                          >
                            {isFeud ? '⚠️ ' : ''}%{item.score} / %150 · {item.statusLabel}
                          </span>
                        </dt>
                        <dd className={`leading-relaxed text-sm ${isFeud ? 'text-red-100 italic font-serif' : 'text-[var(--t-text-soft)]'}`}>
                          “{item.thought}”
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
