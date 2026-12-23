"use client";

import { Flame, Leaf, Sparkles, Sun } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Rune } from "@/types";
import { cn } from "@/lib/utils";

interface RuneIconProps {
  rune: Rune;
  size?: number;
  showName?: boolean;
  className?: string;
}

const BRANCH_COLORS: Record<string, { color: string; bg: string }> = {
  "Vực Hỗn Mang": { color: "#E5484D", bg: "from-[#E5484D]/35 to-[#2A1318]" },
  "Tháp Quang Minh": { color: "#F5C542", bg: "from-[#F5C542]/35 to-[#2B2310]" },
  "Rừng Nguyên Sinh": { color: "#22C55E", bg: "from-[#22C55E]/35 to-[#102619]" },
  "Thành Khởi Nguyên": { color: "#3DD6F5", bg: "from-[#3DD6F5]/35 to-[#102430]" },
};

function BranchGlyph({
  branch,
  color,
  isKeystone,
}: {
  branch: string;
  color: string;
  isKeystone: boolean;
}) {
  const cls = isKeystone ? "size-7" : "size-5";
  const style = { color: isKeystone ? "#F5C542" : color };
  switch (branch) {
    case "Vực Hỗn Mang":
      return <Flame aria-hidden="true" style={style} className={cls} />;
    case "Tháp Quang Minh":
      return <Sun aria-hidden="true" style={style} className={cls} />;
    case "Rừng Nguyên Sinh":
      return <Leaf aria-hidden="true" style={style} className={cls} />;
    case "Thành Khởi Nguyên":
      return <Sparkles aria-hidden="true" style={style} className={cls} />;
    default:
      return <Sparkles aria-hidden="true" style={style} className={cls} />;
  }
}

export function RuneIcon({
  rune,
  size = 48,
  showName = true,
  className,
}: RuneIconProps) {
  const palette = BRANCH_COLORS[rune.branch] ?? {
    color: "#3DD6F5",
    bg: "from-[#3DD6F5]/30 to-[#141E2E]",
  };
  const isKeystone = rune.tier === "keystone";
  const borderColor = isKeystone ? "#F5C542" : palette.color;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <div
            tabIndex={0}
            className={cn(
              "group flex flex-col items-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1420] rounded-xl",
              className
            )}
          />
        }
      >
        <div
          style={{
            width: size,
            height: size,
            borderColor,
            boxShadow: isKeystone
              ? "0 0 18px rgba(245, 197, 66, 0.28)"
              : undefined,
          }}
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-full border-2 bg-gradient-to-br transition-transform duration-200 group-hover:scale-105",
            palette.bg
          )}
        >
          {rune.icon ? (
            <img
              src={rune.icon}
              alt={rune.name}
              width={size}
              height={size}
              loading="lazy"
              className="size-full object-contain p-1"
            />
          ) : (
            <BranchGlyph
              branch={rune.branch}
              color={palette.color}
              isKeystone={isKeystone}
            />
          )}
        </div>
        {showName && (
          <span
            style={{ maxWidth: Math.max(size + 30, 80) }}
            className={cn(
              "line-clamp-2 text-center leading-tight",
              isKeystone
                ? "text-xs font-semibold text-[#F5C542]"
                : "text-[11px] text-slate-300"
            )}
          >
            {rune.name}
          </span>
        )}
      </TooltipTrigger>
      <TooltipContent className="max-w-[240px] flex-col items-start gap-1 border border-[#2A3145] bg-[#141926] p-2.5 text-slate-100 shadow-xl">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="font-semibold text-white">{rune.name}</span>
          <span
            style={{ color: palette.color }}
            className="shrink-0 text-[10px] font-semibold"
          >
            {rune.branch}
          </span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-300">{rune.desc}</p>
      </TooltipContent>
    </Tooltip>
  );
}
