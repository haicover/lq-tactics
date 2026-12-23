"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Crosshair, ExternalLink, Search, ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { champions, getChampion, normalizeText } from "@/lib/data";
import { getCounterPicks } from "@/lib/counters";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";
import { useChampionModalStore } from "@/stores/champion-modal";
import { cn } from "@/lib/utils";

export function CounterPickTool() {
  const [targetId, setTargetId] = useState("florentino");
  const [query, setQuery] = useState("");
  const openModal = useChampionModalStore((s) => s.open);

  const target = getChampion(targetId) ?? champions[0];
  const counters = useMemo(() => getCounterPicks(target), [target]);

  const filteredList = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return champions.slice(0, 30);
    return champions
      .filter(
        (c) =>
          normalizeText(c.name).includes(q) ||
          normalizeText(c.title).includes(q) ||
          normalizeText(c.role).includes(q)
      )
      .slice(0, 30);
  }, [query]);

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
      {/* Left: Enemy selector */}
      <div className="flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-4 lg:sticky lg:top-[88px]">
        <p className="font-heading flex items-center gap-1.5 text-sm font-bold tracking-wider text-[#E5484D] uppercase">
          <Crosshair className="size-4" aria-hidden="true" />
          <span>Chọn tướng đối phương</span>
        </p>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong 130 tướng..."
            className="h-9 border-[#2A3145] bg-[#141926] pl-9 text-xs text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="flex max-h-[420px] flex-col gap-1 overflow-y-auto pr-1">
          {filteredList.map((champ) => {
            const active = champ.id === target.id;
            return (
              <button
                key={champ.id}
                type="button"
                onClick={() => setTargetId(champ.id)}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all",
                  active
                    ? "border-[#E5484D] bg-[#E5484D]/14 shadow-[0_0_16px_rgba(229,72,77,0.18)]"
                    : "border-transparent hover:border-[#2A3145] hover:bg-[#141926]"
                )}
              >
                <img
                  src={champ.thumb}
                  alt={champ.name}
                  width={36}
                  height={36}
                  className="size-9 shrink-0 rounded-lg border border-[#2A3145] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {champ.name}
                  </p>
                  <p className="truncate text-[10px] text-slate-400">
                    {champ.role} · {champ.title}
                  </p>
                </div>
                <TierBadge tier={champ.tier} size="sm" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Recommended counter picks */}
      <div className="flex flex-col gap-5">
        {/* Target banner */}
        <div className="relative h-44 overflow-hidden rounded-2xl border border-[#E5484D]/45 bg-[#141926] shadow-xl">
          <img
            src={target.splash}
            alt={target.name}
            className="size-full object-cover object-[center_20%] opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420]/95 via-[#0F1420]/70 to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-3 p-5">
            <div>
              <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5484D]/50 bg-[#E5484D]/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#FCA5A5] uppercase">
                <ShieldAlert className="size-3" aria-hidden="true" />
                Mục tiêu cần khắc chế
              </span>
              <h2 className="font-heading text-3xl leading-none font-bold tracking-wider text-white uppercase sm:text-4xl">
                {target.name}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <TierBadge tier={target.tier} size="sm" />
                <RoleBadge role={target.role} size="md" />
              </div>
            </div>
            <Link
              href={`/trang-bi?champ=${target.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#2A3145] bg-[#141926]/90 px-3 text-xs font-semibold text-slate-200 hover:border-[#F5C542]/60 hover:text-[#F5C542]"
            >
              <span>Xem build của {target.name}</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Counter list */}
        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-2xl font-bold tracking-wide text-white uppercase">
            Top {counters.length} tướng khắc chế <span className="text-[#F5C542]">{target.name}</span>
          </h3>

          <div className="grid gap-3">
            {counters.map((item, idx) => {
              const badgeStyle =
                item.rating === "Khắc chế cứng"
                  ? "border-[#E5484D]/50 bg-[#E5484D]/15 text-[#FCA5A5]"
                  : item.rating === "Ưu thế lớn"
                    ? "border-[#F5C542]/50 bg-[#F5C542]/15 text-[#F5C542]"
                    : "border-[#3DD6F5]/50 bg-[#3DD6F5]/15 text-[#3DD6F5]";

              return (
                <div
                  key={item.champion.id}
                  className="card-hover flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5 sm:flex-1">
                    <span className="font-heading inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#222839] text-sm font-bold text-[#F5C542]">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal(item.champion.id)}
                      className="shrink-0 cursor-pointer rounded-xl transition-transform hover:scale-105"
                    >
                      <img
                        src={item.champion.thumb}
                        alt={item.champion.name}
                        width={64}
                        height={64}
                        className="size-16 rounded-xl border-2 border-[#3DD6F5]/60 object-cover object-top"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-heading text-xl leading-none font-bold tracking-wide text-white uppercase">
                          {item.champion.name}
                        </h4>
                        <TierBadge tier={item.champion.tier} size="sm" />
                        <RoleBadge role={item.champion.role} size="md" />
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase",
                            badgeStyle
                          )}
                        >
                          {item.rating}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                        {item.reason}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <Link
                      href={`/trang-bi?champ=${item.champion.id}`}
                      className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#F5C542] px-3 text-xs font-bold text-[#0F1420] hover:bg-[#ffd561]"
                    >
                      <span>Xem build</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => openModal(item.champion.id)}
                      className="cursor-pointer text-[11px] font-medium text-[#3DD6F5] hover:underline"
                    >
                      Mở nhanh
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
