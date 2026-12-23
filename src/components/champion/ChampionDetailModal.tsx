"use client";

import { useRouter } from "next/navigation";
import { ExternalLink, ShieldAlert, Sparkles, Swords } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getChampion } from "@/lib/data";
import { ROLE_META } from "@/data/roles";
import { useChampionModalStore } from "@/stores/champion-modal";
import { RoleBadge } from "./RoleBadge";
import { TierBadge } from "./TierBadge";
import { BuildBlock } from "./BuildBlock";
import { RuneBlock } from "./RuneBlock";
import { TipsList } from "./TipsList";
import { EmptyBuildState } from "./EmptyBuildState";

export function ChampionDetailModal() {
  const router = useRouter();
  const championId = useChampionModalStore((s) => s.championId);
  const close = useChampionModalStore((s) => s.close);
  const champion = getChampion(championId);

  const tips =
    champion && champion.tips && champion.tips.length > 0
      ? champion.tips
      : champion
        ? ROLE_META[champion.role].defaultTips
        : [];

  return (
    <Dialog
      open={Boolean(champion)}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent
        showCloseButton
        className="flex max-h-[92vh] w-[calc(100%-1rem)] max-w-[720px] flex-col gap-0 overflow-hidden rounded-2xl border border-[#2A3145] bg-[#0F1420] p-0 text-slate-100 shadow-2xl ring-0 supports-[max-height:90dvh]:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-[720px]"
      >
        {champion && (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {/* Header splash */}
              <div className="relative h-60 w-full overflow-hidden sm:h-[360px]">
                <img
                  src={champion.splash}
                  alt={champion.name}
                  className="size-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-[#0F1420]/55 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420]/80 via-transparent to-transparent" />

                <div className="absolute right-0 bottom-0 left-0 flex flex-col gap-2 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <TierBadge tier={champion.tier} size="md" />
                    <RoleBadge role={champion.role} size="md" />
                    {champion.meta && (
                      <span className="rounded-full border border-[#E5484D]/50 bg-[#E5484D]/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#F87171] uppercase">
                        Meta
                      </span>
                    )}
                  </div>
                  <DialogTitle className="font-heading text-3xl leading-none font-bold tracking-wider text-white uppercase sm:text-4xl">
                    {champion.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-slate-300">
                    {champion.title}
                  </DialogDescription>
                </div>
              </div>

              {/* Body tabs */}
              <div className="p-5 sm:p-6">
                <Tabs defaultValue="items" className="w-full">
                  <TabsList className="mb-4 grid h-10 w-full grid-cols-3 rounded-xl border border-[#2A3145] bg-[#1A1F2E] p-1">
                    <TabsTrigger
                      value="items"
                      className="rounded-lg text-xs font-semibold text-slate-300 hover:text-white data-active:border-transparent! data-active:bg-[#F5C542]! data-active:text-[#0F1420]! sm:text-sm"
                    >
                      <Swords className="size-3.5" />
                      <span>Trang bị</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="runes"
                      className="rounded-lg text-xs font-semibold text-slate-300 hover:text-white data-active:border-transparent! data-active:bg-[#F5C542]! data-active:text-[#0F1420]! sm:text-sm"
                    >
                      <Sparkles className="size-3.5" />
                      <span>Phù hiệu</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="playstyle"
                      className="rounded-lg text-xs font-semibold text-slate-300 hover:text-white data-active:border-transparent! data-active:bg-[#F5C542]! data-active:text-[#0F1420]! sm:text-sm"
                    >
                      <ShieldAlert className="size-3.5" />
                      <span>Lối chơi</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="items">
                    <BuildBlock champion={champion} itemSize={56} />
                  </TabsContent>

                  <TabsContent value="runes">
                    {champion.runePage ? (
                      <RuneBlock runePage={champion.runePage} />
                    ) : (
                      <EmptyBuildState
                        championName={champion.name}
                        label="Đang cập nhật phù hiệu cho tướng này"
                      />
                    )}
                  </TabsContent>

                  <TabsContent value="playstyle" className="flex flex-col gap-4">
                    <div className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/80 p-4">
                      <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#3DD6F5] uppercase">
                        Tổng quan lối chơi
                      </p>
                      <p className="text-sm leading-relaxed text-slate-200">
                        {champion.playstyle}
                      </p>
                      {champion.tags && champion.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {champion.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#2A3145] bg-[#0F1420] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-heading mb-2.5 text-base font-bold tracking-wide text-white uppercase">
                        Mẹo chơi nhanh
                      </h4>
                      <TipsList tips={tips} />
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="flex flex-col-reverse gap-2 border-t border-[#2A3145] bg-[#141926] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-end sm:px-6">
              <Button
                type="button"
                variant="outline"
                onClick={close}
                className="border-[#2A3145] bg-[#1A1F2E] text-slate-200 hover:bg-[#222839]"
              >
                Đóng
              </Button>
              <Button
                type="button"
                onClick={() => {
                  const id = champion.id;
                  close();
                  router.push(`/trang-bi?champ=${id}`);
                }}
                className="bg-[#F5C542] font-semibold text-[#0F1420] hover:bg-[#ffd561]"
              >
                <span>Xem chi tiết đầy đủ</span>
                <ExternalLink className="size-4" />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
