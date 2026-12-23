"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, RefreshCw } from "lucide-react";
import { PATCH_NOTES } from "@/data/meta-insights";
import { getChampion } from "@/lib/data";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";
import { cn } from "@/lib/utils";

export function PatchNotesView() {
  return (
    <div className="flex flex-col gap-6">
      {PATCH_NOTES.map((patch, idx) => (
        <section
          key={patch.version}
          className="rounded-2xl border border-[#2A3145] bg-[#1A1F2E]/90 p-5 shadow-lg sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#2A3145] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading rounded-lg bg-[#F5C542]/15 px-2.5 py-0.5 text-sm font-bold text-[#F5C542]">
                  {patch.version}
                </span>
                <span className="text-xs text-slate-400">{patch.date}</span>
                {idx === 0 && (
                  <span className="rounded-full bg-[#E5484D] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    Mới cập nhật
                  </span>
                )}
              </div>
              <h2 className="font-heading mt-2 text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                {patch.title}
              </h2>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {patch.highlight}
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {patch.changes.map((chg) => {
              const champ = getChampion(chg.championId);
              if (!champ) return null;
              const isBuff = chg.type === "buff";
              const isNerf = chg.type === "nerf";
              return (
                <article
                  key={`${patch.version}-${chg.championId}`}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border bg-[#141926]/90 p-3.5",
                    isBuff
                      ? "border-emerald-500/35"
                      : isNerf
                        ? "border-[#E5484D]/35"
                        : "border-[#3DD6F5]/35"
                  )}
                >
                  <Link href={`/trang-bi?champ=${champ.id}`} className="shrink-0">
                    <img
                      src={champ.thumb}
                      alt={champ.name}
                      width={52}
                      height={52}
                      className="size-[52px] rounded-xl border border-[#2A3145] object-cover object-top transition-transform hover:scale-105"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Link
                        href={`/trang-bi?champ=${champ.id}`}
                        className="font-heading text-lg leading-none font-bold tracking-wide text-white uppercase hover:text-[#F5C542]"
                      >
                        {champ.name}
                      </Link>
                      <TierBadge tier={champ.tier} size="sm" />
                      <RoleBadge role={champ.role} size="xs" />
                      <span
                        className={cn(
                          "ml-auto inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                          isBuff
                            ? "bg-emerald-500/20 text-emerald-300"
                            : isNerf
                              ? "bg-[#E5484D]/20 text-[#FCA5A5]"
                              : "bg-[#3DD6F5]/20 text-[#3DD6F5]"
                        )}
                      >
                        {isBuff ? (
                          <ArrowUpRight className="size-3" />
                        ) : isNerf ? (
                          <ArrowDownRight className="size-3" />
                        ) : (
                          <RefreshCw className="size-2.5" />
                        )}
                        {isBuff ? "BUFF" : isNerf ? "NERF" : "ĐIỀU CHỈNH"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-200">{chg.summary}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      <strong className="text-[#F5C542]">Ảnh hưởng:</strong>{" "}
                      {chg.impact}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {patch.systemNotes.length > 0 && (
            <div className="mt-4 rounded-xl border border-[#2A3145] bg-[#0F1420]/80 p-3.5">
              <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#3DD6F5] uppercase">
                <FileText className="size-3.5" aria-hidden="true" />
                Điều chỉnh hệ thống
              </p>
              <ul className="list-disc space-y-1 pl-4 text-xs text-slate-300">
                {patch.systemNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
