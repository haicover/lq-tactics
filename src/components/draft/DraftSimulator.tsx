"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Swords } from "lucide-react";
import { toast } from "sonner";
import {
  DRAFT_SEQUENCE,
  decodeDraft,
  encodeDraft,
  evaluateTeam,
  getUsedChampionIds,
} from "@/lib/draft";
import { useDraftStore } from "@/stores/draft";
import { useRoleFilterStore } from "@/stores/role-filter";
import { TeamPanel } from "./TeamPanel";
import { DraftCenter } from "./DraftCenter";
import { DraftGrid } from "./DraftGrid";
import { DraftEvaluation } from "./DraftEvaluation";

export function DraftSimulator() {
  const searchParams = useSearchParams();
  const loadedFromUrlRef = useRef(false);

  const bans = useDraftStore((s) => s.bans);
  const picks = useDraftStore((s) => s.picks);
  const step = useDraftStore((s) => s.step);
  const timerEnabled = useDraftStore((s) => s.timerEnabled);
  const select = useDraftStore((s) => s.select);
  const reset = useDraftStore((s) => s.reset);
  const randomCurrent = useDraftStore((s) => s.randomCurrent);
  const randomDraft = useDraftStore((s) => s.randomDraft);
  const load = useDraftStore((s) => s.load);
  const setTimerEnabled = useDraftStore((s) => s.setTimerEnabled);

  const role = useRoleFilterStore((s) => s.role);
  const setRole = useRoleFilterStore((s) => s.setRole);

  const [timerState, setTimerState] = useState({ step, left: 30 });
  const timeLeft = timerState.step === step ? timerState.left : 30;
  const isComplete = step >= DRAFT_SEQUENCE.length;

  // Load draft state from URL ?d=... once on mount
  useEffect(() => {
    if (loadedFromUrlRef.current) return;
    loadedFromUrlRef.current = true;
    const encoded = searchParams.get("d");
    if (!encoded) return;
    const decoded = decodeDraft(encoded);
    if (decoded) {
      load(decoded);
      toast.success("Đã tải đội hình draft từ liên kết chia sẻ");
    } else {
      toast.error("Liên kết draft không hợp lệ");
    }
  }, [searchParams, load]);

  // Tick timer every second when active
  useEffect(() => {
    if (!timerEnabled || isComplete) return;
    const timer = window.setInterval(() => {
      setTimerState((prev) => {
        const currentLeft = prev.step === step ? prev.left : 30;
        return { step, left: Math.max(0, currentLeft - 1) };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerEnabled, isComplete, step]);

  // Auto-pick when countdown hits 0
  useEffect(() => {
    if (!timerEnabled || isComplete) return;
    if (timerState.step === step && timerState.left === 0) {
      randomCurrent();
    }
  }, [timerEnabled, isComplete, timerState, step, randomCurrent]);

  const usedIds = useMemo(
    () => getUsedChampionIds({ bans, picks, step }),
    [bans, picks, step]
  );

  const blueEval = useMemo(
    () => (isComplete ? evaluateTeam("blue", picks.blue) : null),
    [isComplete, picks.blue]
  );
  const redEval = useMemo(
    () => (isComplete ? evaluateTeam("red", picks.red) : null),
    [isComplete, picks.red]
  );

  const handleShare = async () => {
    const encoded = encodeDraft({ bans, picks, step });
    const url = `${window.location.origin}/ban-pick?d=${encoded}#draft`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Đã copy liên kết chia sẻ draft");
    } catch {
      toast.info(`Link draft: ${url}`);
    }
  };

  return (
    <section id="draft" className="flex flex-col gap-5 pt-4">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
            <Swords className="size-7 text-[#3DD6F5]" aria-hidden="true" />
            <span>
              DRAFT <span className="text-[#3DD6F5]">SIMULATOR</span>
            </span>
          </h2>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            Mô phỏng ban/pick 2 đội theo thể thức Liên Quân: mỗi đội cấm 3 tướng và chọn 5 tướng.
          </p>
        </div>
      </div>

      {/* 3-column arena */}
      <div className="grid gap-4 lg:grid-cols-[1fr_minmax(260px,310px)_1fr]">
        <div className="order-1">
          <TeamPanel
            side="blue"
            bans={bans.blue}
            picks={picks.blue}
            currentStepIndex={step}
          />
        </div>

        <div className="order-2">
          <DraftCenter
            step={step}
            timeLeft={timeLeft}
            timerEnabled={timerEnabled}
            onToggleTimer={setTimerEnabled}
            onReset={() => {
              reset();
              setTimerState({ step: 0, left: 30 });
              toast.success("Đã reset phòng draft");
            }}
            onRandomDraft={() => {
              randomDraft();
              toast.success("Đã hoàn thành draft ngẫu nhiên");
            }}
            onShare={handleShare}
          />
        </div>

        <div className="order-3">
          <TeamPanel
            side="red"
            bans={bans.red}
            picks={picks.red}
            currentStepIndex={step}
          />
        </div>
      </div>

      {/* Evaluation after completion */}
      {isComplete && blueEval && redEval && (
        <DraftEvaluation blue={blueEval} red={redEval} />
      )}

      {/* Champion selector grid */}
      <DraftGrid
        role={role}
        onRoleChange={setRole}
        usedIds={usedIds}
        disabledAll={isComplete}
        onSelectChampion={select}
      />
    </section>
  );
}
