"use client";

import { useMemo, useState } from "react";
import { Coins, Search, Swords } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { items, normalizeText } from "@/lib/data";
import { ITEM_TYPE_META } from "@/data/roles";
import { ItemIcon } from "@/components/champion/ItemIcon";
import type { ItemType } from "@/types";

const ITEM_TYPES: ItemType[] = [
  "attack",
  "magic",
  "defense",
  "boots",
  "jungle",
  "support",
];

type TierFilter = "ALL" | "Cao cấp" | "Trung cấp" | "Cơ bản";
const TIER_FILTERS: TierFilter[] = ["ALL", "Cao cấp", "Trung cấp", "Cơ bản"];

export function ItemCatalog() {
  const [selectedType, setSelectedType] = useState<ItemType | "ALL">("ALL");
  const [selectedTier, setSelectedTier] = useState<TierFilter>("ALL");
  const [query, setQuery] = useState("");

  const typeCounts = useMemo(() => {
    const map: Record<ItemType, number> = {
      attack: 0,
      magic: 0,
      defense: 0,
      boots: 0,
      jungle: 0,
      support: 0,
    };
    for (const item of items) map[item.type] += 1;
    return map;
  }, []);

  const tierCounts = useMemo(() => {
    const map: Record<Exclude<TierFilter, "ALL">, number> = {
      "Cao cấp": 0,
      "Trung cấp": 0,
      "Cơ bản": 0,
    };
    for (const item of items) {
      if (item.itemTier) map[item.itemTier] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return items.filter((item) => {
      if (selectedType !== "ALL" && item.type !== selectedType) return false;
      if (selectedTier !== "ALL" && item.itemTier !== selectedTier) return false;
      if (
        q &&
        !normalizeText(item.name).includes(q) &&
        !normalizeText(item.desc).includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedType, selectedTier, query]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
            <Swords className="size-7 text-[#E5484D]" aria-hidden="true" />
            <span>
              KHO TRANG BỊ <span className="text-[#F5C542]">A → Z</span>
            </span>
          </h1>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            Đầy đủ {items.length} trang bị gốc từ Garena Liên Quân Mobile (Cơ bản · Trung cấp · Cao cấp) kèm icon thật và giá vàng.
          </p>
        </div>
        <span className="text-xs text-slate-400">
          Hiển thị <strong className="text-white">{filtered.length}</strong> /{" "}
          {items.length} món
        </span>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-3.5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <ToggleGroup
            value={[selectedType]}
            onValueChange={(vals) => {
              const last = vals[vals.length - 1];
              setSelectedType(!last ? "ALL" : (last as ItemType | "ALL"));
            }}
            spacing={1}
            className="flex-wrap"
          >
            <ToggleGroupItem
              value="ALL"
              className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
            >
              Tất cả ({items.length})
            </ToggleGroupItem>
            {ITEM_TYPES.map((type) => {
              const meta = ITEM_TYPE_META[type];
              const active = selectedType === type;
              return (
                <ToggleGroupItem
                  key={type}
                  value={type}
                  style={
                    active
                      ? {
                          color: meta.color,
                          borderColor: `${meta.color}99`,
                          backgroundColor: `${meta.color}1F`,
                        }
                      : undefined
                  }
                  className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-slate-300"
                >
                  {meta.label} ({typeCounts[type]})
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên hoặc nội tại..."
              className="h-9 border-[#2A3145] bg-[#141926] pl-8 text-xs text-slate-100 placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Tier filter */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#2A3145]/70 pt-3">
          <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Bậc
          </span>
          <ToggleGroup
            value={[selectedTier]}
            onValueChange={(vals) => {
              const last = vals[vals.length - 1];
              setSelectedTier(!last ? "ALL" : (last as TierFilter));
            }}
            spacing={1}
            className="flex-wrap"
          >
            {TIER_FILTERS.map((tf) => (
              <ToggleGroupItem
                key={tf}
                value={tf}
                className="h-7 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-[11px] font-medium text-slate-300 data-pressed:border-[#3DD6F5]/70 data-pressed:bg-[#3DD6F5]/15 data-pressed:text-[#3DD6F5]"
              >
                {tf === "ALL"
                  ? `Tất cả bậc (${items.length})`
                  : `${tf} (${tierCounts[tf]})`}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => {
            const meta = ITEM_TYPE_META[item.type];
            return (
              <article
                key={item.id}
                className="card-hover flex items-start gap-3.5 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-3.5"
              >
                <div className="shrink-0">
                  <ItemIcon item={item} size={60} showName={false} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h2 className="font-heading text-lg leading-tight font-bold tracking-wide text-white uppercase">
                      {item.name}
                    </h2>
                    <span
                      style={{
                        color: meta.color,
                        backgroundColor: `${meta.color}1A`,
                        borderColor: `${meta.color}55`,
                      }}
                      className="rounded-md border px-1.5 py-px text-[10px] font-semibold"
                    >
                      {meta.label}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                    {item.itemTier && (
                      <span className="rounded bg-[#141926] px-1.5 py-0.5 text-slate-300">
                        {item.itemTier}
                      </span>
                    )}
                    {typeof item.gold === "number" && item.gold > 0 && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#F5C542]">
                        <Coins className="size-3" aria-hidden="true" />
                        {item.gold.toLocaleString("vi-VN")}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[14px] border border-dashed border-[#2A3145] bg-[#141926]/65 px-6 py-12 text-center text-sm text-slate-400">
          Không tìm thấy trang bị nào phù hợp với từ khóa hiện tại.
        </div>
      )}
    </div>
  );
}
