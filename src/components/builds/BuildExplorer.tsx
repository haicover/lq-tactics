"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Sparkles, Swords, Users } from "lucide-react";
import { champions, getChampion, items, runes } from "@/lib/data";
import { useRoleFilterStore } from "@/stores/role-filter";
import { SegmentedTabs, type SegmentedTabItem } from "@/components/ui/segmented-tabs";
import { ChampionPicker } from "./ChampionPicker";
import { ChampionBuildView } from "./ChampionBuildView";
import { ItemCatalog } from "./ItemCatalog";
import { RuneCatalog } from "./RuneCatalog";

interface BuildExplorerProps {
  focus?: "items" | "runes";
}

export function BuildExplorer({ focus = "items" }: BuildExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filterRole = useRoleFilterStore((s) => s.role);

  const [mode, setMode] = useState<"champion" | "catalog">("champion");

  const paramId = searchParams.get("champ");
  const selectedChampion = getChampion(paramId) ?? getChampion("murad")!;

  useEffect(() => {
    if (focus === "runes" && mode === "champion") {
      const t = window.setTimeout(() => {
        const el = document.getElementById("phu-hieu");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 220);
      return () => window.clearTimeout(t);
    }
  }, [focus, selectedChampion.id, mode]);

  const handleSelectChampion = (id: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("champ", id);
    router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
  };

  const modeTabs: readonly SegmentedTabItem<"champion" | "catalog">[] = [
    {
      id: "champion",
      label:
        focus === "runes"
          ? `Phù hiệu theo tướng (${champions.length})`
          : `Build theo tướng (${champions.length})`,
      shortLabel: focus === "runes" ? `Theo tướng (${champions.length})` : `Tướng (${champions.length})`,
      icon: Users,
    },
    {
      id: "catalog",
      label:
        focus === "runes"
          ? `Hệ thống 4 Thế lực (${runes.length})`
          : `Kho trang bị AOV (${items.length})`,
      shortLabel:
        focus === "runes" ? `4 Thế lực (${runes.length})` : `Trang bị (${items.length})`,
      icon: focus === "runes" ? Sparkles : Swords,
    },
  ];

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedTabs
          items={modeTabs}
          value={mode}
          onChange={setMode}
          accent={mode === "catalog" ? "cyan" : "gold"}
          ariaLabel="Chế độ tra cứu"
        />
        <span className="hidden items-center gap-1.5 text-xs text-slate-400 md:inline-flex">
          <BookOpen className="size-3.5 text-[#F5C542]" aria-hidden="true" />
          <span>Đầy đủ 100% tướng & ảnh gốc Garena</span>
        </span>
      </div>

      {mode === "catalog" ? (
        <motion.div
          key={`catalog-${focus}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {focus === "runes" ? <RuneCatalog /> : <ItemCatalog />}
        </motion.div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
          <ChampionPicker
            selectedId={selectedChampion.id}
            filterRole={filterRole}
            onSelect={handleSelectChampion}
          />

          <div className="min-w-0">
            <motion.div
              key={selectedChampion.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <ChampionBuildView
                champion={selectedChampion}
                onSelectChampion={handleSelectChampion}
              />
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
