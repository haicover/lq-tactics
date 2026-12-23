"use client";

import { Copy, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { resolveItems } from "@/lib/data";
import { formatBuildForCopy } from "@/lib/copy-build";
import { useFavoritesStore } from "@/stores/favorites";
import { useHydrated } from "@/hooks/use-hydrated";
import type { BuildSet, Champion } from "@/types";
import { ItemIcon } from "./ItemIcon";
import { EmptyBuildState } from "./EmptyBuildState";
import { cn } from "@/lib/utils";

interface BuildBlockProps {
  champion: Champion;
  builds?: BuildSet[];
  showActions?: boolean;
  itemSize?: number;
  className?: string;
}

export function BuildBlock({
  champion,
  builds,
  showActions = true,
  itemSize = 64,
  className,
}: BuildBlockProps) {
  const list = builds ?? champion.builds ?? [];
  const hydrated = useHydrated();
  const favItems = useFavoritesStore((s) => s.items);
  const toggleFav = useFavoritesStore((s) => s.toggle);

  if (list.length === 0) {
    return <EmptyBuildState championName={champion.name} />;
  }

  const handleCopy = async (build: BuildSet) => {
    const text = formatBuildForCopy(champion, build);
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Đã copy build vào clipboard");
    } catch {
      toast.error("Không thể copy tự động, hãy thử lại.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {list.map((build, idx) => {
        const resolved = resolveItems(build.items);
        const isFavorite =
          hydrated &&
          favItems.some(
            (x) => x.champId === champion.id && x.buildId === build.id
          );

        return (
          <div
            key={build.id}
            className="rounded-[14px] border border-[#2A3145] bg-[#141926]/85 p-4 transition-colors hover:border-[#2A3145]/90"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-heading inline-flex size-6 items-center justify-center rounded-md bg-[#F5C542]/15 text-sm font-bold text-[#F5C542]">
                  {idx + 1}
                </span>
                <h3 className="font-heading text-lg font-bold tracking-wide text-white uppercase">
                  {build.name}
                </h3>
              </div>

              {showActions && (
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(build)}
                    className="h-8 border-[#2A3145] bg-[#1A1F2E] text-xs text-slate-200 hover:border-[#3DD6F5]/60 hover:text-[#3DD6F5]"
                  >
                    <Copy className="size-3.5" />
                    <span>Copy</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      toggleFav(champion.id, build.id);
                      toast.success(
                        isFavorite
                          ? "Đã bỏ lưu khỏi danh sách yêu thích"
                          : `Đã lưu "${build.name}" của ${champion.name}`
                      );
                    }}
                    aria-label={isFavorite ? "Bỏ yêu thích" : "Lưu yêu thích"}
                    className={cn(
                      "h-8 border-[#2A3145] bg-[#1A1F2E] text-xs",
                      isFavorite
                        ? "border-[#F5C542]/60 text-[#F5C542]"
                        : "text-slate-300 hover:border-[#F5C542]/50 hover:text-[#F5C542]"
                    )}
                  >
                    <Star
                      className={cn("size-3.5", isFavorite && "fill-[#F5C542]")}
                    />
                    <span className="hidden sm:inline">
                      {isFavorite ? "Đã lưu" : "Lưu"}
                    </span>
                  </Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {resolved.map((item) => (
                <ItemIcon key={item.id} item={item} size={itemSize} />
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[#2A3145]/80 bg-[#1A1F2E]/70 p-3">
              <p className="mb-1 text-[11px] font-semibold tracking-wider text-[#3DD6F5] uppercase">
                Vì sao chọn bộ này
              </p>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                {build.why}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
