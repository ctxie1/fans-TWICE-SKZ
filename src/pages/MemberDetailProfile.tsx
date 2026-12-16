import { ASSETS } from '../data/assets';
import { MEMBERS } from '../data/members';
import { SafeImage, SpriteCrop } from '../components/ImageWithFallback';
import type { GroupId, PageId } from '../types';

interface MemberDetailProfileProps {
  group: GroupId;
  memberId: number;
  onChangeGroup: (group: GroupId) => void;
  onChangeMemberId: (id: number) => void;
  onNavigate: (
    page: PageId,
    opts?: { group?: GroupId; lightstickMember?: number }
  ) => void;
}

export function MemberDetailProfile({
  group,
  memberId,
  onChangeGroup,
  onChangeMemberId,
  onNavigate,
}: MemberDetailProfileProps) {
  const list = MEMBERS[group];
  const safeIdx = memberId >= 0 && memberId < list.length ? memberId : 0;
  const member = list[safeIdx];
  const isTwice = group === 'twice';

  const photoSheet = isTwice ? ASSETS.twicePhotoSheet : ASSETS.skzPhotoSheet;
  const photoSize = isTwice ? '300% 300%' : '400% 200%';
  const mascotSheet = isTwice ? ASSETS.twiceLovelySheet : ASSETS.skzSkzooSheet;
  const mascotSize = isTwice ? '300% 300%' : '400% 270%';

  const stepMember = (delta: number) => {
    const next = (safeIdx + delta + list.length) % list.length;
    onChangeMemberId(next);
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col pb-24">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('members', { group })}
              aria-label="返回成員總覽"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <span className="font-headline text-headline-md text-on-surface tracking-tight truncate">
              {member.name}
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={() => stepMember(-1)}
              aria-label="上一位成員"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={() => stepMember(1)}
              aria-label="下一位成員"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col">
        {/* Member Quick Switcher Strip */}
        <section
          aria-label="切換其他成員"
          className="px-gutter-lg py-gutter-md bg-surface-container-low border-b border-outline-variant flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              快速切換成員
            </span>
            <div className="inline-flex gap-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  onChangeGroup('twice');
                  onChangeMemberId(0);
                }}
                className={`min-h-[30px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm cursor-pointer ${
                  isTwice
                    ? 'bg-twice-magenta text-on-twice-magenta'
                    : 'bg-surface text-on-surface border border-outline-variant'
                }`}
              >
                TWICE
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeGroup('skz');
                  onChangeMemberId(0);
                }}
                className={`min-h-[30px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm cursor-pointer ${
                  !isTwice
                    ? 'bg-skz-red text-on-skz-red'
                    : 'bg-surface text-on-surface border border-outline-variant'
                }`}
              >
                SKZ
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            {list.map((item, idx) => {
              const shortName = item.name.split(' ')[0];
              const active = idx === safeIdx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onChangeMemberId(idx)}
                  className={`min-h-[32px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm cursor-pointer ${
                    active
                      ? isTwice
                        ? 'bg-twice-magenta text-on-twice-magenta'
                        : 'bg-skz-red text-on-skz-red'
                      : 'bg-surface text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {shortName}
                </button>
              );
            })}
          </div>
        </section>

        {/* Cute Rounded Hero Identity & Group Photo Strip */}
        <section className="px-gutter-lg pt-gutter-lg">
          <div
            className={`rounded-lg overflow-hidden border border-outline-variant ${
              isTwice
                ? 'bg-twice-apricot text-on-twice-apricot'
                : 'bg-skz-black text-on-skz-black'
            }`}
          >
            <SafeImage
              src={isTwice ? ASSETS.twiceGroupPhoto : ASSETS.skzGroupPhoto}
              alt={isTwice ? 'TWICE 團體合照' : 'Stray Kids 團體合照'}
              className={`w-full h-36 md:h-52 object-cover ${
                isTwice ? 'object-top' : 'object-center'
              }`}
            />
            <div className="p-gutter-lg flex items-center gap-gutter-md">
              <SpriteCrop
                src={photoSheet}
                size={photoSize}
                position={member.photoPos}
                alt={`${member.name} 真實照片`}
                className="w-20 h-24 rounded-md shrink-0 border-2 border-surface bg-surface"
              />
              <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
                <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
                  <span className="font-label text-label-sm uppercase tabular-nums">
                    {isTwice ? 'TWICE' : 'STRAY KIDS'} · NO.{safeIdx + 1}
                  </span>
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                      isTwice
                        ? 'bg-twice-magenta text-on-twice-magenta'
                        : 'bg-skz-red text-on-skz-red'
                    }`}
                  >
                    {member.roleShort}
                  </span>
                </div>
                <h1 className="font-display text-display-lg-mobile mt-gutter-xs">
                  {member.name}
                </h1>
                <p className="font-body text-body-sm">{member.kr}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Representative Virtual Character */}
        <section className="px-gutter-lg pt-gutter-lg">
          <article className="rounded-lg border border-outline-variant overflow-hidden bg-surface">
            <div className="px-gutter-md py-gutter-sm bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-gutter-xs flex-wrap">
              <span className="font-label text-label-sm text-primary uppercase">
                {isTwice ? '代表虛擬人物 · LOVELY' : '代表虛擬人物 · SKZOO'}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                代表色：{member.mascotColor}
              </span>
            </div>
            <div className="p-gutter-md flex items-center gap-gutter-md">
              <SpriteCrop
                src={mascotSheet}
                size={mascotSize}
                position={member.cropPos}
                alt={`${member.mascotShort} 代表虛擬人物圖像`}
                className="w-28 h-24 rounded-lg border border-outline-variant shrink-0 bg-surface"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md">
                  {member.mascotShort}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {member.mascotDesc}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('lightstick', {
                      group,
                      lightstickMember: isTwice ? safeIdx : undefined,
                    })
                  }
                  className={`mt-gutter-xs self-start min-h-[34px] inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm cursor-pointer hover:brightness-95 ${
                    isTwice
                      ? 'bg-twice-apricot text-on-twice-apricot'
                      : 'bg-skz-black text-on-skz-black'
                  }`}
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    flare
                  </span>
                  <span>
                    {isTwice ? '點亮專屬應援色' : '查看 Nachimbong 手燈'}
                  </span>
                </button>
              </div>
            </div>
          </article>
        </section>

        {/* Basic Bio Grid */}
        <section className="px-gutter-lg pt-gutter-lg">
          <div className="grid grid-cols-2 divide-x divide-y divide-outline-variant border border-outline-variant rounded-lg bg-surface overflow-hidden">
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                生日
              </span>
              <span className="font-title text-title-md tabular-nums">
                {member.birth}
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                國籍
              </span>
              <span className="font-title text-title-md">{member.nation}</span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs col-span-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                團內擔當
              </span>
              <span className="font-body text-body-md font-semibold">
                {member.roleFull}
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs col-span-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                個人喜好與特色
              </span>
              <p className="font-body text-body-md">{member.likesFull}</p>
            </div>
          </div>
        </section>

        {/* Cute Handwritten-Style Quote Card */}
        <section className="px-gutter-lg pt-gutter-lg">
          <article
            className={`p-gutter-lg rounded-lg border-2 border-dashed flex flex-col gap-gutter-sm ${
              isTwice
                ? 'border-twice-magenta bg-primary-container text-on-primary-container'
                : 'border-skz-red bg-tertiary-container text-on-tertiary-container'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface text-on-surface font-label text-label-sm">
                <span
                  className={`material-symbols-outlined text-body-sm ${
                    isTwice ? 'text-primary' : 'text-tertiary'
                  }`}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <span>{isTwice ? '給 ONCE 的悄悄話' : '給 STAY 的悄悄話'}</span>
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                edit_note
              </span>
            </div>
            <p className="font-title text-title-md italic leading-relaxed">
              {member.quote}
            </p>
            <span className="font-label text-label-sm self-end opacity-80">
              — {member.name}
            </span>
          </article>
        </section>

        {/* Iconic Looks & Fan-Favorite Highlights */}
        <section className="px-gutter-lg pt-gutter-lg">
          <article className="rounded-lg border border-outline-variant overflow-hidden bg-surface">
            <div className="px-gutter-md py-gutter-sm bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-gutter-xs flex-wrap">
              <span className="font-label text-label-sm text-primary uppercase">
                代表造型盤點 · 安利亮點
              </span>
              <span
                className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
                  isTwice
                    ? 'bg-twice-apricot text-on-twice-apricot'
                    : 'bg-skz-black text-on-skz-black'
                }`}
              >
                {member.fancamTag}
              </span>
            </div>
            <div className="p-gutter-md flex items-center gap-gutter-md">
              <SafeImage
                src={isTwice ? ASSETS.twiceStickerBanner : ASSETS.skzStickerBanner}
                alt="推薦舞台視覺圖"
                className="w-24 h-20 rounded-md object-cover shrink-0 border border-outline-variant bg-surface"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md">{member.fancamTitle}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {member.fancamDesc}
                </p>
              </div>
            </div>
          </article>
        </section>

        {/* Viral Highlight & Year-by-Year Personal Milestones */}
        <section className="px-gutter-lg pt-gutter-lg pb-gutter-lg flex flex-col gap-gutter-md">
          <div
            className={`p-gutter-md rounded-lg flex flex-col gap-gutter-xs ${
              isTwice
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-skz-black text-on-skz-black'
            }`}
          >
            <span className="font-label text-label-sm uppercase">
              出圈名場面 &amp; 代表作
            </span>
            <p className="font-body text-body-md">{member.viral}</p>
          </div>

          <h2 className="font-headline text-headline-md mt-gutter-xs">
            個人經歷（依年份）
          </h2>
          <ol
            className={`flex flex-col border-l-2 pl-gutter-lg gap-gutter-md ml-gutter-sm ${
              isTwice ? 'border-twice-magenta' : 'border-skz-red'
            }`}
          >
            {member.timeline.map((item) => (
              <li key={item.y + item.t} className="flex flex-col gap-gutter-xs">
                <span
                  className={`self-start px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm tabular-nums ${
                    isTwice
                      ? 'bg-twice-apricot text-on-twice-apricot'
                      : 'bg-skz-black text-on-skz-black'
                  }`}
                >
                  {item.y}
                </span>
                <p className="font-body text-body-md text-on-surface">{item.t}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
