"use client";

import { useState } from "react";
import { ArrowDownAZ, Flame, Layers, Leaf, Sparkles, Sun } from "lucide-react";
import { runeBranches, runes } from "@/lib/data";
import { RuneIcon } from "@/components/champion/RuneIcon";
import { cn } from "@/lib/utils";
import type { Rune } from "@/types";

function getBranchIcon(slug: string) {
  switch (slug) {
    case "vuc-hon-mang":
      return Flame;
    case "thap-quang-minh":
      return Sun;
    case "rung-nguyen-sinh":
      return Leaf;
    default:
      return Sparkles;
  }
}

function RuneLevelRow({
  label,
  list,
  size,
  color,
}: {
  label: string;
  list: Rune[];
  size: number;
  color: string;
}) {
  if (list.length === 0) return null;
  return (
    <div className="flex flex-col gap-2.5">
      <p
        style={{ color }}
        className="text-[11px] font-bold tracking-wider uppercase"
      >
        {label} ({list.length})
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((rune) => (
          <div
            key={rune.id}
            className="flex items-start gap-3 rounded-xl border border-[#2A3145] bg-[#141926]/90 p-3"
          >
            <div className="shrink-0">
              <RuneIcon rune={rune} size={size} showName={false} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-lg leading-tight font-bold tracking-wide text-white uppercase">
                {rune.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {rune.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RuneCatalog() {
  const [view, setView] = useState<"branches" | "az">("branches");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
            <Sparkles className="size-7 text-[#F5C542]" aria-hidden="true" />
            <span>
              HỆ THỐNG <span className="text-[#F5C542]">PHÙ HIỆU A → Z</span>
            </span>
          </h1>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            Đầy đủ {runes.length} phù hiệu chính thức kèm icon và ảnh nền 4 thế lực gốc từ Garena Liên Quân Mobile.
          </p>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-xl border border-[#2A3145] bg-[#1A1F2E] p-1">
          <button
            type="button"
            onClick={() => setView("branches")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
              view === "branches"
                ? "bg-[#F5C542] text-[#0F1420]"
                : "text-slate-300 hover:text-white"
            )}
          >
            <Layers className="size-3.5" aria-hidden="true" />
            <span>Theo 4 Thế lực</span>
          </button>
          <button
            type="button"
            onClick={() => setView("az")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
              view === "az"
                ? "bg-[#3DD6F5] text-[#0F1420]"
                : "text-slate-300 hover:text-white"
            )}
          >
            <ArrowDownAZ className="size-3.5" aria-hidden="true" />
            <span>Danh sách A → Z ({runes.length})</span>
          </button>
        </div>
      </div>

      {view === "az" ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {runes.map((rune) => {
            const branchInfo = runeBranches.find((b) => b.name === rune.branch);
            const color = branchInfo?.color || "#3DD6F5";
            return (
              <article
                key={rune.id}
                className="card-hover flex items-start gap-3.5 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-3.5"
              >
                <div className="shrink-0">
                  <RuneIcon rune={rune} size={56} showName={false} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h2 className="font-heading text-lg leading-tight font-bold tracking-wide text-white uppercase">
                      {rune.name}
                    </h2>
                    <span
                      style={{
                        color,
                        backgroundColor: `${color}1A`,
                        borderColor: `${color}55`,
                      }}
                      className="rounded-md border px-1.5 py-px text-[10px] font-semibold"
                    >
                      {rune.branch}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] font-semibold text-slate-400">
                    Cấp {rune.level ?? (rune.tier === "keystone" ? 3 : 1)}
                    {rune.tier === "keystone" ? " · Phù hiệu trung tâm" : ""}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {rune.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {runeBranches.map((branch) => {
            const Icon = getBranchIcon(branch.slug);
            const branchRunes = runes.filter((r) => r.branch === branch.name);
            const lvl3 = branchRunes.filter(
              (r) => r.level === 3 || r.tier === "keystone"
            );
            const lvl2 = branchRunes.filter((r) => r.level === 2);
            const lvl1 = branchRunes.filter(
              (r) => r.level === 1 || (!r.level && r.tier === "minor")
            );

            return (
              <section
                key={branch.slug}
                style={{ borderColor: `${branch.color}44` }}
                className="overflow-hidden rounded-2xl border bg-[#1A1F2E]/90 shadow-lg"
              >
                {/* Banner with official Garena faction artwork */}
                <div className="relative h-32 w-full overflow-hidden border-b border-[#2A3145] sm:h-36">
                  {branch.background && (
                    <img
                      src={branch.background}
                      alt={branch.name}
                      loading="lazy"
                      className="size-full object-cover object-center opacity-70"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420]/95 via-[#0F1420]/70 to-[#0F1420]/30" />
                  <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-2 p-5">
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          color: branch.color,
                          backgroundColor: `${branch.color}22`,
                          borderColor: `${branch.color}66`,
                        }}
                        className="flex size-11 items-center justify-center rounded-xl border backdrop-blur-xs"
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2
                          style={{ color: branch.color }}
                          className="font-heading text-2xl leading-none font-bold tracking-wide uppercase sm:text-3xl"
                        >
                          {branch.name}
                        </h2>
                        <p className="mt-1 text-xs text-slate-200">
                          {branch.suitableFor}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#2A3145] bg-[#0F1420]/85 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-xs">
                      {branchRunes.length} phù hiệu
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-5 p-5">
                  <RuneLevelRow
                    label="Cấp III — Phù hiệu trung tâm (Keystone)"
                    list={lvl3}
                    size={58}
                    color="#F5C542"
                  />
                  <RuneLevelRow
                    label="Cấp II — Cường hóa"
                    list={lvl2}
                    size={48}
                    color={branch.color}
                  />
                  <RuneLevelRow
                    label="Cấp I — Khởi đầu"
                    list={lvl1}
                    size={48}
                    color="#94A3B8"
                  />
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
