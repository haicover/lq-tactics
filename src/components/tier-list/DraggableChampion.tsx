"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ChampionCard from "@/components/champion/ChampionCard";
import type { Champion } from "@/types";
import { cn } from "@/lib/utils";

interface DraggableChampionProps {
  champion: Champion;
}

export function DraggableChampion({ champion }: DraggableChampionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: champion.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "touch-manipulation rounded-[12px]",
        isDragging ? "z-20 opacity-30" : "cursor-grab active:cursor-grabbing"
      )}
    >
      <ChampionCard champion={champion} size="md" />
    </div>
  );
}
