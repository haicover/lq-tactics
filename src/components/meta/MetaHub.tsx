"use client";

import { useState } from "react";
import { BarChart3, FileText, Flame, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { PatchNotesView } from "./PatchNotesView";
import { PickBanStatsView } from "./PickBanStatsView";
import { MetaTimelineView } from "./MetaTimelineView";

const META_TABS = [
  { id: "patch", label: "Patch Notes tóm tắt", icon: FileText },
  { id: "stats", label: "Pick / Ban Rate", icon: BarChart3 },
  { id: "timeline", label: "Lịch sử Meta", icon: TrendingUp },
] as const;

type MetaTabId = (typeof META_TABS)[number]["id"];

export function MetaHub() {
  const [active, setActive] = useState<MetaTabId>("patch");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
          <Flame className="size-7 text-[#F5C542]" aria-hidden="true" />
          <span>
            META & <span className="text-[#F5C542]">CẬP NHẬT</span>
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
          Tóm tắt bản cập nhật mới nhất, thống kê tỷ lệ cấm/chọn và biểu đồ lịch sử biến động tier qua các mùa.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#2A3145] bg-[#1A1F2E]/90 p-1.5 w-fit">
        {META_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm",
                isActive
                  ? "bg-[#F5C542] text-[#0F1420] shadow-[0_0_16px_rgba(245,197,66,0.28)]"
                  : "text-slate-300 hover:bg-[#222839] hover:text-white"
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {active === "patch" && <PatchNotesView />}
      {active === "stats" && <PickBanStatsView />}
      {active === "timeline" && <MetaTimelineView />}
    </div>
  );
}
