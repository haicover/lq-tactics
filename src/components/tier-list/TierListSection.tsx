"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Download, GripVertical, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getChampion, getDefaultTiers, normalizeText } from "@/lib/data";
import { META_SOURCE, META_UPDATED } from "@/data/meta";
import { TIERS } from "@/data/roles";
import { useRoleFilterStore } from "@/stores/role-filter";
import { useTierListStore } from "@/stores/tier-list";
import { useHydrated } from "@/hooks/use-hydrated";
import { ChampionCardView } from "@/components/champion/ChampionCardView";
import type { Tier } from "@/types";
import { TierFilterBar } from "./TierFilterBar";
import { TierRow } from "./TierRow";

function parseTierContainer(id: string): Tier | null {
  if (id.startsWith("tier-")) {
    const t = id.replace("tier-", "") as Tier;
    if (TIERS.includes(t)) return t;
  }
  return null;
}

export function TierListSection() {
  const hydrated = useHydrated();
  const role = useRoleFilterStore((s) => s.role);
  const setRole = useRoleFilterStore((s) => s.setRole);
  const storedTiers = useTierListStore((s) => s.tiers);
  const move = useTierListStore((s) => s.move);
  const reset = useTierListStore((s) => s.reset);

  const [selectedTiers, setSelectedTiers] = useState<Tier[]>([...TIERS]);
  const [metaOnly, setMetaOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    useTierListStore.persist.rehydrate();
  }, []);

  const tiers = useMemo(
    () => (hydrated ? storedTiers : getDefaultTiers()),
    [hydrated, storedTiers]
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const findContainer = (id: string): Tier | null => {
    const direct = parseTierContainer(id);
    if (direct) return direct;
    for (const tier of TIERS) {
      if (tiers[tier].includes(id)) return tier;
    }
    return null;
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeChampId = String(active.id);
    const overId = String(over.id);

    const activeTier = findContainer(activeChampId);
    const overTier = findContainer(overId);
    if (!activeTier || !overTier || activeTier === overTier) return;

    const overList = tiers[overTier];
    const overIndex = overList.indexOf(overId);
    const newIndex = overIndex >= 0 ? overIndex : overList.length;
    move(activeChampId, overTier, newIndex);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const activeChampId = String(active.id);
    const overId = String(over.id);
    const activeTier = findContainer(activeChampId);
    const overTier = findContainer(overId);
    if (!activeTier || !overTier) return;

    const overList = tiers[overTier];
    const overIndex = overList.indexOf(overId);
    const currentIndex = overList.indexOf(activeChampId);

    if (activeTier === overTier) {
      if (overIndex >= 0 && currentIndex !== overIndex) {
        move(activeChampId, overTier, overIndex);
      }
    } else {
      move(activeChampId, overTier, overIndex >= 0 ? overIndex : overList.length);
    }
  };

  const handleExport = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    try {
      const html2canvas = (await import("html2canvas-pro")).default;
      const canvas = await html2canvas(exportRef.current, {
        backgroundColor: "#0F1420",
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement("a");
      link.download = "lq-tier-list.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("Đã xuất ảnh tier list (lq-tier-list.png)");
    } catch {
      toast.error("Xuất ảnh thất bại, vui lòng thử lại.");
    } finally {
      setExporting(false);
    }
  };

  const activeChampion = getChampion(activeId);

  return (
    <section id="tier-list" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
            TIER LIST <span className="text-[#F5C542]">META</span>
          </h1>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            Cập nhật: <span className="text-slate-200">{META_UPDATED}</span> · Nguồn:{" "}
            <span className="text-slate-200">{META_SOURCE}</span>
          </p>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <GripVertical className="size-3.5 text-[#F5C542]" aria-hidden="true" />
          <span>Kéo-thả để tự chỉnh tier list — tự lưu trên trình duyệt</span>
        </p>
      </div>

      <TierFilterBar
        role={role}
        onRoleChange={setRole}
        selectedTiers={selectedTiers}
        onSelectedTiersChange={setSelectedTiers}
        metaOnly={metaOnly}
        onMetaOnlyChange={setMetaOnly}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onReset={() => {
          reset();
          setSearchQuery("");
          toast.success("Đã khôi phục tier list mặc định");
        }}
      />

      <div ref={exportRef} className="flex flex-col gap-3 rounded-2xl bg-[#0F1420] p-1">
        <DndContext
          id="tier-list-dnd"
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          {TIERS.filter((tier) => selectedTiers.includes(tier)).map((tier) => {
            const allIds = tiers[tier];
            const q = normalizeText(searchQuery);
            const visibleChampions = allIds
              .map((id) => getChampion(id))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .filter((c) => (!role || c.role === role))
              .filter((c) => (!metaOnly || Boolean(c.meta)))
              .filter(
                (c) =>
                  !q ||
                  normalizeText(c.name).includes(q) ||
                  normalizeText(c.title).includes(q)
              );

            return (
              <TierRow
                key={tier}
                tier={tier}
                allIds={allIds}
                visibleChampions={visibleChampions}
              />
            );
          })}

          <DragOverlay>
            {activeChampion ? (
              <div className="scale-105 cursor-grabbing opacity-95 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]">
                <ChampionCardView champion={activeChampion} size="md" />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Mẹo: bấm trực tiếp vào thẻ tướng để mở chi tiết build, phù hiệu và lối chơi.
        </p>

        <Button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          className="h-10 bg-[#3DD6F5] font-bold text-[#0F1420] hover:bg-[#6ae2fa]"
        >
          {exporting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          <span>{exporting ? "Đang xuất ảnh..." : "Xuất ảnh tier list"}</span>
        </Button>
      </div>
    </section>
  );
}
