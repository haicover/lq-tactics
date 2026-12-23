"use client";

import { useState } from "react";
import { META_TIMELINE, TIMELINE_SEASONS } from "@/data/meta-insights";
import { getChampion } from "@/lib/data";
import { TIER_META } from "@/data/roles";
import { TierBadge } from "@/components/champion/TierBadge";
import type { Tier } from "@/types";
import { cn } from "@/lib/utils";

const TIER_Y: Record<Tier, number> = { S: 28, A: 72, B: 116, C: 160 };

export function MetaTimelineView() {
  const [selectedId, setSelectedId] = useState(META_TIMELINE[0].championId);
  const selectedEntry =
    META_TIMELINE.find((e) => e.championId === selectedId) ?? META_TIMELINE[0];
  const selectedChamp = getChampion(selectedEntry.championId);

  const xs = [60, 220, 380, 540];
  const points = TIMELINE_SEASONS.map((season, i) => ({
    season,
    tier: selectedEntry.history[season],
    x: xs[i],
    y: TIER_Y[selectedEntry.history[season]],
  }));
  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  return (
    <div className="flex flex-col gap-5">
      {/* SVG chart card */}
      <div className="rounded-2xl border border-[#2A3145] bg-[#1A1F2E]/90 p-5 shadow-lg">
        {selectedChamp && (
          <div className="mb-4 flex flex-wrap items-center gap-3.5">
            <img
              src={selectedChamp.thumb}
              alt={selectedChamp.name}
              width={56}
              height={56}
              className="size-14 rounded-xl border-2 border-[#F5C542] object-cover object-top"
            />
            <div>
              <h2 className="font-heading text-2xl leading-none font-bold text-white uppercase">
                Lịch sử Tier: <span className="text-[#F5C542]">{selectedChamp.name}</span>
              </h2>
              <p className="mt-1 text-xs text-slate-300">{selectedEntry.note}</p>
            </div>
          </div>
        )}

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 600 205"
            className="h-auto w-full min-w-[460px] max-w-[760px]"
            role="img"
            aria-label="Biểu đồ lịch sử tier qua các mùa"
          >
            {(["S", "A", "B", "C"] as Tier[]).map((t) => (
              <g key={t}>
                <line
                  x1="36"
                  y1={TIER_Y[t]}
                  x2="575"
                  y2={TIER_Y[t]}
                  stroke="#2A3145"
                  strokeDasharray="4 4"
                />
                <text
                  x="16"
                  y={TIER_Y[t] + 5}
                  fill={TIER_META[t].color}
                  fontSize="14"
                  fontWeight="700"
                >
                  {t}
                </text>
              </g>
            ))}

            <path
              d={pathD}
              fill="none"
              stroke="#F5C542"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((p) => (
              <g key={p.season}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="8"
                  fill="#0F1420"
                  stroke={TIER_META[p.tier].color}
                  strokeWidth="3"
                />
                <text
                  x={p.x}
                  y={192}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="12"
                >
                  {p.season}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Champion selector cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {META_TIMELINE.map((entry) => {
          const champ = getChampion(entry.championId);
          if (!champ) return null;
          const active = entry.championId === selectedEntry.championId;
          const startTier = entry.history[TIMELINE_SEASONS[0]];
          const endTier = entry.history[TIMELINE_SEASONS[TIMELINE_SEASONS.length - 1]];
          return (
            <button
              key={entry.championId}
              type="button"
              onClick={() => setSelectedId(entry.championId)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-[14px] border bg-[#1A1F2E] p-3 text-left transition-all",
                active
                  ? "border-[#F5C542] bg-[#F5C542]/12 shadow-[0_0_16px_rgba(245,197,66,0.16)]"
                  : "border-[#2A3145] hover:border-[#3DD6F5]/60"
              )}
            >
              <img
                src={champ.thumb}
                alt={champ.name}
                width={44}
                height={44}
                className="size-11 rounded-xl border border-[#2A3145] object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <p className="font-heading truncate text-lg leading-none font-bold text-white uppercase">
                  {champ.name}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                  <TierBadge tier={startTier} size="sm" />
                  <span>→</span>
                  <TierBadge tier={endTier} size="sm" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
