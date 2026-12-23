import { getChampion } from "@/lib/data";
import { ROLE_META } from "@/data/roles";
import type { RolePlaystyleData } from "@/types";
import { RoleIcon } from "@/components/champion/RoleIcon";

interface RoleHeroProps {
  data: RolePlaystyleData;
}

export function RoleHero({ data }: RoleHeroProps) {
  const heroChamp = getChampion(data.heroChampionId);
  const meta = ROLE_META[data.role];

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-[#2A3145] bg-[#141926] shadow-xl sm:h-72">
      {heroChamp && (
        <img
          src={heroChamp.splash}
          alt={heroChamp.name}
          className="size-full object-cover object-[center_20%]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-[#0F1420]/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420]/90 via-[#0F1420]/45 to-transparent" />

      <div className="absolute right-0 bottom-0 left-0 flex flex-col gap-2.5 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{
              color: meta.color,
              backgroundColor: `${meta.color}22`,
              borderColor: `${meta.color}66`,
            }}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold"
          >
            <RoleIcon role={data.role} className="size-3.5" />
            <span>{meta.label}</span>
          </span>
          {heroChamp && (
            <span className="text-[11px] text-slate-300">
              Tướng đại diện: <strong className="text-white">{heroChamp.name}</strong>
            </span>
          )}
        </div>

        <h2 className="font-heading text-3xl leading-none font-bold tracking-wider text-white uppercase sm:text-4xl">
          {data.title}
        </h2>
        <p className="max-w-2xl text-xs leading-relaxed text-slate-200 sm:line-clamp-2 sm:text-sm">
          {data.description}
        </p>
      </div>
    </div>
  );
}
