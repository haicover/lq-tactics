"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Sparkles, Swords, Users } from "lucide-react";
import { champions, getChampion, items, runes } from "@/lib/data";
import { useRoleFilterStore } from "@/stores/role-filter";
import { ChampionPicker } from "./ChampionPicker";
import { ChampionBuildView } from "./ChampionBuildView";
import { ItemCatalog } from "./ItemCatalog";
import { RuneCatalog } from "./RuneCatalog";
import { cn } from "@/lib/utils";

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

  return (
    <div className="flex flex-col gap-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#2A3145] bg-[#1A1F2E]/90 p-1.5 w-fit">
        <button
          type="button"
          onClick={() => setMode("champion")}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm",
            mode === "champion"
              ? "bg-[#F5C542] text-[#0F1420] shadow-[0_0_16px_rgba(245,197,66,0.28)]"
              : "text-slate-300 hover:bg-[#222839] hover:text-white"
          )}
        >
          <Users className="size-4" aria-hidden="true" />
          <span>
            {focus === "runes"
              ? `Phù hiệu theo tướng (${champions.length})`
              : `Build theo tướng (${champions.length})`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMode("catalog")}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm",
            mode === "catalog"
              ? "bg-[#3DD6F5] text-[#0F1420] shadow-[0_0_16px_rgba(61,214,245,0.28)]"
              : "text-slate-300 hover:bg-[#222839] hover:text-white"
          )}
        >
          {focus === "runes" ? (
            <>
              <Sparkles className="size-4" aria-hidden="true" />
              <span>Hệ thống 4 Thế lực ({runes.length})</span>
            </>
          ) : (
            <>
              <Swords className="size-4" aria-hidden="true" />
              <span>Kho trang bị AOV ({items.length})</span>
            </>
          )}
        </button>

        <span className="hidden items-center gap-1 px-2 text-[11px] text-slate-400 md:inline-flex">
          <BookOpen className="size-3.5 text-[#F5C542]" aria-hidden="true" />
          <span>Đầy đủ 100% tướng</span>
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
