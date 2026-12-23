"use client";

import { useState } from "react";
import { Crosshair, Dices, HeartHandshake, Scale, Wrench } from "lucide-react";
import { SegmentedTabs, type SegmentedTabItem } from "@/components/ui/segmented-tabs";
import { CounterPickTool } from "./CounterPickTool";
import { SynergyFinder } from "./SynergyFinder";
import { ItemComparisonTool } from "./ItemComparisonTool";
import { RandomChampionTool } from "./RandomChampionTool";

type ToolTabId = "counter" | "synergy" | "compare" | "random";

const TOOL_TABS: readonly SegmentedTabItem<ToolTabId>[] = [
  { id: "counter", label: "Counter-Pick", shortLabel: "Khắc chế", icon: Crosshair },
  { id: "synergy", label: "Synergy (Ăn ý)", shortLabel: "Ăn ý", icon: HeartHandshake },
  { id: "compare", label: "So sánh Trang bị", shortLabel: "So sánh đồ", icon: Scale },
  { id: "random", label: "Hôm nay chơi gì?", shortLabel: "Random", icon: Dices },
];

export function ToolsHub() {
  const [active, setActive] = useState<ToolTabId>("counter");

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <div>
        <h1 className="font-heading page-title flex items-center gap-2">
          <Wrench className="size-6 shrink-0 text-[#F5C542] sm:size-7" aria-hidden="true" />
          <span>
            CÔNG CỤ <span className="text-[#3DD6F5]">CHIẾN THUẬT</span>
          </span>
        </h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">
          Khắc chế tướng đối phương, kiểm tra độ ăn ý bộ đôi, so sánh trang bị và quay tướng ngẫu nhiên kèm build chuẩn.
        </p>
      </div>

      <SegmentedTabs
        items={TOOL_TABS}
        value={active}
        onChange={setActive}
        ariaLabel="Chọn công cụ chiến thuật"
      />

      {active === "counter" && <CounterPickTool />}
      {active === "synergy" && <SynergyFinder />}
      {active === "compare" && <ItemComparisonTool />}
      {active === "random" && <RandomChampionTool />}
    </div>
  );
}
