export type Role = "Top" | "Jungle" | "Mid" | "ADC" | "Support";

export type Tier = "S" | "A" | "B" | "C";

export type ItemType =
  | "attack"
  | "magic"
  | "defense"
  | "boots"
  | "jungle"
  | "support";

export type ChampionTag =
  | "Sát thủ"
  | "Đấu sĩ"
  | "Đỡ đòn"
  | "Pháp sư"
  | "Xạ thủ"
  | "Trợ thủ";

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  icon?: string;
  desc: string;
  itemTier?: "Cao cấp" | "Trung cấp" | "Cơ bản";
  gold?: number;
  stats?: string[];
}

export interface RuneBranchInfo {
  id: string;
  slug: string;
  name: string;
  suitableFor: string;
  description: string;
  color: string;
  background: string;
}

export interface Rune {
  id: string;
  name: string;
  branch: string;
  tier: "keystone" | "minor";
  level?: 1 | 2 | 3;
  desc: string;
  icon?: string;
}

export interface BuildSet {
  id: string;
  name: string;
  items: string[]; // item ids (6 món)
  why: string;
}

export interface RawRunePage {
  mainBranch: string;
  keystone: string; // rune id
  main: string[]; // minor rune ids trong nhánh chính
  secondary: string[]; // đúng 3 minor rune ids
  why: string;
}

export interface RunePage {
  mainBranch: string;
  keystone: Rune;
  main: Rune[];
  secondary: Rune[]; // đúng 3 phù hiệu phụ
  why: string;
}

export interface RawChampion {
  id: string;
  name: string;
  title: string;
  role: Role;
  tier: Tier;
  thumb: string;
  splash: string;
  playstyle: string;
  meta?: boolean;
  tags?: ChampionTag[];
  builds?: BuildSet[];
  runePage?: RawRunePage;
  tips?: string[];
}

export interface Champion {
  id: string;
  name: string;
  title: string;
  role: Role;
  tier: Tier;
  thumb: string;
  splash: string;
  build: { items: Item[]; runes: Rune[] };
  playstyle: string;
  meta?: boolean;
  tags?: ChampionTag[];
  builds?: BuildSet[];
  runePage?: RunePage;
  tips?: string[];
}

export interface PlaystyleTrend {
  name: string;
  description: string;
  championIds: string[];
}

export interface MacroTip {
  title: string;
  content: string;
}

export interface RolePlaystyleData {
  role: Role;
  heroChampionId: string;
  title: string;
  description: string;
  missions: string[];
  trends: PlaystyleTrend[];
  macroTips: MacroTip[];
  featured: string[];
}
