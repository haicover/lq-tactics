"use client";

import { Ban, Shield } from "lucide-react";
import { getChampion } from "@/lib/data";
import { DRAFT_SEQUENCE, type TeamSide } from "@/lib/draft";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { cn } from "@/lib/utils";

interface TeamPanelProps {
  side: TeamSide;
  bans: (string | null)[];
  picks: (string | null)[];
  currentStepIndex: number;
}

export function TeamPanel({
  side,
  bans,
  picks,
  currentStepIndex,
}: TeamPanelProps) {
  const isBlue = side === "blue";
  const accent = isBlue ? "#3DD6F5" : "#E5484D";
  const currentStep = DRAFT_SEQUENCE[currentStepIndex];

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-[14px] border bg-[#1A1F2E]/90 p-4 shadow-lg",
        isBlue ? "border-[#3DD6F5]/35" : "border-[#E5484D]/35"
      )}
    >
      {/* Team header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#2A3145] pb-3">
        <div className="flex items-center gap-2">
          <span
            style={{ color: accent, backgroundColor: `${accent}1A` }}
            className="flex size-8 items-center justify-center rounded-lg"
          >
            <Shield className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              style={{ color: accent }}
              className="font-heading text-xl leading-none font-bold tracking-wider uppercase"
            >
              {isBlue ? "Blue Team" : "Red Team"}
            </h3>
            <p className="mt-0.5 text-[10px] text-slate-400">
              {isBlue ? "Đội chọn trước" : "Đội phản kèo"}
            </p>
          </div>
        </div>
        <span className="rounded-md border border-[#2A3145] bg-[#141926] px-2 py-0.5 text-[11px] font-medium text-slate-300">
          {picks.filter(Boolean).length}/5 Pick
        </span>
      </div>

      {/* Ban slots (3 x 48x48) */}
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          <Ban className="size-3 text-[#E5484D]" aria-hidden="true" />
          <span>Cấm (3)</span>
        </p>
        <div className={cn("flex gap-2.5", !isBlue && "justify-end")}>
          {bans.map((id, idx) => {
            const champ = getChampion(id);
            const isActiveSlot =
              currentStep?.team === side &&
              currentStep?.type === "ban" &&
              currentStep?.index === idx;

            return (
              <div
                key={idx}
                title={champ ? `Đã cấm: ${champ.name}` : `Slot ban ${idx + 1}`}
                className={cn(
                  "relative size-[48px] shrink-0 overflow-hidden rounded-[10px] bg-[#141926] transition-all",
                  champ
                    ? "border-2 border-[#E5484D]/80"
                    : "border-2 border-dashed border-[#2A3145]",
                  isActiveSlot &&
                    "animate-pulse border-[#F5C542] ring-2 ring-[#F5C542]/40"
                )}
              >
                {champ ? (
                  <>
                    <img
                      src={champ.thumb}
                      alt={champ.name}
                      width={48}
                      height={48}
                      className="size-full object-cover opacity-55 grayscale"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      className="pointer-events-none absolute inset-0 size-full"
                    >
                      <line
                        x1="18"
                        y1="18"
                        x2="82"
                        y2="82"
                        stroke="#E5484D"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <line
                        x1="82"
                        y1="18"
                        x2="18"
                        y2="82"
                        stroke="#E5484D"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                    </svg>
                  </>
                ) : (
                  <span className="flex size-full items-center justify-center text-[10px] font-semibold text-slate-500">
                    B{idx + 1}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pick slots (5 x 80x80) */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Chọn (5)
        </p>
        <div className="flex flex-col gap-2.5">
          {picks.map((id, idx) => {
            const champ = getChampion(id);
            const isActiveSlot =
              currentStep?.team === side &&
              currentStep?.type === "pick" &&
              currentStep?.index === idx;

            return (
              <div
                key={idx}
                className={cn(
                  "flex items-center gap-3 rounded-xl border bg-[#141926]/85 p-2 transition-all",
                  !isBlue && "flex-row-reverse text-right",
                  champ
                    ? isBlue
                      ? "border-[#3DD6F5]/40"
                      : "border-[#E5484D]/40"
                    : "border-[#2A3145]/80",
                  isActiveSlot &&
                    "border-[#F5C542] bg-[#F5C542]/8 shadow-[0_0_20px_rgba(245,197,66,0.18)]"
                )}
              >
                <div
                  className={cn(
                    "relative size-[60px] shrink-0 overflow-hidden rounded-[12px] bg-[#0F1420] sm:size-[76px]",
                    champ
                      ? isBlue
                        ? "border-2 border-[#3DD6F5]/80"
                        : "border-2 border-[#E5484D]/80"
                      : "border-2 border-dashed border-[#2A3145]",
                    isActiveSlot && "animate-pulse border-[#F5C542]"
                  )}
                >
                  {champ ? (
                    <>
                      <img
                        src={champ.thumb}
                        alt={champ.name}
                        width={80}
                        height={80}
                        className="size-full object-cover"
                      />
                      <RoleBadge
                        role={champ.role}
                        size="xs"
                        className="absolute top-1 right-1"
                      />
                    </>
                  ) : (
                    <span className="font-heading flex size-full items-center justify-center text-sm font-bold text-slate-600">
                      P{idx + 1}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  {champ ? (
                    <>
                      <p className="font-heading truncate text-lg leading-tight font-bold tracking-wide text-white uppercase">
                        {champ.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        {champ.title}
                      </p>
                      <div
                        className={cn(
                          "mt-1.5 flex items-center gap-1.5",
                          !isBlue && "justify-end"
                        )}
                      >
                        <RoleBadge role={champ.role} size="md" />
                        <span className="font-heading rounded-md border border-[#F5C542]/40 bg-[#F5C542]/12 px-1.5 py-0.5 text-xs font-bold text-[#F5C542]">
                          {champ.tier}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-slate-500">
                        {isActiveSlot ? "Đang chờ chọn..." : `Vị trí ${idx + 1}`}
                      </p>
                      {isActiveSlot && (
                        <p className="mt-0.5 text-[11px] font-semibold text-[#F5C542]">
                          Chọn 1 tướng bên dưới
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
