"use client";

import { useState } from "react";
import { BarChart3, FileText, Flame, TrendingUp } from "lucide-react";
import { SegmentedTabs, type SegmentedTabItem } from "@/components/ui/segmented-tabs";
import { PatchNotesView } from "./PatchNotesView";
import { PickBanStatsView } from "./PickBanStatsView";
import { MetaTimelineView } from "./MetaTimelineView";

type MetaTabId = "patch" | "stats" | "timeline";

const META_TABS: readonly SegmentedTabItem<MetaTabId>[] = [
  { id: "patch", label: "Patch Notes tóm tắt", shortLabel: "Patch Notes", icon: FileText },
  { id: "stats", label: "Pick / Ban Rate", shortLabel: "Pick/Ban", icon: BarChart3 },
  { id: "timeline", label: "Lịch sử Meta", shortLabel: "Lịch sử", icon: TrendingUp },
];

export function MetaHub() {
  const [active, setActive] = useState<MetaTabId>("patch");

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <div>
        <h1 className="font-heading page-title flex items-center gap-2">
          <Flame className="size-6 shrink-0 text-[#F5C542] sm:size-7" aria-hidden="true" />
          <span>
            META & <span className="text-[#F5C542]">CẬP NHẬT</span>
          </span>
        </h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">
          Tóm tắt bản cập nhật mới nhất, thống kê tỷ lệ cấm/chọn và biểu đồ lịch sử biến động tier qua các mùa.
        </p>
      </div>

      <SegmentedTabs
        items={META_TABS}
        value={active}
        onChange={setActive}
        ariaLabel="Chọn mục meta"
      />

      {active === "patch" && <PatchNotesView />}
      {active === "stats" && <PickBanStatsView />}
      {active === "timeline" && <MetaTimelineView />}
    </div>
  );
}
