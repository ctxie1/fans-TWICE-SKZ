import type { GroupId } from '../types';

export interface HistoryTimelineEntry {
  year: string;
  title: string;
  desc: string;
}

export interface GroupHistoryData {
  id: GroupId;
  debutLabel: string;
  fandomBadge: string;
  name: string;
  intro: string;
  officialColorsTitle: string;
  lightstickTitle: string;
  milestones: Array<{
    title: string;
    period: string;
    desc: string;
    featured?: boolean;
  }>;
  subunit: {
    title: string;
    members: string;
    desc: string;
  };
  conceptsTitle: string;
  conceptsDesc: string;
  timelineRange: string;
  timeline: HistoryTimelineEntry[];
  awards: {
    stat1Num: string;
    stat1Label: string;
    stat2Num: string;
    stat2Label: string;
    highlightTitle: string;
    highlightDesc: string;
  };
}

export const GROUP_HISTORY: Record<GroupId, GroupHistoryData> = {
  twice: {
    id: 'twice',
    debutLabel: 'DEBUT 2015.10.20 · JYP',
    fandomBadge: '官方粉絲名 ONCE',
    name: 'TWICE (트와이스)',
    intro: '透過生存節目《SIXTEEN》組成的九人跨國女團，團名寓意「用耳朵帶來一次感動，再用眼睛帶來第二次感動」。',
    officialColorsTitle: '杏桃色 × 螢光洋紅',
    lightstickTitle: 'Candybong ∞',
    milestones: [
      {
        title: '《CHEER UP》&《TT》國民現象',
        period: '2016',
        desc: 'Sana「Shy Shy Shy」與雙手比「TT」手勢席捲全亞洲，奠定韓國國民女團地位。',
        featured: true,
      },
      {
        title: '全球體育場與日韓巨蛋巡演',
        period: '2023–2025',
        desc: '首個登上美國 SoFi / MetLife 體育場及日本日產體育場開唱的海外女團。',
      },
    ],
    subunit: {
      title: 'MISAMO（日本首支小分隊）',
      members: 'Mina · Sana · Momo',
      desc: '三位日籍成員組成，主打《Do not touch》《Identity》美術館名畫與高級訂製服美學，橫掃日本巨蛋巡演。',
    },
    conceptsTitle: '入坑必看三大經典造型時期',
    conceptsDesc: '《CHEER UP》青春學院運動風 → 《TT》萬聖節童話角色 → 《Feel Special》金色華麗女神禮服，每次回歸都完美駕馭全新概念。',
    timelineRange: '2015–2025',
    timeline: [
      { year: '2015', title: '《THE STORY BEGINS》正式出道', desc: '10.20 以〈Like OOH-AHH〉出道並逆襲榜單，奪下 MAMA 最佳女子新人獎。' },
      { year: '2016', title: '〈CHEER UP〉與〈TT〉橫掃音源年冠', desc: '奪下首座 MAMA 年度歌曲大賞，成為韓國國民女團代表。' },
      { year: '2017', title: '日本正式出道與正規一輯《twicetagram》', desc: '〈SIGNAL〉〈LIKEY〉連發，並登上日本 NHK 紅白歌合戰。' },
      { year: '2018', title: '〈What is Love?〉達成 MAMA 年度歌曲三連霸', desc: '〈Dance The Night Away〉〈YES or YES〉締造全年高人氣。' },
      { year: '2019', title: '〈FANCY〉&〈Feel Special〉曲風成熟轉型', desc: '展現更深層的情感與舞台魅力，展開首次大型世界巡演。' },
      { year: '2020–2021', title: '《Eyes wide open》與首支英文單曲〈The Feels〉', desc: '正式打入 Billboard Hot 100，拓展歐美主流市場。' },
      { year: '2022', title: '九人全員續約 & 娜璉〈POP!〉Solo 出道', desc: '打破七年魔咒全員續約 JYP，開啟個人與小分隊新篇章。' },
      { year: '2023', title: 'MISAMO 日本小分隊 & 北美體育場完售', desc: '榮獲 Billboard Women in Music 突破獎，志效 Solo 出道。' },
      { year: '2024–2025', title: '《With YOU-th》Billboard 200 冠軍與日產體育場', desc: '子瑜〈Run Away〉Solo 出道，寫下海外女團首度登上日本日產體育場紀錄。' },
    ],
    awards: {
      stat1Num: '121+',
      stat1Label: '韓國音樂節目一位總數',
      stat2Num: '18+',
      stat2Label: 'MAMA / 金唱片 / MMA 大賞累計',
      highlightTitle: 'Billboard Women in Music「Breakthrough」',
      highlightDesc: '史上首組獲頒告示牌女性音樂獎突破獎的 K-pop 女團，並於日本唱片大獎多次獲獎。',
    },
  },
  skz: {
    id: 'skz',
    debutLabel: 'DEBUT 2018.03.25 · JYP',
    fandomBadge: '官方粉絲名 STAY',
    name: 'Stray Kids (스트레이 키즈)',
    intro: '由隊長方燦親自挑選組成的八人自作曲男團，以製作小分隊 3RACHA 為核心，打造獨一無二的「麻辣味」音樂宇宙。',
    officialColorsTitle: '黑 × 紅 × 白',
    lightstickTitle: 'Nachimbong v2',
    milestones: [
      {
        title: "《神메뉴 (God's Menu)》麻辣曲風封神",
        period: '2020',
        desc: '廚師刀舞與 Felix 低音砲「DU DU DU」全球洗腦，MV 突破四億觀看。',
        featured: true,
      },
      {
        title: '《Kingdom》冠軍 & 歐美音樂節壓軸',
        period: '2021–2024',
        desc: 'Lollapalooza 巴黎、芝加哥與 BST Hyde Park 壓軸演出，現場實力圈粉無數。',
      },
    ],
    subunit: {
      title: '3RACHA（製作創作核心小分隊）',
      members: '方燦 · 彰彬 · HAN',
      desc: '包辦全團絕大多數詞曲與編曲製作，另外還有 DANCERACHA（Lee Know·鉉辰·Felix）與 VOCALRACHA（昇玟·I.N）三大特色分隊。',
    },
    conceptsTitle: '入坑必看三大經典造型時期',
    conceptsDesc: '《神메뉴》酷帥主廚制服 → 《소리꾼》改良現代韓服 → 《Chk Chk Boom》俐落街頭潮流西裝，融合民俗與前衛的高張力視覺美學。',
    timelineRange: '2018–2025',
    timeline: [
      { year: '2018', title: '《I am NOT》正式出道與新人獎大滿貫', desc: '03.25 以〈District 9〉出道，由成員親自詞曲創作，奪下多座新人獎。' },
      { year: '2019', title: '〈MIROH〉奪下首座音樂節目一位', desc: '展開首次海外巡演，確立八人編制並凝聚 STAY 強大團魂。' },
      { year: '2020', title: '正規一輯《GO生》〈神메뉴〉全球出圈', desc: '奠定「麻辣味曲風」代名詞，SKZOO 虛擬角色企劃於年底正式誕生。' },
      { year: '2021', title: '《Kingdom》奪冠 & 首張百萬銷量《NOEASY》', desc: '憑〈소리꾼〉寫下 JYP 首張單張百萬銷量專輯紀錄。' },
      { year: '2022', title: '《ODDINARY》與《MAXIDENT》雙奪 Billboard 200 冠軍', desc: '〈MANIAC〉〈CASE 143〉席捲歐美，成為三百萬銷量級男團。' },
      { year: '2023', title: '《★★★★★ (5-STAR)》五百萬預售 & 巨蛋巡演', desc: '榮獲 MTV VMA 與 BBMA 獎項肯定，〈락 (LALALALA)〉首登 Hot 100。' },
      { year: '2024–2025', title: '全員續約 &《ATE》《HOP》締造 Billboard 200 六連冠', desc: '全員提前續約 JYP，展開 dominATE 全球體育場世界巡迴演唱會。' },
    ],
    awards: {
      stat1Num: '6 連冠',
      stat1Label: 'Billboard 200 空降冠軍次數',
      stat2Num: '35+',
      stat2Label: '音樂節目一位與國際大獎',
      highlightTitle: 'MTV VMA 最佳 K-pop & Billboard 音樂獎最佳 K-pop 專輯',
      highlightDesc: '《★★★★★ (5-STAR)》榮獲 BBMA 最佳 K-pop 專輯與 MTV VMA 肯定，並多次奪得 AAA、MAMA 大獎。',
    },
  },
};
