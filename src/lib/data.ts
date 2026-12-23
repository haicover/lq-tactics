import rawChampions from "@/data/champions.json";
import rawItems from "@/data/items.json";
import rawRunes from "@/data/runes.json";
import rawRuneBranches from "@/data/rune-branches.json";
import { ROLES, TIERS } from "@/data/roles";
import type {
  Champion,
  Item,
  RawChampion,
  Role,
  Rune,
  RuneBranchInfo,
  RunePage,
  Tier,
} from "@/types";

export const items = rawItems as Item[];
export const runes = rawRunes as Rune[];
export const runeBranches = rawRuneBranches as RuneBranchInfo[];

const itemMap = new Map<string, Item>(items.map((item) => [item.id, item]));
const runeMap = new Map<string, Rune>(runes.map((rune) => [rune.id, rune]));

export function getItem(id: string): Item | undefined {
  return itemMap.get(id);
}

export function getRune(id: string): Rune | undefined {
  return runeMap.get(id);
}

export function resolveItems(ids: string[]): Item[] {
  return ids.map((id) => itemMap.get(id)).filter((x): x is Item => Boolean(x));
}

function resolveRunePage(raw: RawChampion["runePage"]): RunePage | undefined {
  if (!raw) return undefined;
  const keystone = runeMap.get(raw.keystone);
  if (!keystone) return undefined;
  const main = raw.main
    .map((id) => runeMap.get(id))
    .filter((x): x is Rune => Boolean(x));
  const secondary = raw.secondary
    .map((id) => runeMap.get(id))
    .filter((x): x is Rune => Boolean(x));
  return {
    mainBranch: raw.mainBranch,
    keystone,
    main,
    secondary,
    why: raw.why,
  };
}

export const champions: Champion[] = (rawChampions as RawChampion[]).map(
  (raw) => {
    const runePage = resolveRunePage(raw.runePage);
    const firstBuildItems = raw.builds?.[0]
      ? resolveItems(raw.builds[0].items)
      : [];
    const flatRunes: Rune[] = runePage
      ? [runePage.keystone, ...runePage.main, ...runePage.secondary]
      : [];

    return {
      id: raw.id,
      name: raw.name,
      title: raw.title,
      role: raw.role,
      tier: raw.tier,
      thumb: raw.thumb,
      splash: raw.splash,
      playstyle: raw.playstyle,
      meta: raw.meta ?? false,
      tags: raw.tags ?? [],
      builds: raw.builds ?? [],
      runePage,
      tips: raw.tips ?? [],
      build: {
        items: firstBuildItems,
        runes: flatRunes,
      },
    };
  }
);

const championMap = new Map<string, Champion>(
  champions.map((champ) => [champ.id, champ])
);

export function getChampion(id: string | null | undefined): Champion | undefined {
  if (!id) return undefined;
  return championMap.get(id);
}

export function championsByRole(role: Role): Champion[] {
  return champions.filter((champ) => champ.role === role);
}

export function hasCompleteBuild(champion: Champion): boolean {
  return Boolean(champion.builds && champion.builds.length > 0);
}

export const roleCounts: Record<Role, number> = ROLES.reduce(
  (acc, role) => {
    acc[role] = champions.filter((c) => c.role === role).length;
    return acc;
  },
  {} as Record<Role, number>
);

export function getDefaultTiers(): Record<Tier, string[]> {
  return TIERS.reduce(
    (acc, tier) => {
      acc[tier] = champions.filter((c) => c.tier === tier).map((c) => c.id);
      return acc;
    },
    {} as Record<Tier, string[]>
  );
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}
