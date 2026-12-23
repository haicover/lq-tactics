"use client";

import { useState } from "react";
import { Crosshair, Dices, HeartHandshake, Scale, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { CounterPickTool } from "./CounterPickTool";
import { SynergyFinder } from "./SynergyFinder";
import { ItemComparisonTool } from "./ItemComparisonTool";
import { RandomChampionTool } from "./RandomChampionTool";

const TOOL_TABS = [
  { id: "counter", label: "Counter-Pick", icon: Crosshair },
  { id: "synergy", label: "Synergy (Ăn ý)", icon: HeartHandshake },
  { id: "compare", label: "So sánh Trang bị", icon: Scale },
  { id: "random", label: "Hôm nay chơi gì?", icon: Dices },
] as const;

type ToolTabId = (typeof TOOL_TABS)[number]["id"];

export function ToolsHub() {
  const [active, setActive] = useState<ToolTabId>("counter");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
          <Wrench className="size-7 text-[#F5C542]" aria-hidden="true" />
          <span>
            CÔNG CỤ <span className="text-[#3DD6F5]">CHIẾN THUẬT</span>
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
          Khắc chế tướng đối phương, kiểm tra độ ăn ý bộ đôi, so sánh trang bị và quay tướng ngẫu nhiên kèm build chuẩn.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#2A3145] bg-[#1A1F2E]/90 p-1.5 w-fit">
        {TOOL_TABS.map((tab) => {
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

      {active === "counter" && <CounterPickTool />}
      {active === "synergy" && <SynergyFinder />}
      {active === "compare" && <ItemComparisonTool />}
      {active === "random" && <RandomChampionTool />}
    </div>
  );
}
