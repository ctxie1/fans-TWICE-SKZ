export interface TwiceLightstickColor {
  id: string;
  name: string;
  colorName: string;
  hex: string;
  pos: string | null;
}

export interface SkzLightstickPreset {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  hex: string;
  cardClass: string;
}

export const TWICE_COLORS: TwiceLightstickColor[] = [
  { id: 'official', name: '官方雙色 (Apricot × Magenta)', colorName: '杏桃色 × 螢光洋紅', hex: '#FF5EA2', pos: null },
  { id: 'nayeon', name: '林娜璉 NAYEON', colorName: '天藍色 (Sky Blue)', hex: '#49C5F6', pos: '5% 2%' },
  { id: 'jeongyeon', name: '俞定延 JEONGYEON', colorName: '草綠色 (Yellow Green)', hex: '#B7D332', pos: '50% 2%' },
  { id: 'momo', name: '平井桃 MOMO', colorName: '粉紅色 (Pink)', hex: '#FF82A3', pos: '95% 2%' },
  { id: 'sana', name: '湊崎紗夏 SANA', colorName: '紫羅蘭 (Purple)', hex: '#9B6BFF', pos: '5% 47%' },
  { id: 'jihyo', name: '朴志效 JIHYO', colorName: '杏桃色 (Apricot)', hex: '#FCC89B', pos: '50% 47%' },
  { id: 'mina', name: '名井南 MINA', colorName: '薄荷綠 (Mint)', hex: '#6CE2C8', pos: '95% 47%' },
  { id: 'dahyun', name: '金多賢 DAHYUN', colorName: '純白色 (White)', hex: '#FFFFFF', pos: '5% 92%' },
  { id: 'chaeyoung', name: '孫彩瑛 CHAEYOUNG', colorName: '草莓紅 (Red)', hex: '#E62038', pos: '50% 92%' },
  { id: 'tzuyu', name: '周子瑜 TZUYU', colorName: '寶藍色 (Blue)', hex: '#2F7CF6', pos: '95% 92%' },
];

export const SKZ_PRESETS: SkzLightstickPreset[] = [
  {
    id: 'redwhite',
    title: '紅白經典羅盤',
    subtitle: '主打歌標準應援',
    description: 'Stray Kids 官方黑紅白主燈效，指南針指向 STAY',
    hex: '#D51F26',
    cardClass: 'bg-skz-red text-on-skz-red',
  },
  {
    id: 'dark',
    title: '暗黑重拍模式',
    subtitle: '麻辣味曲風專用',
    description: '高反差純白強光配合〈神메뉴〉重拍節奏',
    hex: '#FFFFFF',
    cardClass: 'bg-skz-black text-on-skz-black',
  },
];
