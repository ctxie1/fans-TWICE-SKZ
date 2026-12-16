import { ASSETS } from '../data/assets';
import { SafeImage, SpriteCrop } from '../components/ImageWithFallback';
import type { DiscographySubTab, GroupId, HomeFocus, PageId } from '../types';

interface DualGroupHomeProps {
  focus: HomeFocus;
  onChangeFocus: (focus: HomeFocus) => void;
  onNavigate: (
    page: PageId,
    opts?: {
      group?: GroupId;
      discTab?: DiscographySubTab;
      lightstickColor?: string;
      memberId?: number;
    }
  ) => void;
}

export function DualGroupHome({
  focus,
  onChangeFocus,
  onNavigate,
}: DualGroupHomeProps) {
  const showTwice = focus === 'all' || focus === 'twice';
  const showSkz = focus === 'all' || focus === 'skz';

  const brandTitle =
    focus === 'twice'
      ? 'TWICE · ONCE'
      : focus === 'skz'
      ? 'Stray Kids · STAY'
      : 'ONCE × STAY';

  const membersImg =
    focus === 'skz' ? ASSETS.skzSkzooSheet : ASSETS.twiceLovelySheet;
  const membersSub =
    focus === 'twice'
      ? 'TWICE × LOVELY 9 位全圖鑑'
      : focus === 'skz'
      ? 'Stray Kids × SKZOO 8 位全圖鑑'
      : 'LOVELY × SKZOO 17 位全圖鑑';

  const fanchantClass =
    focus === 'twice'
      ? 'bg-twice-magenta text-on-twice-magenta'
      : 'bg-skz-red text-on-skz-red';
  const fanchantSub =
    focus === 'twice'
      ? 'TWICE 入坑必聽主打'
      : focus === 'skz'
      ? 'Stray Kids 入坑必聽主打'
      : '雙團入坑必聽主打';

  const albumsImg =
    focus === 'skz' ? ASSETS.skzAlbumCover : ASSETS.twiceAlbumCover;

  const targetGroup: GroupId = focus === 'skz' ? 'skz' : 'twice';

  const highlightsHeading =
    focus === 'twice'
      ? 'TWICE 入坑必看 · 名場面'
      : focus === 'skz'
      ? 'Stray Kids 入坑必看 · 名場面'
      : '入坑必看 · 出圈名場面';

  const visibleHighlightCount = focus === 'all' ? 4 : 3;

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col pb-24">
      {/* Shared Top App Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            {showTwice ? (
              <span
                className="inline-block w-3 h-3 rounded-full bg-twice-magenta shrink-0"
                aria-hidden="true"
              />
            ) : null}
            {showSkz ? (
              <span
                className="inline-block w-3 h-3 rounded-full bg-skz-red shrink-0"
                aria-hidden="true"
              />
            ) : null}
            <span className="font-headline text-headline-md text-on-surface tracking-tight truncate whitespace-nowrap">
              {brandTitle}
            </span>
          </div>
          <div
            role="tablist"
            aria-label="焦點團體切換"
            className="inline-flex p-gutter-xs bg-surface-container-low rounded-full border border-outline-variant shrink-0"
          >
            {(
              [
                { key: 'all', label: '雙團', activeCls: 'bg-skz-black text-on-skz-black' },
                { key: 'twice', label: 'TWICE', activeCls: 'bg-twice-magenta text-on-twice-magenta' },
                { key: 'skz', label: 'SKZ', activeCls: 'bg-skz-red text-on-skz-red' },
              ] as const
            ).map((tab) => {
              const active = focus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFocus(tab.key)}
                  className={`min-h-[32px] px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    active ? tab.activeCls : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col">
        {/* Hero Dual-Group / Single-Group Cute Rounded Bento */}
        <section
          aria-label="入坑歡迎看板"
          className={`px-gutter-lg pt-gutter-lg grid gap-gutter-md ${
            focus === 'all' ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-1'
          }`}
        >
          {showTwice ? (
            <button
              type="button"
              onClick={() =>
                onNavigate('lightstick', { group: 'twice', lightstickColor: 'official' })
              }
              className={`text-left flex ${
                focus === 'twice' ? 'flex-col md:flex-row md:items-center' : 'flex-col'
              } justify-between bg-twice-apricot text-on-twice-apricot p-gutter-md gap-gutter-sm rounded-lg transition-transform duration-state-change hover:brightness-[0.98] active:scale-[0.99] cursor-pointer`}
            >
              <div className="flex flex-col justify-between gap-gutter-sm flex-1 w-full">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tabular-nums">
                    2015.10.20 出道
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-twice-magenta text-on-twice-magenta font-label text-label-sm whitespace-nowrap">
                    粉絲名 ONCE
                  </span>
                </div>
                <div
                  className={`bg-surface p-gutter-xs rounded-md ${
                    focus === 'twice' ? 'md:max-w-xs md:mx-auto w-full' : 'w-full'
                  }`}
                >
                  <SafeImage
                    src={ASSETS.twiceCandybong}
                    alt="TWICE 官方手燈 CANDYBONG ∞"
                    className="w-full aspect-square object-cover rounded-sm"
                    fallbackLabel="CANDYBONG ∞"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h1 className="font-headline text-headline-md">TWICE (트와이스)</h1>
                  <p className="font-body text-body-sm">點我看 Candybong ∞ 應援色 →</p>
                </div>
              </div>
            </button>
          ) : null}

          {showSkz ? (
            <button
              type="button"
              onClick={() =>
                onNavigate('lightstick', { group: 'skz', lightstickColor: 'redwhite' })
              }
              className="text-left flex flex-col justify-between bg-skz-black text-on-skz-black p-gutter-md gap-gutter-sm rounded-lg transition-transform duration-state-change hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <div className="flex flex-col justify-between gap-gutter-sm flex-1 w-full">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tabular-nums">
                    2018.03.25 出道
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-skz-red text-on-skz-red font-label text-label-sm whitespace-nowrap">
                    粉絲名 STAY
                  </span>
                </div>
                <div
                  className={`bg-surface p-gutter-xs rounded-md ${
                    focus === 'skz' ? 'md:max-w-xs md:mx-auto w-full' : 'w-full'
                  }`}
                >
                  <SafeImage
                    src={ASSETS.skzNachimbong}
                    alt="Stray Kids 官方手燈 Nachimbong v2"
                    className="w-full aspect-square object-cover rounded-sm"
                    fallbackLabel="Nachimbong v2"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md">Stray Kids</h2>
                  <p className="font-body text-body-sm">點我看 Nachimbong v2 應援色 →</p>
                </div>
              </div>
            </button>
          ) : null}
        </section>

        {/* Bento Quick Jump */}
        <section className="px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
          {/* Full-width Quick Jump Tile: Members */}
          <button
            type="button"
            onClick={() => onNavigate('members', { group: targetGroup })}
            className="w-full text-left flex items-center justify-between p-gutter-md bg-surface-container-low text-on-surface border border-outline-variant rounded-lg hover:bg-surface-container transition-colors duration-state-change gap-gutter-md cursor-pointer"
          >
            <div className="flex items-center gap-gutter-md">
              <SafeImage
                src={membersImg}
                alt="代表虛擬角色可愛圖鑑"
                className="w-16 h-12 object-cover rounded-sm border border-outline-variant bg-surface shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md">成員 &amp; 虛擬角色</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {membersSub}
                </p>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-on-surface-variant text-title-md shrink-0"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>

          {/* Asymmetric Bento Row: Hit Songs + History/Albums */}
          <div className="grid grid-cols-2 gap-gutter-md items-stretch">
            <button
              type="button"
              onClick={() =>
                onNavigate('discography', { group: targetGroup, discTab: 'hits' })
              }
              className={`text-left flex flex-col justify-between p-gutter-md ${fanchantClass} rounded-lg gap-gutter-sm hover:brightness-95 transition-all duration-state-change cursor-pointer`}
            >
              <div className="flex items-center justify-between w-full">
                <SafeImage
                  src={ASSETS.fanchantMegaphone}
                  alt="熱門歌曲插畫"
                  className="w-11 h-11 rounded-md object-cover bg-surface"
                />
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md">熱門歌單推薦</h3>
                <p className="font-body text-body-sm">{fanchantSub}</p>
              </div>
            </button>

            <div className="grid grid-rows-2 gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('group-history', { group: targetGroup })}
                className="text-left flex items-center justify-between gap-gutter-sm p-gutter-md bg-surface-container-low border border-outline-variant rounded-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <div>
                  <h3 className="font-title text-title-md">經歷與獲獎</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    年份大事記
                  </p>
                </div>
                <SafeImage
                  src={ASSETS.concertCrowd}
                  alt="演唱會應援海"
                  className="w-11 h-11 rounded-md object-cover shrink-0"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  onNavigate('discography', { group: targetGroup, discTab: 'albums' })
                }
                className="text-left flex items-center justify-between gap-gutter-sm p-gutter-md bg-secondary-container text-on-secondary-container rounded-lg hover:brightness-95 transition-all duration-state-change cursor-pointer"
              >
                <div>
                  <h3 className="font-title text-title-md">歷年專輯排序</h3>
                  <p className="font-body text-body-sm">點看曲目與歌詞</p>
                </div>
                <SafeImage
                  src={albumsImg}
                  alt="可愛黑膠唱片插畫"
                  className="w-11 h-11 rounded-full object-cover shrink-0"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Newcomer Onboarding Checklist / Viral Highlights */}
        <section className="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              {highlightsHeading}
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {visibleHighlightCount} 精選
            </span>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-lg bg-surface overflow-hidden">
            {/* Row 1: TWICE Sana */}
            {showTwice ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <SpriteCrop
                    src={ASSETS.twicePhotoSheet}
                    size="300% 300%"
                    position="0% 50%"
                    alt="TWICE Sana 真實照片"
                    className="w-11 h-11 rounded-full shrink-0 border-2 border-twice-apricot bg-surface"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      Sana「Shy Shy Shy」席捲全韓
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      2016《CHEER UP》音源年冠・國民級撒嬌名場面
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-14">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('discography', { group: 'twice', discTab: 'hits' })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-twice-apricot text-on-twice-apricot font-label text-label-sm hover:brightness-95 cursor-pointer"
                  >
                    〈CHEER UP〉歌曲故事 →
                  </button>
                </div>
              </div>
            ) : null}

            {/* Row 2: Stray Kids Felix */}
            {showSkz ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <SpriteCrop
                    src={ASSETS.skzPhotoSheet}
                    size="400% 200%"
                    position="33.33% 100%"
                    alt="Stray Kids Felix 真實照片"
                    className="w-11 h-11 rounded-full shrink-0 border-2 border-skz-black bg-surface"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      Felix 低音砲「Cooking like a chef」
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      2020《神메뉴》五秒洞窟低音出圈・麻辣曲風代表
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-14">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('discography', { group: 'skz', discTab: 'hits' })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-skz-black text-on-skz-black font-label text-label-sm hover:opacity-90 cursor-pointer"
                  >
                    〈神메뉴〉歌曲故事 →
                  </button>
                </div>
              </div>
            ) : null}

            {/* Row 3: TWICE Candybong & LOVELY */}
            {showTwice ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-twice-magenta text-on-twice-magenta font-label text-label-sm shrink-0">
                    TW
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      Candybong 應援海與九色 LOVELY
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      日本巨蛋與北美體育場完售紀錄的粉杏海洋
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-12">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('lightstick', {
                        group: 'twice',
                        lightstickColor: 'official',
                      })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-twice-magenta text-on-twice-magenta font-label text-label-sm hover:brightness-95 cursor-pointer"
                  >
                    官方手燈展示 →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('members', { group: 'twice' })}
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
                  >
                    LOVELY 圖鑑 →
                  </button>
                </div>
              </div>
            ) : null}

            {/* Row 4: Stray Kids 3RACHA */}
            {showSkz ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-skz-red text-on-skz-red font-label text-label-sm shrink-0">
                    SKZ
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      3RACHA 自作曲 × Billboard 200 連冠
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      從《MANIAC》到《樂-STAR》《ATE》全球霸榜
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-12">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('discography', { group: 'skz', discTab: 'albums' })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-skz-red text-on-skz-red font-label text-label-sm hover:brightness-95 cursor-pointer"
                  >
                    歷年專輯排序 →
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('discography', { group: 'skz', discTab: 'hits' })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
                  >
                    熱門歌曲精選 →
                  </button>
                </div>
              </div>
            ) : null}

            {/* Row 5 (TWICE single-group extra): MISAMO & Nissan Stadium */}
            {focus === 'twice' ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-twice-apricot text-on-twice-apricot font-label text-label-sm shrink-0">
                    9★
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      全員續約 &amp; 首登日本日產體育場
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      2024《With YOU-th》Billboard 200 冠軍與 MISAMO 小分隊
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-12">
                  <button
                    type="button"
                    onClick={() => onNavigate('group-history', { group: 'twice' })}
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-twice-apricot text-on-twice-apricot font-label text-label-sm hover:brightness-95 cursor-pointer"
                  >
                    查看 TWICE 大事記 →
                  </button>
                </div>
              </div>
            ) : null}

            {/* Row 6 (SKZ single-group extra): Nachimbong & SKZOO */}
            {focus === 'skz' ? (
              <div className="flex flex-col gap-gutter-sm p-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-skz-black text-on-skz-black font-label text-label-sm shrink-0">
                    8★
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      Nachimbong 羅盤海與八隻 SKZOO
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Lollapalooza 壓軸演出與八位成員專屬動物角色全圖鑑
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs pl-12">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('lightstick', {
                        group: 'skz',
                        lightstickColor: 'redwhite',
                      })
                    }
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-skz-red text-on-skz-red font-label text-label-sm hover:brightness-95 cursor-pointer"
                  >
                    官方手燈展示 →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('members', { group: 'skz' })}
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
                  >
                    SKZOO 圖鑑 →
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="pt-gutter-xs text-center">
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              資料收錄更新至 2024 年 · TWICE &amp; Stray Kids 歷年專輯與大事記
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
