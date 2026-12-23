import type { RunePage } from "@/types";
import { RuneIcon } from "./RuneIcon";
import { cn } from "@/lib/utils";

interface RuneBlockProps {
  runePage: RunePage;
  className?: string;
}

export function RuneBlock({ runePage, className }: RuneBlockProps) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-[#2A3145] bg-[#141926]/85 p-4",
        className
      )}
    >
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[#F5C542]/25 bg-[#1A1F2E]/80 p-4">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-[#F5C542] uppercase">
              Nhánh chính
            </span>
            <span className="rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 px-2.5 py-0.5 text-xs font-semibold text-[#F5C542]">
              {runePage.mainBranch}
            </span>
          </div>

          <div className="flex flex-wrap items-start justify-around gap-4">
            <RuneIcon rune={runePage.keystone} size={64} />
            {runePage.main.map((rune) => (
              <RuneIcon key={rune.id} rune={rune} size={48} />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#3DD6F5]/20 bg-[#1A1F2E]/80 p-4">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-[#3DD6F5] uppercase">
              3 nhánh phụ
            </span>
            <span className="text-[11px] text-slate-400">Bổ trợ</span>
          </div>

          <div className="flex flex-wrap items-start justify-around gap-4">
            {runePage.secondary.map((rune) => (
              <RuneIcon key={rune.id} rune={rune} size={48} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#2A3145]/80 bg-[#1A1F2E]/70 p-3">
        <p className="mb-1 text-[11px] font-semibold tracking-wider text-[#F5C542] uppercase">
          Vì sao chọn nhánh này
        </p>
        <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          {runePage.why}
        </p>
      </div>
    </div>
  );
}
