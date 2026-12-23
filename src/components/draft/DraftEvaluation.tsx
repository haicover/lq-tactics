import { Trophy } from "lucide-react";
import type { TeamEvaluation } from "@/lib/draft";

interface DraftEvaluationProps {
  blue: TeamEvaluation;
  red: TeamEvaluation;
}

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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#F5C542]/15 text-[#F5C542]">
            <Trophy className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-2xl leading-none font-bold tracking-wide text-white uppercase">
              Đánh giá đội hình
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Tính điểm dựa trên bậc Tier của 5 tướng mỗi đội (S=4, A=3, B=2, C=1)
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#F5C542]/50 bg-[#F5C542]/12 px-3 py-1 text-xs font-bold text-[#F5C542]">
          {winner}
        </span>
      </div>

      {/* Comparison bar */}
      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
          <span className="font-heading text-[#3DD6F5]">
            BLUE: {blue.score}/100
          </span>
          <span className="font-heading text-[#E5484D]">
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

      {/* Two summary cards */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[#3DD6F5]/30 bg-[#0F1420]/80 p-3.5">
          <p className="mb-1 text-xs font-bold tracking-wider text-[#3DD6F5] uppercase">
            Nhận xét Blue Team
          </p>
          <p className="text-sm leading-relaxed text-slate-200">{blue.summary}</p>
        </div>
        <div className="rounded-xl border border-[#E5484D]/30 bg-[#0F1420]/80 p-3.5">
          <p className="mb-1 text-xs font-bold tracking-wider text-[#E5484D] uppercase">
            Nhận xét Red Team
          </p>
          <p className="text-sm leading-relaxed text-slate-200">{red.summary}</p>
        </div>
      </div>
    </div>
  );
}
