"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useChampionModalStore } from "@/stores/champion-modal";
import type { Champion } from "@/types";
import { cn } from "@/lib/utils";
import { ChampionCardView, type ChampionCardSize } from "./ChampionCardView";

export interface ChampionCardProps {
  champion: Champion;
  size?: ChampionCardSize;
  showRole?: boolean;
  showTier?: boolean;
  onClick?: (champion: Champion) => void;
  withTooltip?: boolean;
  disabled?: boolean;
  crossed?: boolean;
  className?: string;
}

export default function ChampionCard({
  champion,
  size = "md",
  showRole = true,
  showTier = true,
  onClick,
  withTooltip = true,
  disabled = false,
  crossed = false,
  className,
}: ChampionCardProps) {
  const openModal = useChampionModalStore((s) => s.open);

  const handleClick = () => {
    if (disabled) return;
    if (onClick) {
      onClick(champion);
    } else {
      openModal(champion.id);
    }
  };

  const buttonClass = cn(
    "inline-flex shrink-0 cursor-pointer flex-col items-center rounded-[12px] p-0.5 transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]",
    disabled ? "cursor-not-allowed" : "hover:scale-105",
    className
  );

  if (!withTooltip) {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled}
        aria-label={`${champion.name} · ${champion.role} · Tier ${champion.tier}`}
        className={buttonClass}
      >
        <ChampionCardView
          champion={champion}
          size={size}
          showRole={showRole}
          showTier={showTier}
          disabled={disabled}
          crossed={crossed}
        />
      </button>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            onClick={handleClick}
            disabled={disabled}
            aria-label={`${champion.name} · ${champion.role} · Tier ${champion.tier}`}
            className={buttonClass}
          />
        }
      >
        <ChampionCardView
          champion={champion}
          size={size}
          showRole={showRole}
          showTier={showTier}
          disabled={disabled}
          crossed={crossed}
        />
      </TooltipTrigger>
      <TooltipContent className="border border-[#2A3145] bg-[#141926] text-slate-100 shadow-xl">
        <span className="font-semibold text-white">{champion.name}</span>
        <span className="text-slate-400">·</span>
        <span className="text-slate-300">{champion.role}</span>
        <span className="text-slate-400">·</span>
        <span className="font-heading font-bold text-[#F5C542]">
          Tier {champion.tier}
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
