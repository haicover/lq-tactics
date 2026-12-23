"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PICK_BAN_STATS } from "@/data/meta-insights";
import { getChampion } from "@/lib/data";
import { ROLE_META, ROLES } from "@/data/roles";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";
import type { Role } from "@/types";

export function PickBanStatsView() {
  const [role, setRole] = useState<Role | "ALL">("ALL");
  const [sortBy, setSortBy] = useState<"banRate" | "pickRate" | "winRate">("banRate");

  const rows = useMemo(() => {
    return PICK_BAN_STATS.map((stat) => ({
      ...stat,
      champion: getChampion(stat.championId),
    }))
      .filter((x) => Boolean(x.champion))
      .filter((x) => role === "ALL" || x.champion!.role === role)
      .sort((a, b) => b[sortBy] - a[sortBy]);
  }, [role, sortBy]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-3.5">
        <ToggleGroup
          value={[role]}
          onValueChange={(vals) => {
            const last = vals[vals.length - 1];
            setRole(!last ? "ALL" : (last as Role | "ALL"));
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

        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-slate-400">Sắp xếp:</span>
          {[
            { id: "banRate" as const, label: "Ban %" },
            { id: "pickRate" as const, label: "Pick %" },
            { id: "winRate" as const, label: "Win %" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSortBy(opt.id)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-semibold transition-colors ${
                sortBy === opt.id
                  ? "border-[#3DD6F5]/70 bg-[#3DD6F5]/15 text-[#3DD6F5]"
                  : "border-[#2A3145] bg-[#141926] text-slate-300 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-[#2A3145] bg-[#141926] text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Tướng</th>
              <th className="px-4 py-3">Tỷ lệ cấm (Ban)</th>
              <th className="px-4 py-3">Tỷ lệ chọn (Pick)</th>
              <th className="px-4 py-3">Tỷ lệ thắng (Win)</th>
              <th className="px-4 py-3 text-right">Xu hướng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A3145]/70">
            {rows.map((row, idx) => {
              const champ = row.champion!;
              return (
                <tr
                  key={row.championId}
                  className="transition-colors hover:bg-[#222839]/60"
                >
                  <td className="font-heading px-4 py-3 text-base font-bold text-[#F5C542]">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/trang-bi?champ=${champ.id}`}
                      className="flex items-center gap-2.5 group"
                    >
                      <img
                        src={champ.thumb}
                        alt={champ.name}
                        width={36}
                        height={36}
                        className="size-9 rounded-lg border border-[#2A3145] object-cover object-top"
                      />
                      <div>
                        <p className="font-heading text-base leading-none font-bold text-white uppercase group-hover:text-[#F5C542]">
                          {champ.name}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <TierBadge tier={champ.tier} size="sm" />
                          <RoleBadge role={champ.role} size="xs" />
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-11 font-semibold text-[#FCA5A5] tabular-nums">
                        {row.banRate.toFixed(1)}%
                      </span>
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-[#222839]">
                        <div
                          style={{ width: `${Math.min(100, row.banRate)}%` }}
                          className="h-full rounded-full bg-[#E5484D]"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-11 font-semibold text-[#3DD6F5] tabular-nums">
                        {row.pickRate.toFixed(1)}%
                      </span>
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-[#222839]">
                        <div
                          style={{ width: `${Math.min(100, row.pickRate * 2.5)}%` }}
                          className="h-full rounded-full bg-[#3DD6F5]"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-emerald-300 tabular-nums">
                    {row.winRate.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-right">
                    {row.trend === "up" ? (
                      <span className="inline-flex items-center gap-0.5 text-emerald-400">
                        <ArrowUp className="size-3.5" /> Tăng
                      </span>
                    ) : row.trend === "down" ? (
                      <span className="inline-flex items-center gap-0.5 text-[#FCA5A5]">
                        <ArrowDown className="size-3.5" /> Giảm
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-slate-400">
                        <Minus className="size-3.5" /> Ổn định
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500">
        * Số liệu Pick / Ban / Win mang tính tổng hợp tham khảo cộng đồng để mô phỏng xu hướng meta hàng tuần.
      </p>
    </div>
  );
}
