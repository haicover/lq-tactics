"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { TIER_META } from "@/data/roles";
import type { Champion, Tier } from "@/types";
import { cn } from "@/lib/utils";
import { DraggableChampion } from "./DraggableChampion";

interface TierRowProps {
  tier: Tier;
  allIds: string[];
  visibleChampions: Champion[];
}

export function TierRow({ tier, allIds, visibleChampions }: TierRowProps) {
  const meta = TIER_META[tier];
  const { setNodeRef, isOver } = useDroppable({ id: `tier-${tier}` });

  return (
    <div
      className={cn(
        "grid grid-cols-[52px_1fr] overflow-hidden rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] transition-colors sm:grid-cols-[88px_1fr]",
        isOver && "border-[#F5C542]/80 bg-[#222839]"
      )}
    >
      {/* Left Tier Label */}
      <div
        style={{
          backgroundColor: `${meta.color}1C`,
          borderRightColor: `${meta.color}40`,
          color: meta.color,
        }}
        className="flex min-h-[100px] flex-col items-center justify-center border-r px-1 select-none sm:min-h-[112px] sm:px-2"
      >
        <span className="font-heading text-3xl leading-none font-bold sm:text-5xl">
          {meta.label}
        </span>
        <span className="mt-1 text-center text-[9px] font-semibold tracking-wide uppercase opacity-80 sm:text-[10px] sm:tracking-wider">
          {visibleChampions.length}
          <span className="hidden sm:inline"> tướng</span>
        </span>
      </div>

      {/* Right Droppable Area */}
      <SortableContext items={allIds} strategy={rectSortingStrategy}>
        <div
          ref={setNodeRef}
          className="flex min-h-[112px] flex-wrap content-start items-start gap-3 p-3 sm:p-4"
        >
          {visibleChampions.length > 0 ? (
            visibleChampions.map((champ) => (
              <DraggableChampion key={champ.id} champion={champ} />
            ))
          ) : (
            <div className="flex h-full min-h-[76px] w-full items-center justify-center rounded-xl border border-dashed border-[#2A3145] px-4 text-xs text-slate-500">
              Kéo tướng thả vào đây hoặc điều chỉnh bộ lọc
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}
