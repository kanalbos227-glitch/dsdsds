interface TopBarProps {
  onOpenJournal: () => void;
  onOpenTransfer: () => void;
}

export function TopBar({ onOpenJournal, onOpenTransfer }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--t-border)] bg-[var(--t-bg)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#ust"
          className="font-display text-base font-semibold tracking-[0.06em] text-[var(--t-text)] whitespace-nowrap shrink-0"
        >
          Van der Linde, 1882
        </a>

        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[var(--t-text-soft)]"
        >
          <a
            href="#hikaye"
            className="hover:text-[var(--t-text)] transition-colors whitespace-nowrap shrink-0"
          >
            Hikaye
          </a>
          <a
            href="#kamptakiler"
            className="hover:text-[var(--t-text)] transition-colors whitespace-nowrap shrink-0"
          >
            Kamptakiler
          </a>
          <a
            href="#rol-dagilimi"
            className="hover:text-[var(--t-text)] transition-colors whitespace-nowrap shrink-0"
          >
            Rol Dağılımı
          </a>
          <a
            href="#kamp-arsivi"
            className="hover:text-[var(--t-text)] transition-colors whitespace-nowrap shrink-0"
          >
            Kamp Arşivi
          </a>
          <a
            href="#blackwater"
            className="hover:text-[var(--t-text)] transition-colors whitespace-nowrap shrink-0"
          >
            Blackwater
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTransfer}
            className="border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-3.5 py-2 text-xs font-mono text-[var(--t-text)] hover:border-[var(--t-highlight)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kayıt / Aktar
          </button>
          <button
            type="button"
            onClick={onOpenJournal}
            className="bg-[var(--t-accent)] px-4 py-2 text-xs font-medium tracking-[0.04em] text-[var(--t-accent-text)] hover:bg-[var(--t-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Günlüğü Aç
          </button>
        </div>
      </div>
    </header>
  );
}
