"use client";

import { useEffect } from "react";
import { Copy, Sparkles, Star, Swords } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatBuildForCopy } from "@/lib/copy-build";
import { getChampion, hasCompleteBuild } from "@/lib/data";
import { UPDATED_CHAMPION_MAP } from "@/data/meta-insights";
import { useFavoritesStore } from "@/stores/favorites";
import { useHydrated } from "@/hooks/use-hydrated";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";
import { BuildBlock } from "@/components/champion/BuildBlock";
import { RuneBlock } from "@/components/champion/RuneBlock";
import { TipsList } from "@/components/champion/TipsList";
import { EmptyBuildState } from "@/components/champion/EmptyBuildState";
import { cn } from "@/lib/utils";
import type { Champion } from "@/types";

interface ChampionBuildViewProps {
  champion: Champion;
  onSelectChampion: (id: string) => void;
}

export function ChampionBuildView({
  champion,
  onSelectChampion,
}: ChampionBuildViewProps) {
  const hydrated = useHydrated();
  const favItems = useFavoritesStore((s) => s.items);
  const toggleFav = useFavoritesStore((s) => s.toggle);

  useEffect(() => {
    useFavoritesStore.persist.rehydrate();
  }, []);

  const ready = hasCompleteBuild(champion);
  const updateInfo = UPDATED_CHAMPION_MAP[champion.id];
  const firstBuild = champion.builds?.[0];
  const isFirstFav =
    hydrated &&
    Boolean(firstBuild) &&
    favItems.some(
      (x) => x.champId === champion.id && x.buildId === firstBuild?.id
    );

  const handleCopyMainBuild = async () => {
    const text = formatBuildForCopy(champion, firstBuild);
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Đã copy build vào clipboard");
    } catch {
      toast.error("Không thể copy tự động, hãy thử lại.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Banner Header */}
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#2A3145] bg-[#141926] shadow-2xl md:h-72">
        <img
          src={champion.splash}
          alt={champion.name}
          className="size-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-[#0F1420]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420]/90 via-[#0F1420]/35 to-transparent" />

        <div className="absolute right-0 bottom-0 left-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <TierBadge tier={champion.tier} size="md" />
              <RoleBadge role={champion.role} size="md" />
              {champion.meta && (
                <span className="rounded-full border border-[#E5484D]/50 bg-[#E5484D]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F87171] uppercase">
                  Meta
                </span>
              )}
              {updateInfo && (
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase",
                    updateInfo.kind === "buff"
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                      : updateInfo.kind === "nerf"
                        ? "border-[#E5484D]/50 bg-[#E5484D]/20 text-[#FCA5A5]"
                        : "border-[#3DD6F5]/50 bg-[#3DD6F5]/20 text-[#3DD6F5]"
                  )}
                >
                  Mới cập nhật · {updateInfo.label}
                </span>
              )}
            </div>
            <h1 className="font-heading text-4xl leading-none font-bold tracking-wider text-white uppercase">
              {champion.name}
            </h1>
            <p className="text-sm text-slate-300">{champion.title}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={handleCopyMainBuild}
              disabled={!ready}
              className="h-9 bg-[#F5C542] font-bold text-[#0F1420] hover:bg-[#ffd561] disabled:opacity-50"
            >
              <Copy className="size-4" />
              <span>Copy build</span>
            </Button>

            {firstBuild && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  toggleFav(champion.id, firstBuild.id);
                  toast.success(
                    isFirstFav
                      ? "Đã bỏ lưu build yêu thích"
                      : `Đã lưu build yêu thích cho ${champion.name}`
                  );
                }}
                className={cn(
                  "h-9 border-[#2A3145] bg-[#141926]/90 text-xs backdrop-blur-xs",
                  isFirstFav
                    ? "border-[#F5C542]/60 text-[#F5C542]"
                    : "text-slate-100 hover:border-[#F5C542]/50 hover:text-[#F5C542]"
                )}
              >
                <Star
                  className={cn("size-4", isFirstFav && "fill-[#F5C542]")}
                />
                <span>
                  {isFirstFav ? "Đã lưu yêu thích" : "Lưu build yêu thích"}
                </span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      {ready ? (
        <>
          {/* 2. Items section */}
          <section id="trang-bi" className="scroll-mt-24 flex flex-col gap-3">
            <h2 className="font-heading flex items-center gap-2 text-2xl font-bold tracking-wide text-white uppercase">
              <Swords className="size-5 text-[#E5484D]" aria-hidden="true" />
              <span>Trang bị đề xuất</span>
            </h2>
            <BuildBlock champion={champion} />
          </section>

          {/* 3. Runes section */}
          {champion.runePage && (
            <section id="phu-hieu" className="scroll-mt-24 flex flex-col gap-3">
              <h2 className="font-heading flex items-center gap-2 text-2xl font-bold tracking-wide text-white uppercase">
                <Sparkles className="size-5 text-[#F5C542]" aria-hidden="true" />
                <span>Phù hiệu</span>
              </h2>
              <RuneBlock runePage={champion.runePage} />
            </section>
          )}

          {/* 4. Quick Tips */}
          {champion.tips && champion.tips.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl font-bold tracking-wide text-white uppercase">
                Mẹo chơi nhanh
              </h2>
              <TipsList tips={champion.tips} />
            </section>
          )}
        </>
      ) : (
        <EmptyBuildState championName={champion.name} />
      )}

      {/* Saved favorites list */}
      {hydrated && favItems.length > 0 && (
        <section className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/85 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading flex items-center gap-1.5 text-lg font-bold tracking-wide text-[#F5C542] uppercase">
              <Star className="size-4 fill-[#F5C542]" aria-hidden="true" />
              <span>Build yêu thích đã lưu ({favItems.length})</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {favItems.map((fav) => {
              const c = getChampion(fav.champId);
              const b = c?.builds?.find((x) => x.id === fav.buildId);
              if (!c || !b) return null;
              return (
                <button
                  key={`${fav.champId}-${fav.buildId}`}
                  type="button"
                  onClick={() => onSelectChampion(c.id)}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#2A3145] bg-[#141926] px-2.5 py-1.5 text-left text-xs transition-colors hover:border-[#F5C542]/60"
                >
                  <img
                    src={c.thumb}
                    alt={c.name}
                    width={24}
                    height={24}
                    className="size-6 rounded-md object-cover"
                  />
                  <span className="font-semibold text-white">{c.name}</span>
                  <span className="text-slate-400">· {b.name}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
