import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { SKZ_PRESETS, TWICE_COLORS } from '../data/lightstick';
import { SafeImage, SpriteCrop } from '../components/ImageWithFallback';
import type { GroupId, PageId } from '../types';

interface LightstickSimulatorProps {
  group: GroupId;
  initialColorId?: string;
  initialMemberIdx?: number;
  onChangeGroup: (group: GroupId) => void;
  onNavigate: (page: PageId, opts?: { group?: GroupId }) => void;
}

type LightMode = 'steady' | 'pulse' | 'blink';

export function LightstickSimulator({
  group,
  initialColorId,
  initialMemberIdx,
  onChangeGroup,
  onNavigate,
}: LightstickSimulatorProps) {
  const resolveInitialTwiceIdx = () => {
    if (initialColorId) {
      const idx = TWICE_COLORS.findIndex((c) => c.id === initialColorId);
      if (idx >= 0) return idx;
    }
    if (
      typeof initialMemberIdx === 'number' &&
      initialMemberIdx >= 0 &&
      initialMemberIdx < TWICE_COLORS.length - 1
    ) {
      return initialMemberIdx + 1;
    }
    return 0;
  };

  const [activeTwiceIdx, setActiveTwiceIdx] = useState<number>(resolveInitialTwiceIdx);
  const [activeSkzPresetIdx, setActiveSkzPresetIdx] = useState<number>(
    initialColorId === 'dark' ? 1 : 0
  );
  const [lightMode, setLightMode] = useState<LightMode>('steady');

  const isTwice = group === 'twice';
  const currentTwiceColor = TWICE_COLORS[activeTwiceIdx] ?? TWICE_COLORS[0];
  const currentSkzPreset = SKZ_PRESETS[activeSkzPresetIdx] ?? SKZ_PRESETS[0];

  const activeHex = isTwice ? currentTwiceColor.hex : currentSkzPreset.hex;
  const activeTitle = isTwice ? currentTwiceColor.name : currentSkzPreset.title;
  const activeSub = isTwice
    ? `應援燈色：${currentTwiceColor.colorName}`
    : currentSkzPreset.description;
  const modeBadgeText = isTwice
    ? currentTwiceColor.colorName.split(' ')[0]
    : currentSkzPreset.title.slice(0, 4);

  const animClass =
    lightMode === 'pulse'
      ? 'mode-pulse'
      : lightMode === 'blink'
      ? 'mode-blink'
      : '';

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col pb-24">
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home', { group })}
              aria-label="返回首頁總覽"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <span className="font-headline text-headline-md text-on-surface tracking-tight whitespace-nowrap">
              官方手燈
            </span>
          </div>
          <div
            role="tablist"
            aria-label="選擇手燈型號"
            className="inline-flex p-gutter-xs bg-surface-container-low rounded-full border border-outline-variant shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isTwice}
              onClick={() => onChangeGroup('twice')}
              className={`min-h-[32px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                isTwice
                  ? 'bg-twice-magenta text-on-twice-magenta'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              CANDYBONG ∞
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isTwice}
              onClick={() => onChangeGroup('skz')}
              className={`min-h-[32px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                !isTwice
                  ? 'bg-skz-red text-on-skz-red'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Nachimbong
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col px-gutter-lg py-gutter-lg gap-gutter-lg">
        {/* Official Lightstick Showcase */}
        <section
          aria-label="官方手燈展示"
          className="rounded-lg bg-skz-black text-on-skz-black p-gutter-lg flex flex-col items-center gap-gutter-md border border-outline-variant"
        >
          <div className="w-full flex items-center justify-between gap-gutter-xs">
            <span className="font-label text-label-sm uppercase">
              {isTwice ? 'TWICE · CANDYBONG ∞' : 'STRAY KIDS · NACHIMBONG V2'}
            </span>
            <span
              className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                isTwice
                  ? 'bg-twice-magenta text-on-twice-magenta'
                  : 'bg-skz-red text-on-skz-red'
              }`}
            >
              {modeBadgeText}
            </span>
          </div>

          {/* Preview Frame */}
          <div
            className={`w-48 h-48 rounded-lg bg-skz-black flex items-center justify-center overflow-hidden transition-shadow duration-surface-enter ${animClass}`}
            style={{
              borderColor: activeHex,
              borderWidth: '3px',
              borderStyle: 'solid',
              boxShadow: `0 0 28px ${activeHex}80`,
            }}
          >
            {isTwice ? (
              currentTwiceColor.pos === null ? (
                <SpriteCrop
                  src={ASSETS.twiceCandybong}
                  size="cover"
                  position="center"
                  alt="TWICE 官方雙色 CANDYBONG ∞"
                  className="w-44 h-44 rounded-md"
                />
              ) : (
                <SpriteCrop
                  src={ASSETS.twiceCandybong9Chart}
                  size="310% 370%"
                  position={currentTwiceColor.pos}
                  alt={`${currentTwiceColor.name} 專屬手燈燈色`}
                  className="w-44 h-44 rounded-md"
                />
              )
            ) : (
              <SafeImage
                src={ASSETS.skzNachimbong}
                alt="Stray Kids Nachimbong v2"
                className="w-44 h-44 object-contain"
              />
            )}
          </div>

          {/* Active Color Info */}
          <div className="text-center flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-md">{activeTitle}</h1>
            <p className="font-body text-body-sm opacity-80">{activeSub}</p>
          </div>

          {/* Interactive Light Mode Toggle */}
          <div
            role="group"
            aria-label="燈效閃爍模式"
            className="inline-flex p-gutter-xs bg-white/10 rounded-full gap-gutter-xs"
          >
            {(
              [
                { key: 'steady', label: '恆亮模式' },
                { key: 'pulse', label: '呼吸應援' },
                { key: 'blink', label: '節奏閃爍' },
              ] as const
            ).map((m) => {
              const active = lightMode === m.key;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setLightMode(m.key)}
                  className={`min-h-[32px] px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? isTwice
                        ? 'bg-twice-magenta text-on-twice-magenta'
                        : 'bg-skz-red text-on-skz-red'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </section>

        {isTwice ? (
          /* TWICE 9-Member Color Selector */
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-xs">
              <h2 className="font-headline text-headline-md">
                九位成員應援燈色切換
              </h2>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                9 色 + 官方
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-sm">
              {TWICE_COLORS.map((color, idx) => {
                const active = idx === activeTwiceIdx;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setActiveTwiceIdx(idx)}
                    className={`p-gutter-sm rounded-lg text-left flex flex-col gap-gutter-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-twice-magenta text-on-twice-magenta ring-2 ring-twice-magenta'
                        : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-xs">
                      <span
                        className="inline-block w-3 h-3 rounded-full border border-outline-variant shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-title text-title-md truncate">
                        {color.name}
                      </span>
                    </div>
                    <span className="font-label text-label-sm opacity-80">
                      {color.colorName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Official 9-Color Chart Reference */}
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                CANDYBONG ∞ 官方九色對照表
              </span>
              <SafeImage
                src={ASSETS.twiceCandybong9Chart}
                alt="TWICE CANDYBONG ∞ 官方九位成員燈色表"
                className="w-full rounded-lg border border-outline-variant object-cover"
              />
            </div>
          </section>
        ) : (
          /* Stray Kids Nachimbong Controls */
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-xs">
              <h2 className="font-headline text-headline-md">
                Nachimbong v2 應援模式
              </h2>
              <span className="font-label text-label-sm text-on-surface-variant">
                羅盤核心
              </span>
            </div>

            <SafeImage
              src={ASSETS.concertCrowd}
              alt="演唱會應援燈海插畫"
              className="w-full h-28 md:h-40 object-cover rounded-lg border border-outline-variant"
            />

            <div className="grid grid-cols-2 gap-gutter-sm">
              {SKZ_PRESETS.map((preset, idx) => {
                const active = idx === activeSkzPresetIdx;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActiveSkzPresetIdx(idx)}
                    className={`p-gutter-md rounded-lg text-left flex flex-col gap-gutter-xs transition-all cursor-pointer ${
                      preset.cardClass
                    } ${active ? 'ring-2 ring-primary' : 'opacity-90 hover:opacity-100'}`}
                  >
                    <span className="font-title text-title-md">{preset.title}</span>
                    <span className="font-body text-body-sm">{preset.subtitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md">演唱會中控小提示</span>
              <p className="font-body text-body-sm text-on-surface-variant">
                進入演唱會場館前，請透過官方 App 綁定座位與藍牙，開演後手燈會隨舞台音樂自動變換紅、白與多色燈效。
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
