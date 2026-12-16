import { ASSETS } from '../data/assets';
import { GROUP_HISTORY } from '../data/history';
import { SafeImage } from '../components/ImageWithFallback';
import type { GroupId, PageId } from '../types';

interface GroupHistoryAwardsProps {
  group: GroupId;
  onChangeGroup: (group: GroupId) => void;
  onNavigate: (
    page: PageId,
    opts?: { group?: GroupId; lightstickColor?: string }
  ) => void;
}

export function GroupHistoryAwards({
  group,
  onChangeGroup,
  onNavigate,
}: GroupHistoryAwardsProps) {
  const data = GROUP_HISTORY[group];
  const isTwice = group === 'twice';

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
              團體檔案
            </span>
          </div>
          <div
            role="tablist"
            aria-label="選擇團體"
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
              TWICE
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
              Stray Kids
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col">
        {/* Cute Rounded Group Photo Hero */}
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
              alt={isTwice ? 'TWICE 九人團體合照' : 'Stray Kids 八人團體合照'}
              className={`w-full h-56 md:h-72 object-cover ${
                isTwice ? 'object-top' : 'object-center'
              }`}
            />
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
                <span className="font-label text-label-sm uppercase tabular-nums">
                  {data.debutLabel}
                </span>
                <span
                  className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                    isTwice
                      ? 'bg-twice-magenta text-on-twice-magenta'
                      : 'bg-skz-red text-on-skz-red'
                  }`}
                >
                  {data.fandomBadge}
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile">{data.name}</h1>
              <p className="font-body text-body-md text-pretty">{data.intro}</p>
            </div>
          </div>
        </section>

        {/* Lightstick & Official Colors Bento */}
        <section className="px-gutter-lg pt-gutter-lg grid grid-cols-2 gap-gutter-md">
          <button
            type="button"
            onClick={() =>
              onNavigate('lightstick', {
                group,
                lightstickColor: isTwice ? 'official' : 'redwhite',
              })
            }
            className={`text-left p-gutter-md rounded-lg flex flex-col justify-between gap-gutter-sm hover:brightness-95 transition-all duration-state-change cursor-pointer ${
              isTwice
                ? 'bg-twice-magenta text-on-twice-magenta'
                : 'bg-skz-red text-on-skz-red'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-label text-label-sm uppercase">OFFICIAL COLORS</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </div>
            <SafeImage
              src={isTwice ? ASSETS.twiceStickerBanner : ASSETS.skzStickerBanner}
              alt={isTwice ? 'TWICE 可愛應援貼紙插畫' : 'Stray Kids 可愛羅盤貼紙插畫'}
              className="w-full h-24 md:h-32 object-cover rounded-md bg-surface"
            />
            <div>
              <h2 className="font-title text-title-md">{data.officialColorsTitle}</h2>
              <p className="font-body text-body-sm">點看專屬應援色 →</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('lightstick', { group })}
            className="text-left p-gutter-md bg-surface-container-low border border-outline-variant rounded-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span
                className={`font-label text-label-sm uppercase ${
                  isTwice ? 'text-primary' : 'text-tertiary'
                }`}
              >
                LIGHTSTICK
              </span>
              <span
                className={`material-symbols-outlined text-title-md ${
                  isTwice ? 'text-primary' : 'text-tertiary'
                }`}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </div>
            <SafeImage
              src={isTwice ? ASSETS.twiceCandybong : ASSETS.skzNachimbong}
              alt={
                isTwice
                  ? 'TWICE 官方手燈 CANDYBONG ∞'
                  : 'Stray Kids 官方手燈 Nachimbong v2'
              }
              className="w-full h-24 md:h-32 object-cover rounded-md bg-surface"
            />
            <div>
              <h2 className="font-title text-title-md">{data.lightstickTitle}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                點擊查看官方手燈展示
              </p>
            </div>
          </button>
        </section>

        {/* Viral Highlights */}
        <section className="px-gutter-lg pt-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md">出圈重點與代表里程碑</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {data.milestones.map((m) => (
              <div
                key={m.title}
                className={`p-gutter-md rounded-lg flex flex-col gap-gutter-xs ${
                  m.featured
                    ? isTwice
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-skz-black text-on-skz-black'
                    : 'bg-surface-container-low border border-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md">{m.title}</span>
                  {m.featured && !isTwice ? (
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-skz-red text-on-skz-red font-label text-label-sm tabular-nums shrink-0">
                      {m.period}
                    </span>
                  ) : (
                    <span
                      className={`font-label text-label-sm tabular-nums shrink-0 ${
                        m.featured
                          ? ''
                          : isTwice
                          ? 'text-primary'
                          : 'text-tertiary'
                      }`}
                    >
                      {m.period}
                    </span>
                  )}
                </div>
                <p
                  className={`font-body text-body-sm ${
                    m.featured ? '' : 'text-on-surface-variant'
                  }`}
                >
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sub-units & Iconic Concepts */}
        <section className="px-gutter-lg pt-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md">小分隊與經典造型風格</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            <div
              className={`p-gutter-md rounded-lg flex flex-col gap-gutter-xs ${
                isTwice
                  ? 'bg-twice-apricot text-on-twice-apricot'
                  : 'bg-skz-black text-on-skz-black'
              }`}
            >
              <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <span className="font-title text-title-md">{data.subunit.title}</span>
                <span
                  className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                    isTwice
                      ? 'bg-twice-magenta text-on-twice-magenta'
                      : 'bg-skz-red text-on-skz-red'
                  }`}
                >
                  {data.subunit.members}
                </span>
              </div>
              <p className="font-body text-body-sm">{data.subunit.desc}</p>
            </div>

            <div className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md">{data.conceptsTitle}</span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {data.conceptsDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Debut-to-Present Timeline by Year */}
        <section className="px-gutter-lg pt-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md">歷年大事記（依年份）</h2>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {data.timelineRange}
            </span>
          </div>
          <ol
            className={`flex flex-col border-l-2 pl-gutter-lg gap-gutter-md ml-gutter-sm ${
              isTwice ? 'border-twice-magenta' : 'border-skz-red'
            }`}
          >
            {data.timeline.map((item) => (
              <li key={item.year} className="flex flex-col gap-gutter-xs">
                <span
                  className={`self-start px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm tabular-nums ${
                    isTwice
                      ? 'bg-twice-apricot text-on-twice-apricot'
                      : 'bg-skz-black text-on-skz-black'
                  }`}
                >
                  {item.year}
                </span>
                <h3 className="font-title text-title-md">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Awards Record */}
        <section className="px-gutter-lg pt-gutter-xl pb-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md">重要獲獎紀錄</h2>
          <SafeImage
            src={ASSETS.concertCrowd}
            alt="演唱會應援燈海插畫"
            className="w-full h-28 md:h-40 object-cover rounded-lg border border-outline-variant"
          />
          <div className="grid grid-cols-2 gap-gutter-md">
            <div
              className={`p-gutter-md rounded-lg ${
                isTwice
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-tertiary-container text-on-tertiary-container'
              }`}
            >
              <span className="font-display text-display-lg-mobile tabular-nums">
                {data.awards.stat1Num}
              </span>
              <p className="font-body text-body-sm mt-gutter-xs">
                {data.awards.stat1Label}
              </p>
            </div>
            <div className="p-gutter-md bg-surface-container-low border border-outline-variant rounded-lg">
              <span className="font-display text-display-lg-mobile tabular-nums">
                {data.awards.stat2Num}
              </span>
              <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                {data.awards.stat2Label}
              </p>
            </div>
          </div>
          <div className="p-gutter-md bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md">
              {data.awards.highlightTitle}
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              {data.awards.highlightDesc}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
