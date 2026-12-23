"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Compass } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROLE_PLAYSTYLES } from "@/data/playstyles";
import { ROLE_META, ROLES } from "@/data/roles";
import { getChampion } from "@/lib/data";
import { useRoleFilterStore } from "@/stores/role-filter";
import { RoleIcon } from "@/components/champion/RoleIcon";
import ChampionCard from "@/components/champion/ChampionCard";
import type { Role } from "@/types";
import { RoleHero } from "./RoleHero";
import { MetaTrendCard } from "./MetaTrendCard";
import { MacroTips } from "./MacroTips";

export function PlaystyleView() {
  const storeRole = useRoleFilterStore((s) => s.role);
  const setStoreRole = useRoleFilterStore((s) => s.setRole);
  const tabAnchorRef = useRef<HTMLDivElement>(null);

  const activeRole: Role = storeRole ?? "Top";
  const data = ROLE_PLAYSTYLES[activeRole];
  const featuredChamps = data.featured
    .map((id) => getChampion(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const handleRoleChange = (nextRole: string) => {
    setStoreRole(nextRole as Role);
    if (tabAnchorRef.current) {
      const rect = tabAnchorRef.current.getBoundingClientRect();
      const targetY = window.scrollY + rect.top - 80;
      if (window.scrollY > targetY) {
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading flex items-center gap-2 text-3xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-4xl">
          <Compass className="size-7 text-[#3DD6F5]" aria-hidden="true" />
          <span>
            LỐI CHƠI <span className="text-[#F5C542]">5 VỊ TRÍ</span>
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
          Hiểu rõ nhiệm vụ, xu hướng meta và tư duy macro cho từng vai trò trong Liên Quân Mobile.
        </p>
      </div>

      <div ref={tabAnchorRef} className="scroll-mt-20">
        <Tabs value={activeRole} onValueChange={handleRoleChange} className="w-full gap-6">
          <div className="no-scrollbar overflow-x-auto border-b border-[#2A3145]">
            <TabsList
              variant="line"
              className="h-auto w-max min-w-full justify-start gap-1 rounded-none bg-transparent p-0"
            >
              {ROLES.map((role) => {
                const meta = ROLE_META[role];
                const isActive = activeRole === role;
                return (
                  <TabsTrigger
                    key={role}
                    value={role}
                    className={`font-heading relative h-12 flex-none cursor-pointer gap-2 rounded-none px-4 text-base font-bold tracking-wider uppercase transition-colors after:hidden ${
                      isActive
                        ? "text-[#F5C542]!"
                        : "text-slate-400! hover:text-white!"
                    }`}
                  >
                    <RoleIcon role={role} className="size-4" />
                    <span>{meta.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="playstyle-tab-underline"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute right-0 bottom-0 left-0 h-[3px] rounded-full bg-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.65)]"
                      />
                    )}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-7"
          >
              {/* 1. Hero */}
              <RoleHero data={data} />

              {/* 2. Missions */}
              <section className="flex flex-col gap-3">
                <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase">
                  Nhiệm vụ chính
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {data.missions.map((mission, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-4 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[#F5C542]"
                        aria-hidden="true"
                      />
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3. Meta trends */}
              <section className="flex flex-col gap-3">
                <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase">
                  Lối chơi meta hiện tại
                </h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {data.trends.map((trend) => (
                    <MetaTrendCard key={trend.name} trend={trend} />
                  ))}
                </div>
              </section>

              {/* 4. Macro tips */}
              <section className="flex flex-col gap-3">
                <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase">
                  Mẹo macro ({data.macroTips.length})
                </h3>
                <MacroTips tips={data.macroTips} />
              </section>

              {/* 5. Featured champions */}
              <section className="tactical-panel flex flex-col gap-4 p-5">
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase">
                    Tướng tiêu biểu vị trí {activeRole}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Bấm vào tướng để xem nhanh trang bị, phù hiệu và mẹo chơi.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 sm:gap-5">
                  {featuredChamps.map((champ) => (
                    <ChampionCard key={champ.id} champion={champ} size="lg" />
                  ))}
                </div>
              </section>
          </motion.div>
        </Tabs>
      </div>
    </div>
  );
}
