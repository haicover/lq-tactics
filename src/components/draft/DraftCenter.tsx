"use client";

import { CheckCircle2, Clock, RotateCcw, Share2, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { DRAFT_SEQUENCE, getStepLabel } from "@/lib/draft";
import { cn } from "@/lib/utils";

interface DraftCenterProps {
  step: number;
  timeLeft: number;
  timerEnabled: boolean;
  onToggleTimer: (enabled: boolean) => void;
  onReset: () => void;
  onRandomDraft: () => void;
  onShare: () => void;
}

export function DraftCenter({
  step,
  timeLeft,
  timerEnabled,
  onToggleTimer,
  onReset,
  onRandomDraft,
  onShare,
}: DraftCenterProps) {
  const isComplete = step >= DRAFT_SEQUENCE.length;
  const current = DRAFT_SEQUENCE[step];
  const label = getStepLabel(step);
  const progress = Math.max(0, Math.min(100, (timeLeft / 30) * 100));

  const accentColor = isComplete
    ? "#22C55E"
    : current?.team === "blue"
      ? "#3DD6F5"
      : "#E5484D";

  return (
    <div className="flex flex-col justify-between gap-4 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-4 shadow-lg">
      {/* Turn indicator */}
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="rounded-full border border-[#2A3145] bg-[#141926] px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Bước {Math.min(step + 1, DRAFT_SEQUENCE.length)}/{DRAFT_SEQUENCE.length}
        </span>

        <div>
          <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            Lượt hiện tại
          </p>
          <p
            style={{ color: accentColor }}
            className="font-heading mt-0.5 flex items-center justify-center gap-1.5 text-2xl font-bold tracking-wider uppercase"
          >
            {isComplete && <CheckCircle2 className="size-5" aria-hidden="true" />}
            <span>{label}</span>
          </p>
        </div>

        {/* Timer */}
        {!isComplete && (
          <div className="w-full rounded-xl border border-[#2A3145] bg-[#141926] p-3">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Clock className="size-3.5 text-[#F5C542]" aria-hidden="true" />
                <span>Đồng hồ</span>
              </span>
              <span
                className={cn(
                  "font-heading text-xl font-bold tabular-nums",
                  timeLeft <= 8 && timerEnabled
                    ? "text-[#E5484D]"
                    : "text-[#F5C542]"
                )}
              >
                {timerEnabled ? `${timeLeft}s` : "Tắt"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#222839]">
              <div
                style={{
                  width: `${timerEnabled ? progress : 0}%`,
                  backgroundColor:
                    timeLeft <= 8 ? "#E5484D" : accentColor,
                }}
                className="h-full rounded-full transition-all duration-500 ease-linear"
              />
            </div>
            <label className="mt-2.5 flex cursor-pointer items-center justify-between text-[11px] text-slate-400 select-none">
              <span>Đếm ngược 30s tự chọn</span>
              <Switch
                size="sm"
                checked={timerEnabled}
                onCheckedChange={onToggleTimer}
              />
            </label>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          onClick={onRandomDraft}
          className="h-10 w-full bg-[#F5C542] font-bold text-[#0F1420] hover:bg-[#ffd561]"
        >
          <Shuffle className="size-4" />
          <span>Random draft</span>
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onReset}
            className="h-9 border-[#2A3145] bg-[#141926] text-xs text-slate-200 hover:border-[#E5484D]/60 hover:text-[#F87171]"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onShare}
            className="h-9 border-[#2A3145] bg-[#141926] text-xs text-slate-200 hover:border-[#3DD6F5]/60 hover:text-[#3DD6F5]"
          >
            <Share2 className="size-3.5" />
            <span>Chia sẻ</span>
          </Button>
        </div>
      </div>

      {/* Compact turn sequence */}
      <div className="rounded-xl border border-[#2A3145]/80 bg-[#141926]/80 p-3">
        <p className="mb-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          Thứ tự Ban / Pick chuẩn
        </p>
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          <div className="rounded-lg bg-[#1A1F2E] p-2">
            <p className="mb-1 font-semibold text-[#E5484D]">Ban (6)</p>
            <p className="text-slate-400">B → R → B → R → B → R</p>
          </div>
          <div className="rounded-lg bg-[#1A1F2E] p-2">
            <p className="mb-1 font-semibold text-[#3DD6F5]">Pick (10)</p>
            <p className="text-slate-400">B · RR · BB · RR · BB · R</p>
          </div>
        </div>
      </div>
    </div>
  );
}
