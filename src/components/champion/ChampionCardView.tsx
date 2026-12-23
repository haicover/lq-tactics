import { TIER_META } from "@/data/roles";
import { UPDATED_CHAMPION_MAP } from "@/data/meta-insights";
import type { Champion } from "@/types";
import { cn } from "@/lib/utils";
import { RoleBadge } from "./RoleBadge";

export type ChampionCardSize = "sm" | "md" | "lg";

export const CARD_SIZE_MAP: Record<
  ChampionCardSize,
  { box: string; width: string; text: string; imgPx: number }
> = {
  sm: { box: "size-[56px]", width: "w-[56px]", text: "text-[10px]", imgPx: 56 },
  md: { box: "size-[72px]", width: "w-[72px]", text: "text-[11px]", imgPx: 72 },
  lg: { box: "size-[96px]", width: "w-[96px]", text: "text-[13px]", imgPx: 96 },
};

interface ChampionCardViewProps {
  champion: Champion;
  size?: ChampionCardSize;
  showRole?: boolean;
  showTier?: boolean;
  disabled?: boolean;
  crossed?: boolean;
  showUpdated?: boolean;
  className?: string;
}

export function ChampionCardView({
  champion,
  size = "md",
  showRole = true,
  showTier = true,
  disabled = false,
  crossed = false,
  showUpdated = true,
  className,
}: ChampionCardViewProps) {
  const s = CARD_SIZE_MAP[size];
  const tierColor = TIER_META[champion.tier].color;
  const updateInfo = showUpdated ? UPDATED_CHAMPION_MAP[champion.id] : undefined;
  const updateBg =
    updateInfo?.kind === "buff"
      ? "bg-emerald-500 text-[#0F1420]"
      : updateInfo?.kind === "nerf"
        ? "bg-[#E5484D] text-white"
        : "bg-[#3DD6F5] text-[#0F1420]";

  return (
    <span
      className={cn(
        "group relative flex flex-col items-center gap-1.5 select-none",
        s.width,
        disabled && "opacity-40 grayscale",
        className
      )}
    >
      <span
        style={{
          borderColor: showTier ? tierColor : "#2A3145",
        }}
        className={cn(
          "relative block overflow-hidden rounded-[12px] border-2 bg-[#1A1F2E] shadow-md transition-all duration-200",
          s.box,
          !disabled &&
            "group-hover:brightness-110 group-hover:shadow-[0_0_16px_rgba(245,197,66,0.28)]"
        )}
      >
        <img
          src={champion.thumb}
          alt={champion.name}
          width={s.imgPx}
          height={s.imgPx}
          loading="lazy"
          draggable={false}
          className="size-full object-cover object-top"
        />

        {showRole && (
          <RoleBadge
            role={champion.role}
            size="xs"
            className="absolute top-1 right-1"
          />
        )}

        {updateInfo && size !== "sm" && !crossed && (
          <span
            className={cn(
              "absolute top-1 left-1 rounded px-1 py-px text-[8px] font-extrabold tracking-wide uppercase shadow-sm",
              updateBg
            )}
          >
            {updateInfo.label}
          </span>
        )}

        {crossed && (
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <line
              x1="12"
              y1="12"
              x2="88"
              y2="88"
              stroke="#E5484D"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="88"
              y1="12"
              x2="12"
              y2="88"
              stroke="#E5484D"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>

      <span
        className={cn(
          "block w-full truncate text-center leading-tight font-medium text-slate-200 transition-colors group-hover:text-white",
          s.text
        )}
      >
        {champion.name}
      </span>
    </span>
  );
}
