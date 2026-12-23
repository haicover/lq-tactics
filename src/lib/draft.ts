import { getChampion } from "@/lib/data";
import { ROLES, TIER_META } from "@/data/roles";
import type { Champion, ChampionTag, Role } from "@/types";

export type TeamSide = "blue" | "red";
export type DraftActionType = "ban" | "pick";

export interface DraftStep {
  team: TeamSide;
  type: DraftActionType;
  index: number; // 0-based slot index within bans (0..2) or picks (0..4)
}

export const DRAFT_SEQUENCE: DraftStep[] = [
  // Giai đoạn Ban: xen kẽ B-R-B-R-B-R
  { team: "blue", type: "ban", index: 0 },
  { team: "red", type: "ban", index: 0 },
  { team: "blue", type: "ban", index: 1 },
  { team: "red", type: "ban", index: 1 },
  { team: "blue", type: "ban", index: 2 },
  { team: "red", type: "ban", index: 2 },
  // Giai đoạn Pick: rắn B-R-R-B-B-R-R-B-B-R
  { team: "blue", type: "pick", index: 0 },
  { team: "red", type: "pick", index: 0 },
  { team: "red", type: "pick", index: 1 },
  { team: "blue", type: "pick", index: 1 },
  { team: "blue", type: "pick", index: 2 },
  { team: "red", type: "pick", index: 2 },
  { team: "red", type: "pick", index: 3 },
  { team: "blue", type: "pick", index: 3 },
  { team: "blue", type: "pick", index: 4 },
  { team: "red", type: "pick", index: 4 },
];

export interface DraftStateData {
  bans: Record<TeamSide, (string | null)[]>;
  picks: Record<TeamSide, (string | null)[]>;
  step: number;
}

export function createEmptyDraftState(): DraftStateData {
  return {
    bans: {
      blue: [null, null, null],
      red: [null, null, null],
    },
    picks: {
      blue: [null, null, null, null, null],
      red: [null, null, null, null, null],
    },
    step: 0,
  };
}

export function getStepLabel(stepIndex: number): string {
  const step = DRAFT_SEQUENCE[stepIndex];
  if (!step) return "Hoàn tất draft";
  const teamLabel = step.team === "blue" ? "Blue" : "Red";
  const actionLabel = step.type === "ban" ? "ban" : "pick";
  return `${teamLabel} ${actionLabel} ${step.index + 1}`;
}

export function getUsedChampionIds(state: DraftStateData): Set<string> {
  const used = new Set<string>();
  for (const side of ["blue", "red"] as TeamSide[]) {
    for (const id of state.bans[side]) if (id) used.add(id);
    for (const id of state.picks[side]) if (id) used.add(id);
  }
  return used;
}

export interface TeamEvaluation {
  side: TeamSide;
  score: number; // 0..100
  rawPoints: number;
  tierCounts: Record<"S" | "A" | "B" | "C", number>;
  missingRoles: Role[];
  duplicateRoles: Role[];
  missingTags: ChampionTag[];
  summary: string;
}

export function evaluateTeam(side: TeamSide, pickIds: (string | null)[]): TeamEvaluation {
  const champs = pickIds
    .map((id) => getChampion(id))
    .filter((c): c is Champion => Boolean(c));

  const tierCounts: Record<"S" | "A" | "B" | "C", number> = { S: 0, A: 0, B: 0, C: 0 };
  const roleCountMap = new Map<Role, number>();
  const tagSet = new Set<ChampionTag>();

  let rawPoints = 0;
  for (const champ of champs) {
    rawPoints += TIER_META[champ.tier].score;
    tierCounts[champ.tier] += 1;
    roleCountMap.set(champ.role, (roleCountMap.get(champ.role) ?? 0) + 1);
    for (const tag of champ.tags ?? []) {
      tagSet.add(tag);
    }
  }

  const maxPoints = 20; // 5 x S(4)
  const score = Math.round((rawPoints / maxPoints) * 100);
  const missingRoles = ROLES.filter((role) => !roleCountMap.has(role));
  const duplicateRoles = ROLES.filter((role) => (roleCountMap.get(role) ?? 0) > 1);

  const keyTags: ChampionTag[] = ["Sát thủ", "Đỡ đòn", "Pháp sư", "Xạ thủ"];
  const missingTags = keyTags.filter((tag) => !tagSet.has(tag));

  const teamName = side === "blue" ? "Blue" : "Red";
  const strength =
    score >= 85
      ? "có đội hình rất mạnh"
      : score >= 72
        ? "có đội hình mạnh"
        : score >= 58
          ? "có đội hình cân bằng"
          : "cần cải thiện chất tướng";

  const notes: string[] = [];
  if (tierCounts.S >= 3) {
    notes.push(`sở hữu ${tierCounts.S} tướng tier S`);
  }
  if (missingTags.length > 0) {
    notes.push(`thiếu ${missingTags.slice(0, 2).join(", ").toLowerCase()}`);
  } else if (missingRoles.length === 0) {
    notes.push("đủ 5 vai trò rất tròn bài");
  }
  if (duplicateRoles.length > 0) {
    notes.push(`trùng vai trò ${duplicateRoles.join("/")}`);
  }

  const summary =
    notes.length > 0
      ? `${teamName} ${strength}, ${notes.join("; ")}.`
      : `${teamName} ${strength}.`;

  return {
    side,
    score,
    rawPoints,
    tierCounts,
    missingRoles,
    duplicateRoles,
    missingTags,
    summary,
  };
}

export function encodeDraft(state: DraftStateData): string {
  const payload = {
    bb: state.bans.blue,
    rb: state.bans.red,
    bp: state.picks.blue,
    rp: state.picks.red,
    s: state.step,
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function isValidChampOrNull(val: unknown): val is string | null {
  if (val === null) return true;
  return typeof val === "string" && Boolean(getChampion(val));
}

export function decodeDraft(encoded: string): DraftStateData | null {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + "=".repeat(padLen));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as {
      bb?: unknown;
      rb?: unknown;
      bp?: unknown;
      rp?: unknown;
      s?: unknown;
    };

    if (
      !Array.isArray(parsed.bb) ||
      parsed.bb.length !== 3 ||
      !parsed.bb.every(isValidChampOrNull) ||
      !Array.isArray(parsed.rb) ||
      parsed.rb.length !== 3 ||
      !parsed.rb.every(isValidChampOrNull) ||
      !Array.isArray(parsed.bp) ||
      parsed.bp.length !== 5 ||
      !parsed.bp.every(isValidChampOrNull) ||
      !Array.isArray(parsed.rp) ||
      parsed.rp.length !== 5 ||
      !parsed.rp.every(isValidChampOrNull)
    ) {
      return null;
    }

    const used = new Set<string>();
    for (const id of [...parsed.bb, ...parsed.rb, ...parsed.bp, ...parsed.rp]) {
      if (id) {
        if (used.has(id)) return null;
        used.add(id);
      }
    }

    const rawStep = typeof parsed.s === "number" ? Math.floor(parsed.s) : 0;
    const step = Math.max(0, Math.min(DRAFT_SEQUENCE.length, rawStep));

    return {
      bans: { blue: parsed.bb, red: parsed.rb },
      picks: { blue: parsed.bp, red: parsed.rp },
      step,
    };
  } catch {
    return null;
  }
}
