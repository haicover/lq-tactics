"use client";

import { useMemo, useState } from "react";
import { ArrowDownAZ, Layers, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ROLE_META, ROLES } from "@/data/roles";
import { champions, hasCompleteBuild, normalizeText } from "@/lib/data";
import { RoleIcon } from "@/components/champion/RoleIcon";
import { TierBadge } from "@/components/champion/TierBadge";
import type { Champion, Role } from "@/types";
import { cn } from "@/lib/utils";

interface ChampionPickerProps {
  selectedId: string;
  filterRole: Role | null;
  onSelect: (championId: string) => void;
}

export function ChampionPicker({
  selectedId,
  filterRole,
  onSelect,
}: ChampionPickerProps) {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sortMode, setSortMode] = useState<"role" | "az">("role");

  const visibleRoles = useMemo(
    () => (filterRole ? [filterRole] : ROLES),
    [filterRole]
  );
  const selectedChampion = champions.find((c) => c.id === selectedId);
  const selectedRole = selectedChampion?.role ?? "Jungle";
  const targetRole = filterRole ?? selectedRole;
  const [openRoles, setOpenRoles] = useState<string[]>([targetRole]);

  const builtCount = useMemo(
    () => champions.filter((c) => hasCompleteBuild(c)).length,
    []
  );

  const normalizedQuery = normalizeText(query);

  const suggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    return champions
      .filter(
        (c) =>
          normalizeText(c.name).includes(normalizedQuery) ||
          normalizeText(c.title).includes(normalizedQuery) ||
          normalizeText(c.role).includes(normalizedQuery)
      )
      .slice(0, 12);
  }, [normalizedQuery]);

  const flatFiltered = useMemo(() => {
    return champions.filter((c) => {
      if (filterRole && c.role !== filterRole) return false;
      if (!normalizedQuery) return true;
      return (
        normalizeText(c.name).includes(normalizedQuery) ||
        normalizeText(c.title).includes(normalizedQuery) ||
        normalizeText(c.role).includes(normalizedQuery)
      );
    });
  }, [filterRole, normalizedQuery]);

  const filteredRoles = useMemo(() => {
    return visibleRoles
      .map((role) => {
        const list = champions.filter((c) => {
          if (c.role !== role) return false;
          if (!normalizedQuery) return true;
          return (
            normalizeText(c.name).includes(normalizedQuery) ||
            normalizeText(c.title).includes(normalizedQuery) ||
            normalizeText(c.role).includes(normalizedQuery)
          );
        });
        return { role, list };
      })
      .filter((group) => !normalizedQuery || group.list.length > 0);
  }, [visibleRoles, normalizedQuery]);

  const activeAccordionValues = normalizedQuery
    ? filteredRoles.map((g) => g.role)
    : openRoles.includes(targetRole)
      ? openRoles
      : [...openRoles, targetRole];

  const handlePick = (champ: Champion) => {
    onSelect(champ.id);
    setOpenRoles((prev) =>
      prev.includes(champ.role) ? prev : [...prev, champ.role]
    );
    setQuery("");
    setDropdownOpen(false);
  };

  const renderChampionRow = (champ: Champion) => {
    const active = champ.id === selectedId;
    const ready = hasCompleteBuild(champ);
    return (
      <button
        key={champ.id}
        type="button"
        onClick={() => onSelect(champ.id)}
        className={cn(
          "flex w-full cursor-pointer items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#F5C542]",
          active
            ? "border-[#F5C542] bg-[#F5C542]/12 shadow-[0_0_16px_rgba(245,197,66,0.16)]"
            : "border-transparent hover:border-[#2A3145] hover:bg-[#1A1F2E]"
        )}
      >
        <img
          src={champ.thumb}
          alt={champ.name}
          width={40}
          height={40}
          className={cn(
            "size-10 shrink-0 rounded-lg border object-cover object-top",
            active ? "border-[#F5C542]" : "border-[#2A3145]"
          )}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "truncate text-sm font-semibold",
                active ? "text-[#F5C542]" : "text-slate-100"
              )}
            >
              {champ.name}
            </span>
            {ready && (
              <Sparkles
                className="size-3 shrink-0 text-[#3DD6F5]"
                aria-label="Có build đầy đủ"
              />
            )}
          </div>
          <p className="truncate text-[10px] text-slate-400">
            {sortMode === "az" ? `${champ.role} · ` : ""}
            {ready ? `${champ.builds?.length} bộ build` : "Đang cập nhật"}
          </p>
        </div>
        <TierBadge tier={champ.tier} size="sm" />
      </button>
    );
  };

  return (
    <aside className="flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-3.5 lg:sticky lg:top-[88px] lg:max-h-[calc(100dvh-110px)] lg:overflow-y-auto">
      {/* Autocomplete search */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setDropdownOpen(true);
          }}
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => window.setTimeout(() => setDropdownOpen(false), 160)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && suggestions.length > 0) {
              e.preventDefault();
              handlePick(suggestions[0]);
            }
          }}
          placeholder={`Tìm trong ${champions.length} tướng...`}
          className="h-10 rounded-xl border-[#2A3145] bg-[#141926] pl-9 text-sm text-slate-100 placeholder:text-slate-500"
        />

        {dropdownOpen && query.trim().length > 0 && (
          <div className="absolute right-0 left-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-[#2A3145] bg-[#141926] p-1.5 shadow-2xl">
            {suggestions.length > 0 ? (
              suggestions.map((champ) => (
                <button
                  key={champ.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handlePick(champ)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg p-2 text-left transition-colors hover:bg-[#222839]"
                >
                  <img
                    src={champ.thumb}
                    alt={champ.name}
                    width={32}
                    height={32}
                    className="size-8 rounded-lg border border-[#2A3145] object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {champ.name}
                    </p>
                    <p className="truncate text-[10px] text-slate-400">
                      {champ.role} · {champ.title}
                    </p>
                  </div>
                  <TierBadge tier={champ.tier} size="sm" />
                </button>
              ))
            ) : (
              <p className="px-3 py-4 text-center text-xs text-slate-400">
                Không tìm thấy tướng phù hợp
              </p>
            )}
          </div>
        )}
      </div>

      {/* View mode toggle + legend */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-1 rounded-lg border border-[#2A3145] bg-[#141926] p-0.5">
          <button
            type="button"
            onClick={() => setSortMode("role")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors",
              sortMode === "role"
                ? "bg-[#F5C542] text-[#0F1420]"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Layers className="size-3" aria-hidden="true" />
            <span>Vai trò</span>
          </button>
          <button
            type="button"
            onClick={() => setSortMode("az")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors",
              sortMode === "az"
                ? "bg-[#3DD6F5] text-[#0F1420]"
                : "text-slate-400 hover:text-white"
            )}
          >
            <ArrowDownAZ className="size-3" aria-hidden="true" />
            <span>A → Z</span>
          </button>
        </div>

        <span className="text-[10px] text-slate-400">
          {builtCount}/{champions.length} đủ build
        </span>
      </div>

      {/* Flat A-Z list OR Role Accordion */}
      {sortMode === "az" ? (
        flatFiltered.length > 0 ? (
          <div className="flex flex-col gap-1">
            {flatFiltered.map(renderChampionRow)}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#2A3145] bg-[#141926]/65 px-3 py-6 text-center text-xs text-slate-400">
            Không có tướng nào khớp với &ldquo;{query}&rdquo;.
          </p>
        )
      ) : filteredRoles.length > 0 ? (
        <Accordion
          multiple
          value={activeAccordionValues}
          onValueChange={(vals) => {
            if (!normalizedQuery) {
              setOpenRoles(vals as string[]);
            }
          }}
          className="flex flex-col gap-2"
        >
          {filteredRoles.map(({ role, list }) => {
            const meta = ROLE_META[role];
            return (
              <AccordionItem
                key={role}
                value={role}
                className="overflow-hidden rounded-xl border border-[#2A3145]/90 bg-[#141926]/80"
              >
                <AccordionTrigger className="cursor-pointer px-3 py-2.5 text-xs font-bold tracking-wider text-slate-200 uppercase hover:text-white hover:no-underline">
                  <span className="flex items-center gap-2">
                    <span style={{ color: meta.color }}>
                      <RoleIcon role={role} className="size-4" />
                    </span>
                    <span>{meta.label}</span>
                    <span className="rounded bg-[#222839] px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                      {list.length}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-2 pb-2">
                  <div className="flex flex-col gap-1">
                    {list.map(renderChampionRow)}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      ) : (
        <p className="rounded-xl border border-dashed border-[#2A3145] bg-[#141926]/65 px-3 py-6 text-center text-xs text-slate-400">
          Không có tướng nào khớp với &ldquo;{query}&rdquo;.
        </p>
      )}
    </aside>
  );
}
