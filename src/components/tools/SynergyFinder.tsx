"use client";

import { useMemo, useState } from "react";
import { HeartHandshake, Lightbulb, Sparkles } from "lucide-react";
import { champions, getChampion } from "@/lib/data";
import { evaluateSynergy } from "@/lib/counters";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";

export function SynergyFinder() {
  const [champAId, setChampAId] = useState("dolia");
  const [champBId, setChampBId] = useState("heino");

  const champA = getChampion(champAId) ?? champions[0];
  const champB = getChampion(champBId) ?? champions[1];
  const result = useMemo(
    () => evaluateSynergy(champA, champB),
    [champA, champB]
  );

  const scoreColor =
    result.score >= 86
      ? "#F5C542"
      : result.score >= 74
        ? "#22C55E"
        : result.score >= 60
          ? "#3DD6F5"
          : "#E5484D";

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
        {[
          { label: "Tướng 1", value: champAId, setter: setChampAId, champ: champA, accent: "#3DD6F5" },
          null,
          { label: "Tướng 2", value: champBId, setter: setChampBId, champ: champB, accent: "#F5C542" },
        ].map((slot, idx) =>
          slot === null ? (
            <div
              key={`sep-${idx}`}
              className="mx-auto flex size-12 items-center justify-center rounded-full border border-[#F5C542]/40 bg-[#F5C542]/12 text-[#F5C542]"
            >
              <HeartHandshake className="size-6" aria-hidden="true" />
            </div>
          ) : (
            <div
              key={slot.label}
              className="flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-4"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ color: slot.accent }}
                  className="text-xs font-bold tracking-wider uppercase"
                >
                  {slot.label}
                </span>
                <select
                  value={slot.value}
                  onChange={(e) => slot.setter(e.target.value)}
                  className="h-9 max-w-[200px] rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-white outline-none focus:border-[#F5C542]"
                >
                  {champions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.role})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3.5">
                <img
                  src={slot.champ.thumb}
                  alt={slot.champ.name}
                  width={72}
                  height={72}
                  className="size-[72px] rounded-xl border-2 border-[#2A3145] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading truncate text-2xl font-bold tracking-wide text-white uppercase">
                    {slot.champ.name}
                  </h3>
                  <p className="truncate text-xs text-slate-400">
                    {slot.champ.title}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <TierBadge tier={slot.champ.tier} size="sm" />
                    <RoleBadge role={slot.champ.role} size="md" />
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Synergy Result Card */}
      <div className="rounded-2xl border border-[#2A3145] bg-gradient-to-br from-[#1A1F2E] via-[#141926] to-[#1A1F2E] p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Độ ăn ý chiến thuật
            </p>
            <h3
              style={{ color: scoreColor }}
              className="font-heading mt-1 text-3xl font-bold tracking-wide uppercase"
            >
              {result.label}
            </h3>
          </div>
          <div className="text-right">
            <span
              style={{ color: scoreColor }}
              className="font-heading text-5xl leading-none font-bold tabular-nums"
            >
              {result.score}
            </span>
            <span className="font-heading text-xl text-slate-500">/100</span>
          </div>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#222839]">
          <div
            style={{ width: `${result.score}%`, backgroundColor: scoreColor }}
            className="h-full rounded-full transition-all duration-500"
          />
        </div>

        <ul className="mt-5 flex flex-col gap-2">
          {result.reasons.map((r) => (
            <li
              key={r}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
            >
              <Sparkles className="mt-1 size-3.5 shrink-0 text-[#F5C542]" aria-hidden="true" />
              <span>{r}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl border border-[#3DD6F5]/30 bg-[#3DD6F5]/8 p-3.5">
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#3DD6F5] uppercase">
            <Lightbulb className="size-3.5" aria-hidden="true" />
            Mẹo phối hợp combo
          </p>
          <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
            {result.comboTip}
          </p>
        </div>
      </div>

      {/* Quick iconic duos */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-400">Cặp đôi gợi ý:</span>
        {[
          ["dolia", "heino", "Dolia + Heino"],
          ["dolia", "zata", "Dolia + Zata"],
          ["aya", "hayate", "Aya + Hayate"],
          ["grakk", "krixi", "Grakk + Krixi"],
          ["baldum", "yue", "Baldum + Yue"],
          ["arum", "aleister", "Arum + Aleister"],
        ].map(([a, b, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setChampAId(a);
              setChampBId(b);
            }}
            className="cursor-pointer rounded-lg border border-[#2A3145] bg-[#1A1F2E] px-2.5 py-1 text-xs text-slate-200 transition-colors hover:border-[#F5C542]/60 hover:text-[#F5C542]"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
