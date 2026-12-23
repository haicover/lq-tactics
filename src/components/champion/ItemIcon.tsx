"use client";

import {
  Footprints,
  HeartHandshake,
  Shield,
  Sparkles,
  Swords,
  Trees,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ITEM_TYPE_META } from "@/data/roles";
import type { Item, ItemType } from "@/types";
import { cn } from "@/lib/utils";

interface ItemIconProps {
  item: Item;
  size?: number;
  showName?: boolean;
  className?: string;
}

function ItemGlyph({
  type,
  color,
}: {
  type: ItemType;
  color: string;
}) {
  const cls = "absolute right-1 bottom-1 size-3 opacity-80";
  switch (type) {
    case "attack":
      return <Swords aria-hidden="true" style={{ color }} className={cls} />;
    case "magic":
      return <Sparkles aria-hidden="true" style={{ color }} className={cls} />;
    case "defense":
      return <Shield aria-hidden="true" style={{ color }} className={cls} />;
    case "boots":
      return <Footprints aria-hidden="true" style={{ color }} className={cls} />;
    case "jungle":
      return <Trees aria-hidden="true" style={{ color }} className={cls} />;
    case "support":
      return (
        <HeartHandshake aria-hidden="true" style={{ color }} className={cls} />
      );
  }
}

function getAbbrev(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function ItemIcon({
  item,
  size = 64,
  showName = true,
  className,
}: ItemIconProps) {
  const meta = ITEM_TYPE_META[item.type];
  const abbrev = getAbbrev(item.name);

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
            borderColor: meta.color,
          }}
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-[12px] border-2 bg-gradient-to-br shadow-md transition-transform duration-200 group-hover:scale-105",
            meta.gradient
          )}
        >
          {item.icon ? (
            <img
              src={item.icon}
              alt={item.name}
              width={size}
              height={size}
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <>
              <ItemGlyph type={item.type} color={meta.color} />
              <span className="font-heading -translate-y-0.5 text-lg font-bold tracking-wider text-slate-100 drop-shadow">
                {abbrev}
              </span>
            </>
          )}
        </div>
        {showName && (
          <span
            style={{ maxWidth: Math.max(size + 24, 84) }}
            className="line-clamp-2 text-center text-[11px] leading-tight text-slate-300 transition-colors group-hover:text-white"
          >
            {item.name}
          </span>
        )}
      </TooltipTrigger>
      <TooltipContent className="max-w-[260px] flex-col items-start gap-1 border border-[#2A3145] bg-[#141926] p-2.5 text-slate-100 shadow-xl">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="font-semibold text-white">{item.name}</span>
          <span
            style={{ color: meta.color }}
            className="shrink-0 text-[10px] font-semibold uppercase"
          >
            {meta.label}
          </span>
        </div>
        {(item.itemTier || typeof item.gold === "number") && (
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            {item.itemTier && <span>{item.itemTier}</span>}
            {typeof item.gold === "number" && item.gold > 0 && (
              <span className="font-semibold text-[#F5C542]">
                {item.gold.toLocaleString("vi-VN")} vàng
              </span>
            )}
          </div>
        )}
        <p className="text-[11px] leading-relaxed text-slate-300">{item.desc}</p>
      </TooltipContent>
    </Tooltip>
  );
}
