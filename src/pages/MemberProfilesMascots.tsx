import { ASSETS } from '../data/assets';
import { MEMBERS } from '../data/members';
import { SafeImage, SpriteCrop } from '../components/ImageWithFallback';
import type { GroupId, PageId } from '../types';

interface MemberProfilesMascotsProps {
  group: GroupId;
  selectedMemberId: number;
  onChangeGroup: (group: GroupId) => void;
  onSelectMember: (id: number) => void;
  onNavigate: (page: PageId, opts?: { group?: GroupId; memberId?: number }) => void;
}

export function MemberProfilesMascots({
  group,
  selectedMemberId,
  onChangeGroup,
  onSelectMember,
  onNavigate,
}: MemberProfilesMascotsProps) {
  const list = MEMBERS[group];
  const safeIdx = selectedMemberId >= 0 && selectedMemberId < list.length ? selectedMemberId : 0;
  const activeMember = list[safeIdx];
  const isTwice = group === 'twice';

  const mascotSheet = isTwice ? ASSETS.twiceLovelySheet : ASSETS.skzSkzooSheet;
  const mascotSize = isTwice ? '300% 300%' : '400% 270%';
  const photoSheet = isTwice ? ASSETS.twicePhotoSheet : ASSETS.skzPhotoSheet;
  const photoSize = isTwice ? '300% 300%' : '400% 200%';

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col pb-24">
      {/* Shared Top App Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="inline-block w-3 h-3 rounded-full bg-twice-magenta"
              aria-hidden="true"
            />
            <span
              className="inline-block w-3 h-3 rounded-full bg-skz-red"
              aria-hidden="true"
            />
            <span className="font-headline text-headline-md text-on-surface tracking-tight whitespace-nowrap">
              成員圖鑑
            </span>
          </div>
          <div
            role="tablist"
            aria-label="選擇團體成員"
            className="inline-flex p-gutter-xs bg-surface-container-low rounded-full border border-outline-variant shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isTwice}
              onClick={() => onChangeGroup('twice')}
              className={`min-h-[32px] px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                isTwice
                  ? 'bg-twice-magenta text-on-twice-magenta'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              TWICE (9)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isTwice}
              onClick={() => onChangeGroup('skz')}
              className={`min-h-[32px] px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                !isTwice
                  ? 'bg-skz-red text-on-skz-red'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              SKZ (8)
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col px-gutter-lg py-gutter-lg gap-gutter-lg">
        {/* Horizontal Member Selector Strip */}
        <section aria-label="成員快速選擇">
          <div className="flex flex-wrap gap-gutter-sm">
            {list.map((item, idx) => {
              const shortName = item.name.split(' ')[0];
              const active = idx === safeIdx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onSelectMember(idx)}
                  className={`min-h-[36px] px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    active
                      ? isTwice
                        ? 'bg-twice-magenta text-on-twice-magenta'
                        : 'bg-skz-red text-on-skz-red'
                      : 'bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {shortName}
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Member Spotlight Card */}
        <article className="flex flex-col rounded-lg border border-outline-variant overflow-hidden bg-surface">
          {/* Color-coded Header Band */}
          <div
            className={`p-gutter-lg flex items-start justify-between gap-gutter-md ${
              isTwice
                ? 'bg-twice-apricot text-on-twice-apricot'
                : 'bg-skz-black text-on-skz-black'
            }`}
          >
            <div className="flex items-center gap-gutter-md">
              <SpriteCrop
                src={photoSheet}
                size={photoSize}
                position={activeMember.photoPos}
                alt={`${activeMember.name} 真實照片`}
                className="w-16 h-20 rounded-md shrink-0 border-2 border-surface bg-surface"
              />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase">
                  {isTwice ? 'TWICE · LOVELY 虛擬代表' : 'STRAY KIDS · SKZOO 虛擬代表'}
                </span>
                <h1 className="font-headline text-headline-lg-mobile">
                  {activeMember.name}
                </h1>
                <span className="font-body text-body-sm">
                  {activeMember.roleCompact}
                </span>
              </div>
            </div>
            <div className="p-gutter-xs rounded-md bg-surface text-on-surface flex flex-col items-center shrink-0 border border-outline-variant">
              <SpriteCrop
                src={mascotSheet}
                size={mascotSize}
                position={activeMember.cropPos}
                alt={`${activeMember.mascotShort} 虛擬人物圖像`}
                className="w-14 h-12 rounded-sm"
              />
              <span className="font-label text-label-sm mt-gutter-xs whitespace-nowrap">
                {activeMember.mascotShort}
              </span>
            </div>
          </div>

          {/* 2-Column Metadata Grid */}
          <div className="grid grid-cols-2 divide-x divide-y divide-outline-variant border-t border-outline-variant">
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                生日
              </span>
              <span className="font-title text-title-md tabular-nums">
                {activeMember.birth}
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                國籍
              </span>
              <span className="font-title text-title-md">{activeMember.nation}</span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs col-span-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                喜好與個人特色
              </span>
              <p className="font-body text-body-md">{activeMember.likesFull}</p>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs col-span-2 bg-surface-container-low">
              <span className="font-label text-label-sm text-primary">
                代表虛擬人物與出圈重點
              </span>
              <p className="font-body text-body-md">
                {activeMember.highlightSummary}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigate('member-detail', { group, memberId: safeIdx })
                }
                className="mt-gutter-xs self-start min-h-[36px] inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary hover:underline cursor-pointer"
              >
                <span>前往成員個人獨立檔案與經歷</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </article>

        {/* Full Group Member × Virtual Character Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-xs">
            <h2 className="font-headline text-headline-md">
              {isTwice ? 'TWICE 全員 × LOVELY 總覽' : 'Stray Kids 全員 × SKZOO 總覽'}
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {list.length} 位成員
            </span>
          </div>
          <SafeImage
            src={mascotSheet}
            alt={
              isTwice
                ? 'TWICE 官方 LOVELY 九位代表虛擬角色'
                : 'Stray Kids 官方 SKZOO 八位代表虛擬角色'
            }
            className="w-full md:max-h-96 rounded-lg border border-outline-variant object-cover bg-surface"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-md">
            {list.map((item, idx) => {
              const active = idx === safeIdx;
              const cardCls = active
                ? isTwice
                  ? 'border-2 border-twice-magenta bg-secondary-container text-on-secondary-container'
                  : 'border-2 border-skz-red bg-skz-black text-on-skz-black'
                : 'border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container';

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onSelectMember(idx)}
                  className={`text-left p-gutter-md rounded-lg ${cardCls} flex flex-col justify-between gap-gutter-sm overflow-hidden transition-colors duration-state-change cursor-pointer`}
                >
                  <div className="flex items-center justify-between gap-gutter-xs w-full">
                    <SpriteCrop
                      src={photoSheet}
                      size={photoSize}
                      position={item.photoPos}
                      alt={`${item.name} 照片`}
                      className="w-11 h-12 rounded-sm bg-surface shrink-0 border border-outline-variant"
                    />
                    <SpriteCrop
                      src={mascotSheet}
                      size={mascotSize}
                      position={item.cropPos}
                      alt={`${item.mascotShort} 圖像`}
                      className="w-8 h-7 rounded-sm bg-surface shrink-0 border border-outline-variant"
                    />
                  </div>
                  <div>
                    <span className="font-label text-label-sm opacity-80 block">
                      {item.mascotShort}
                    </span>
                    <h3 className="font-title text-title-md mt-gutter-xs">
                      {item.name}
                    </h3>
                  </div>
                  <span className="font-label text-label-sm tabular-nums opacity-80">
                    {item.birth} · {item.nation}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
