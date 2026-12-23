"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SegmentedTabItem<T extends string> {
  id: T;
  label: string;
  shortLabel?: string;
  icon?: LucideIcon;
}

interface SegmentedTabsProps<T extends string> {
  items: readonly SegmentedTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  accent?: "gold" | "cyan";
  ariaLabel: string;
  className?: string;
}

/**
 * Thanh tab dạng "segmented" dùng chung toàn app.
 * - Điện thoại: cuộn ngang, không bao giờ vỡ dòng hay tràn màn hình.
 * - Máy tính: hiển thị gọn trong một khối viền.
 */
export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  accent = "gold",
  ariaLabel,
  className,
}: SegmentedTabsProps<T>) {
  const activeClass =
    accent === "gold"
      ? "bg-[#F5C542] text-[#0F1420] shadow-[0_0_14px_rgba(245,197,66,0.25)]"
      : "bg-[#3DD6F5] text-[#0F1420] shadow-[0_0_14px_rgba(61,214,245,0.25)]";

  return (
    <div
      className={cn(
        "no-scrollbar -mx-3 overflow-x-auto px-3 sm:mx-0 sm:px-0",
        className
      )}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex min-w-max items-center gap-1 rounded-xl border border-[#2A3145] bg-[#1A1F2E]/90 p-1"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] sm:h-10 sm:px-4 sm:text-sm",
                isActive
                  ? activeClass
                  : "text-slate-300 hover:bg-[#222839] hover:text-white"
              )}
            >
              {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
              {item.shortLabel ? (
                <>
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </>
              ) : (
                <span>{item.label}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
