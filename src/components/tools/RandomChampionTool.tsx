"use client";

import { useState } from "react";
import Link from "next/link";
import { Dices, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { champions } from "@/lib/data";
import { ROLE_META, ROLES } from "@/data/roles";
import { RoleBadge } from "@/components/champion/RoleBadge";
import { TierBadge } from "@/components/champion/TierBadge";
import { BuildBlock } from "@/components/champion/BuildBlock";
import { RuneBlock } from "@/components/champion/RuneBlock";
import type { Champion, Role } from "@/types";

export function RandomChampionTool() {
  const [role, setRole] = useState<Role | "ALL">("ALL");
  const [picked, setPicked] = useState<Champion>(
    () => champions.find((c) => c.id === "murad") ?? champions[0]
  );

  const handleRoll = () => {
    const pool =
      role === "ALL" ? champions : champions.filter((c) => c.role === role);
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && next.id === picked.id) {
      next = pool[(pool.findIndex((c) => c.id === next.id) + 1) % pool.length];
    }
    setPicked(next);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Vị trí
          </span>
          <ToggleGroup
            value={[role]}
            onValueChange={(vals) => {
              const last = vals[vals.length - 1];
              setRole(!last ? "ALL" : (last as Role | "ALL"));
            }}
            spacing={1}
            className="flex-wrap"
          >
            <ToggleGroupItem
              value="ALL"
              className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
            >
              Tất cả
            </ToggleGroupItem>
            {ROLES.map((r) => (
              <ToggleGroupItem
                key={r}
                value={r}
                className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
              >
                {ROLE_META[r].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <Button
          type="button"
          onClick={handleRoll}
          className="h-10 bg-[#F5C542] px-5 font-bold text-[#0F1420] shadow-[0_0_20px_rgba(245,197,66,0.28)] hover:bg-[#ffd561]"
        >
          <Dices className="size-4" />
          <span>Quay tướng ngẫu nhiên</span>
        </Button>
      </div>

      {/* Result banner */}
      <div className="relative h-56 overflow-hidden rounded-2xl border border-[#F5C542]/45 bg-[#141926] shadow-xl">
        <img
          src={picked.splash}
          alt={picked.name}
          className="size-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-[#0F1420]/55 to-transparent" />
        <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <TierBadge tier={picked.tier} size="md" />
              <RoleBadge role={picked.role} size="md" />
            </div>
            <h2 className="font-heading text-4xl leading-none font-bold tracking-wider text-white uppercase">
              {picked.name}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{picked.title}</p>
          </div>

          <Link
            href={`/trang-bi?champ=${picked.id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#3DD6F5] px-4 text-xs font-bold text-[#0F1420] hover:bg-[#6ae2fa]"
          >
            <span>Xem chi tiết đầy đủ</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* First build + rune page */}
      {picked.builds && picked.builds.length > 0 && (
        <BuildBlock champion={picked} builds={[picked.builds[0]]} />
      )}

      {picked.runePage && (
        <div className="flex flex-col gap-2">
          <h3 className="font-heading flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase">
            <Sparkles className="size-5 text-[#F5C542]" aria-hidden="true" />
            <span>Phù hiệu đề xuất</span>
          </h3>
          <RuneBlock runePage={picked.runePage} />
        </div>
      )}
    </div>
  );
}
