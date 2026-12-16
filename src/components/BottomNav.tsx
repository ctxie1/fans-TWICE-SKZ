import type { PageId } from '../types';

interface BottomNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; icon: string; label: string }> = [
  { id: 'home', icon: 'home', label: '總覽' },
  { id: 'group-history', icon: 'groups', label: '團體' },
  { id: 'members', icon: 'face', label: '成員' },
  { id: 'discography', icon: 'album', label: '專輯歌單' },
];

export function BottomNav({ activePage, onNavigate }: BottomNavProps) {
  const effectiveActive: PageId =
    activePage === 'member-detail'
      ? 'members'
      : activePage === 'lightstick'
      ? 'home'
      : activePage;

  return (
    <nav
      aria-label="主要導覽"
      className="fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline-variant"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-4 h-16">
        {NAV_ITEMS.map((item) => {
          const isActive = effectiveActive === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-gutter-xs transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px] cursor-pointer ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className="material-symbols-outlined text-headline-md"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
