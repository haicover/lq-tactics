"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { champions, normalizeText } from "@/lib/data";
import { ROLE_META, ROLES } from "@/data/roles";
import ChampionCard from "@/components/champion/ChampionCard";
import type { Role } from "@/types";

interface DraftGridProps {
  role: Role | null;
  onRoleChange: (role: Role | null) => void;
  usedIds: Set<string>;
  disabledAll: boolean;
  onSelectChampion: (championId: string) => void;
}

export function DraftGrid({
  role,
  onRoleChange,
  usedIds,
  disabledAll,
  onSelectChampion,
}: DraftGridProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return champions.filter((c) => {
      if (role && c.role !== role) return false;
      if (q && !normalizeText(c.name).includes(q) && !normalizeText(c.title).includes(q)) {
        return false;
      }
      return true;
    });
  }, [role, query]);

  return (
    <div className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ToggleGroup
          value={[role ?? "ALL"]}
          onValueChange={(vals) => {
            const last = vals[vals.length - 1];
            onRoleChange(!last || last === "ALL" ? null : (last as Role));
          }}
          spacing={1}
          className="flex-wrap"
        >
          <ToggleGroupItem
            value="ALL"
            className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
          >
            Tất cả
          </ToggleGroupItem>
          {ROLES.map((r) => (
            <ToggleGroupItem
              key={r}
              value={r}
              className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
            >
              {ROLE_META[r].label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div className="relative w-full sm:w-56">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tướng để ban/pick..."
            className="h-8 border-[#2A3145] bg-[#141926] pl-8 text-xs text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {filtered.map((champ) => {
            const isUsed = usedIds.has(champ.id);
            return (
              <ChampionCard
                key={champ.id}
                champion={champ}
                size="md"
                crossed={isUsed}
                disabled={isUsed || disabledAll}
                onClick={(c) => onSelectChampion(c.id)}
              />
            );
          })}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-slate-400">
          Không tìm thấy tướng nào phù hợp với bộ lọc hiện tại.
        </p>
      )}
    </div>
  );
}
