import { TrendingUp } from "lucide-react";
import { getChampion } from "@/lib/data";
import type { PlaystyleTrend } from "@/types";
import ChampionCard from "@/components/champion/ChampionCard";

interface MetaTrendCardProps {
  trend: PlaystyleTrend;
}

export function MetaTrendCard({ trend }: MetaTrendCardProps) {
  const champs = trend.championIds
    .map((id) => getChampion(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="card-hover flex h-full flex-col justify-between gap-4 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-4">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-[#3DD6F5]/15 text-[#3DD6F5]">
            <TrendingUp className="size-4" aria-hidden="true" />
          </span>
          <h4 className="font-heading text-lg leading-tight font-bold tracking-wide text-white uppercase">
            {trend.name}
          </h4>
        </div>
        <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          {trend.description}
        </p>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          Tướng tiêu biểu
        </p>
        <div className="flex flex-wrap gap-2.5">
          {champs.map((champ) => (
            <ChampionCard key={champ.id} champion={champ} size="sm" />
          ))}
        </div>
      </div>
    </div>
  );
}
