import { AlertTriangle, CheckCircle2, Trophy } from "lucide-react";
import type { TeamEvaluation } from "@/lib/draft";

interface DraftEvaluationProps {
  blue: TeamEvaluation;
  red: TeamEvaluation;
}

const METRIC_ROWS: {
  key: keyof TeamEvaluation["metrics"];
  label: string;
}[] = [
  { key: "physical", label: "Sát thương vật lý" },
  { key: "magic", label: "Sát thương phép" },
  { key: "tankiness", label: "Chống chịu (Tank)" },
  { key: "cc", label: "Khống chế (CC)" },
  { key: "mobility", label: "Cơ động & Đảo cánh" },
];

export function DraftEvaluation({ blue, red }: DraftEvaluationProps) {
  const total = Math.max(1, blue.score + red.score);
  const bluePct = Math.round((blue.score / total) * 100);
  const winner =
    blue.score > red.score
      ? "Blue Team nhỉnh hơn"
      : red.score > blue.score
        ? "Red Team nhỉnh hơn"
        : "Hai đội cân sức";

  return (
    <div className="rounded-[14px] border border-[#F5C542]/45 bg-gradient-to-br from-[#1A1F2E] via-[#141926] to-[#1A1F2E] p-5 shadow-xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#F5C542]/15 text-[#F5C542]">
            <Trophy className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-2xl leading-none font-bold tracking-wide text-white uppercase">
              Team Composition Analyzer
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Phân tích sức mạnh tổng thể, cân bằng Vật lý/Phép, chống chịu, khống chế và thiếu hụt đội hình
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#F5C542]/50 bg-[#F5C542]/12 px-3 py-1 text-xs font-bold text-[#F5C542]">
          {winner}
        </span>
      </div>

      {/* Overall score comparison bar */}
      <div className="mb-6">
        <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
          <span className="font-heading text-lg text-[#3DD6F5]">
            BLUE: {blue.score}/100
          </span>
          <span className="font-heading text-lg text-[#E5484D]">
            RED: {red.score}/100
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#222839]">
          <div
            style={{ width: `${bluePct}%` }}
            className="bg-gradient-to-r from-[#0E7490] to-[#3DD6F5] transition-all duration-500"
          />
          <div
            style={{ width: `${100 - bluePct}%` }}
            className="bg-gradient-to-r from-[#E5484D] to-[#991B1B] transition-all duration-500"
          />
        </div>
      </div>

      {/* 5 Tactical Pillar Bars */}
      <div className="mb-6 rounded-xl border border-[#2A3145] bg-[#0F1420]/75 p-4">
        <p className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          So sánh 5 chỉ số đội hình
        </p>
        <div className="flex flex-col gap-3">
          {METRIC_ROWS.map((row) => {
            const bVal = blue.metrics[row.key];
            const rVal = red.metrics[row.key];
            return (
              <div
                key={row.key}
                className="flex flex-col gap-1.5 sm:grid sm:grid-cols-[1fr_160px_1fr] sm:items-center sm:gap-3"
              >
                <span className="text-center text-[11px] font-semibold text-slate-200 sm:order-2">
                  {row.label}
                </span>

                <div className="grid grid-cols-2 items-center gap-3 sm:contents">
                  <div className="flex items-center justify-end gap-2 sm:order-1">
                    <span className="font-heading text-sm font-bold text-[#3DD6F5] tabular-nums">
                      {bVal}
                    </span>
                    <div className="flex h-2 w-full max-w-[160px] justify-end overflow-hidden rounded-full bg-[#222839]">
                      <div
                        style={{ width: `${bVal}%` }}
                        className="rounded-full bg-[#3DD6F5] transition-all duration-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:order-3">
                    <div className="flex h-2 w-full max-w-[160px] overflow-hidden rounded-full bg-[#222839]">
                      <div
                        style={{ width: `${rVal}%` }}
                        className="rounded-full bg-[#E5484D] transition-all duration-500"
                      />
                    </div>
                    <span className="font-heading text-sm font-bold text-[#E5484D] tabular-nums">
                      {rVal}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team breakdown cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { evalData: blue, title: "Phân tích Blue Team", accent: "#3DD6F5", border: "border-[#3DD6F5]/30" },
          { evalData: red, title: "Phân tích Red Team", accent: "#E5484D", border: "border-[#E5484D]/30" },
        ].map(({ evalData, title, accent, border }) => (
          <div
            key={evalData.side}
            className={`flex flex-col gap-3 rounded-xl border ${border} bg-[#0F1420]/80 p-4`}
          >
            <div className="flex items-center justify-between">
              <p
                style={{ color: accent }}
                className="text-xs font-bold tracking-wider uppercase"
              >
                {title}
              </p>
              <span className="rounded bg-[#1A1F2E] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                S:{evalData.tierCounts.S} · A:{evalData.tierCounts.A} · B:{evalData.tierCounts.B} · C:{evalData.tierCounts.C}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-200">
              {evalData.summary}
            </p>

            {evalData.strengths.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {evalData.strengths.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    {s}
                  </span>
                ))}
              </div>
            )}

            {evalData.warnings.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {evalData.warnings.map((w) => (
                  <span
                    key={w}
                    className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 text-[11px] font-medium text-amber-300"
                  >
                    <AlertTriangle className="size-3" aria-hidden="true" />
                    {w}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
