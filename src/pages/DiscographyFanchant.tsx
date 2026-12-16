import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { DISC_DATA } from '../data/discography';
import { SafeImage } from '../components/ImageWithFallback';
import type { AlbumFilter, DiscographySubTab, GroupId } from '../types';

interface DiscographyFanchantProps {
  group: GroupId;
  subTab: DiscographySubTab;
  selectedAlbumIdx: number | null;
  onChangeGroup: (group: GroupId) => void;
  onChangeSubTab: (tab: DiscographySubTab) => void;
  onSelectAlbum: (idx: number | null) => void;
}

const FILTER_OPTIONS: Array<{ key: AlbumFilter; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'full', label: '正規專輯' },
  { key: 'mini', label: '迷你專輯' },
  { key: 'jp', label: '日本專輯' },
];

export function DiscographyFanchant({
  group,
  subTab,
  selectedAlbumIdx,
  onChangeGroup,
  onChangeSubTab,
  onSelectAlbum,
}: DiscographyFanchantProps) {
  const [albumFilter, setAlbumFilter] = useState<AlbumFilter>('all');
  const [expandedTrackIdx, setExpandedTrackIdx] = useState<number>(0);

  const data = DISC_DATA[group];
  const isTwice = group === 'twice';

  const handleGroupSwitch = (next: GroupId) => {
    setAlbumFilter('all');
    setExpandedTrackIdx(0);
    onSelectAlbum(null);
    onChangeGroup(next);
  };

  const handleOpenAlbum = (idx: number) => {
    setExpandedTrackIdx(0);
    onSelectAlbum(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredAlbums = data.albums
    .map((album, idx) => ({ album, idx }))
    .filter(({ album }) => albumFilter === 'all' || album.cat === albumFilter);

  const activeAlbum =
    selectedAlbumIdx !== null ? data.albums[selectedAlbumIdx] ?? null : null;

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
              專輯與歌單
            </span>
          </div>
          <div
            role="tablist"
            aria-label="選擇團體專輯"
            className="inline-flex p-gutter-xs bg-surface-container-low rounded-full border border-outline-variant shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isTwice}
              onClick={() => handleGroupSwitch('twice')}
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
              onClick={() => handleGroupSwitch('skz')}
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

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col px-gutter-lg py-gutter-lg gap-gutter-lg">
        {/* Sub-tabs: 專輯排序 | 熱門歌曲 */}
        <div role="tablist" aria-label="音樂內容分類" className="grid grid-cols-2 border-b border-outline-variant">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'albums'}
            onClick={() => onChangeSubTab('albums')}
            className={`min-h-[44px] inline-flex items-center justify-center gap-gutter-xs py-gutter-sm font-label text-label-lg whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'albums'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              album
            </span>
            <span>專輯排序</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'hits'}
            onClick={() => onChangeSubTab('hits')}
            className={`min-h-[44px] inline-flex items-center justify-center gap-gutter-xs py-gutter-sm font-label text-label-lg whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'hits'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              music_note
            </span>
            <span>熱門歌曲</span>
          </button>
        </div>

        {/* TAB 1: Chronological Discography */}
        {subTab === 'albums' ? (
          <section role="tabpanel" className="flex flex-col gap-gutter-md">
            {activeAlbum ? (
              /* Album Detail & Tracklist View */
              <div className="flex flex-col gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onSelectAlbum(null)}
                  className="self-start min-h-[38px] inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>返回專輯排序</span>
                </button>

                <div className="p-gutter-md rounded-lg border border-outline-variant bg-surface-container-low flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm tabular-nums ${
                        isTwice
                          ? 'bg-twice-apricot text-on-twice-apricot'
                          : 'bg-skz-black text-on-skz-black'
                      }`}
                    >
                      {activeAlbum.seq} · {activeAlbum.type}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {activeAlbum.date}
                    </span>
                  </div>
                  <h1 className="font-headline text-headline-md text-on-surface">
                    {activeAlbum.title}
                  </h1>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {activeAlbum.story}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md">
                    收錄歌曲 · 歌詞與中文翻譯
                  </h2>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    全專共 {activeAlbum.tracks.length} 首收錄曲
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {activeAlbum.tracks.map((track, tIdx) => {
                    const isOpen = tIdx === expandedTrackIdx;
                    return (
                      <article
                        key={track.no + track.title}
                        className="rounded-lg border border-outline-variant bg-surface overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTrackIdx(isOpen ? -1 : tIdx)
                          }
                          aria-expanded={isOpen}
                          className="w-full p-gutter-md flex items-center justify-between gap-gutter-sm text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <span className="font-label text-label-sm tabular-nums text-on-surface-variant shrink-0">
                              {track.no}
                            </span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-title text-title-md text-on-surface">
                                {track.title}
                              </span>
                              <span className="font-label text-label-sm text-primary">
                                中文譯名：{track.zhTitle}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-gutter-xs shrink-0">
                            {track.isTitle ? (
                              <span
                                className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
                                  isTwice
                                    ? 'bg-twice-magenta text-on-twice-magenta'
                                    : 'bg-skz-red text-on-skz-red'
                                }`}
                              >
                                主打
                              </span>
                            ) : null}
                            <span
                              className="material-symbols-outlined text-title-md text-on-surface-variant"
                              aria-hidden="true"
                            >
                              {isOpen ? 'expand_less' : 'expand_more'}
                            </span>
                          </div>
                        </button>

                        {isOpen ? (
                          <div className="px-gutter-md pb-gutter-md pt-gutter-xs flex flex-col gap-gutter-sm bg-surface-container-low border-t border-outline-variant">
                            <div className="p-gutter-sm rounded-md bg-surface border border-outline-variant flex flex-col gap-gutter-xs">
                              <span className="font-label text-label-sm text-primary uppercase">
                                歌詞與中文翻譯
                              </span>
                              {track.lyrics.map((line, lIdx) => (
                                <div
                                  key={lIdx}
                                  className="flex flex-col gap-0.5 py-gutter-xs border-b border-outline-variant last:border-b-0"
                                >
                                  {line.sec ? (
                                    <span className="font-label text-label-sm text-primary pt-1">
                                      {line.sec}
                                    </span>
                                  ) : null}
                                  <p className="font-body text-body-sm font-semibold text-on-surface whitespace-pre-line">
                                    {line.orig}
                                  </p>
                                  <p className="font-body text-body-sm text-on-surface-variant whitespace-pre-line">
                                    {line.zh}
                                  </p>
                                </div>
                              ))}
                            </div>
                            {track.story ? (
                              <div className="p-gutter-sm rounded-md bg-surface border border-outline-variant flex flex-col gap-gutter-xs">
                                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                                  歌曲小故事
                                </span>
                                <p className="font-body text-body-sm text-on-surface text-pretty">
                                  {track.story}
                                </p>
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Albums List */
              <>
                <div className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex items-center gap-gutter-md">
                  <SafeImage
                    src={isTwice ? ASSETS.twiceAlbumCover : ASSETS.skzAlbumCover}
                    alt="可愛專輯黑膠唱片插畫"
                    className="w-16 h-16 rounded-md object-cover shrink-0 border border-outline-variant"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <h1 className="font-headline text-headline-md">
                      {data.albumsTitle}
                    </h1>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      正規 · 迷你 · 日本專輯全收錄，點擊看全曲目與歌詞翻譯
                    </span>
                    <span className="self-start inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-on-surface-variant tabular-nums">
                      資料收錄更新至 2024 年
                    </span>
                  </div>
                </div>

                <div
                  className="flex flex-wrap gap-gutter-xs"
                  role="group"
                  aria-label="專輯類型篩選"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const active = albumFilter === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setAlbumFilter(opt.key)}
                        className={`min-h-[34px] px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors ${
                          active
                            ? isTwice
                              ? 'bg-twice-magenta text-on-twice-magenta'
                              : 'bg-skz-red text-on-skz-red'
                            : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <ol className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-lg bg-surface overflow-hidden">
                  {filteredAlbums.map(({ album, idx }) => (
                    <li key={album.seq + album.title}>
                      <button
                        type="button"
                        onClick={() => handleOpenAlbum(idx)}
                        className="w-full text-left flex flex-col gap-gutter-xs p-gutter-md hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-gutter-md w-full">
                          <div className="flex items-center gap-gutter-md min-w-0">
                            <span
                              className={`font-label text-label-sm tabular-nums px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
                                isTwice
                                  ? 'bg-twice-apricot text-on-twice-apricot'
                                  : 'bg-skz-black text-on-skz-black'
                              }`}
                            >
                              {album.seq}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-title text-title-md truncate">
                                {album.title}
                              </h3>
                              <p className="font-body text-body-sm text-on-surface-variant truncate">
                                {album.type} · 主打〈{album.track}〉
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-gutter-xs shrink-0">
                            <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface tabular-nums">
                              {album.date.split('.')[0]} 年
                            </span>
                            <span className="font-label text-label-sm text-on-surface-variant tabular-nums hidden sm:inline">
                              {album.date}
                            </span>
                            <span
                              className="material-symbols-outlined text-title-md text-on-surface-variant"
                              aria-hidden="true"
                            >
                              chevron_right
                            </span>
                          </div>
                        </div>
                        <p className="font-body text-body-sm text-on-surface pl-12 text-pretty">
                          {album.story}
                        </p>
                        <div className="pl-12 pt-gutter-xs">
                          <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary">
                            查看全專 {album.tracks.length} 首收錄曲、歌詞與中文翻譯 →
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>
        ) : (
          /* TAB 2: Hit Songs */
          <section role="tabpanel" className="flex flex-col gap-gutter-md">
            <SafeImage
              src={ASSETS.concertCrowd}
              alt="演唱會應援燈海插畫"
              className="w-full h-28 md:h-40 object-cover rounded-lg border border-outline-variant"
            />
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md">{data.hitsTitle}</h2>
              <span className="font-label text-label-sm text-on-surface-variant shrink-0 tabular-nums">
                精選 {data.hits.length} 首 · 更新至 2024 年
              </span>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {data.hits.map((hit) => (
                <article
                  key={hit.title}
                  className="p-gutter-md rounded-lg border border-outline-variant bg-surface-container-low flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-title text-title-md">{hit.title}</h3>
                      <span className="font-label text-label-sm text-primary">
                        中文譯名：{hit.zhTitle}
                      </span>
                    </div>
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm shrink-0 ${
                        isTwice
                          ? 'bg-twice-magenta text-on-twice-magenta'
                          : 'bg-skz-red text-on-skz-red'
                      }`}
                    >
                      {hit.tag}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {hit.desc}
                  </p>
                  <div className="mt-gutter-xs p-gutter-sm rounded-md bg-surface border border-outline-variant">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      {hit.story}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
