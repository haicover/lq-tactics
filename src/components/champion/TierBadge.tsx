import { TIER_META } from "@/data/roles";
import type { Tier } from "@/types";
import { cn } from "@/lib/utils";

interface TierBadgeProps {
  tier: Tier;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "size-5 text-xs rounded-md",
  md: "size-7 text-sm rounded-lg",
  lg: "size-11 text-2xl rounded-xl",
};

export function TierBadge({ tier, size = "md", className }: TierBadgeProps) {
  const meta = TIER_META[tier];

  return (
    <span
      aria-label={`Tier ${tier}`}
      style={{
        color: meta.color,
        backgroundColor: `${meta.color}1F`,
        borderColor: `${meta.color}77`,
      }}
      className={cn(
        "font-heading inline-flex shrink-0 items-center justify-center border font-bold tracking-wider uppercase",
        SIZE_CLASSES[size],
        className
      )}
    >
      {meta.label}
    </span>
  );
}
