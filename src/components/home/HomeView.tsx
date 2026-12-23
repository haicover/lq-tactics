"use client";

import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Wrench,
} from "lucide-react";
import { champions, items, runes } from "@/lib/data";
import { META_SOURCE, META_UPDATED } from "@/data/meta";
import { useRoleFilterStore } from "@/stores/role-filter";
import ChampionCard from "@/components/champion/ChampionCard";
import { cn } from "@/lib/utils";

const QUICK_LINKS = [
  {
    href: "/ban-pick",
    title: "Ban/Pick & Tier List",
    desc: "Xếp hạng meta S/A/B/C kéo-thả tự chỉnh, xuất ảnh PNG và công cụ mô phỏng Draft 2 đội.",
    icon: Shield,
    accent: "#F5C542",
  },
  {
    href: "/loi-choi",
    title: "Lối chơi 5 vị trí",
    desc: "Phân tích nhiệm vụ chính, xu hướng meta hiện tại, mẹo macro và tướng tiêu biểu từng lane.",
    icon: Compass,
    accent: "#3DD6F5",
  },
  {
    href: "/trang-bi",
    title: "Trang bị đề xuất",
    desc: "2-3 bộ build chuẩn (6 món/bộ) kèm giải thích lý do chọn, copy nhanh và lưu yêu thích.",
    icon: Swords,
    accent: "#E5484D",
  },
  {
    href: "/phu-hieu",
    title: "Phù hiệu tối ưu",
    desc: "Bảng phù hiệu gồm nhánh chính và 3 nhánh phụ chi tiết cho từng tướng phổ biến.",
    icon: Sparkles,
    accent: "#B794F6",
  },
  {
    href: "/cong-cu",
    title: "Counter-Pick & Công cụ",
    desc: "Gợi ý khắc chế tướng địch, kiểm tra độ ăn ý bộ đôi, so sánh trang bị và quay tướng ngẫu nhiên.",
    icon: Wrench,
    accent: "#22C55E",
  },
  {
    href: "/meta",
    title: "Patch Notes & Meta",
    desc: "Tóm tắt buff/nerf mới nhất, thống kê tỷ lệ Pick/Ban/Win và biểu đồ lịch sử biến động tier.",
    icon: Flame,
    accent: "#F59E0B",
  },
];

export function HomeView() {
  const activeRole = useRoleFilterStore((s) => s.role);
  const setRole = useRoleFilterStore((s) => s.setRole);

  const tierSChamps = champions.filter(
    (c) => c.tier === "S" && (!activeRole || c.role === activeRole)
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2A3145] bg-gradient-to-br from-[#1A1F2E] via-[#141926] to-[#0F1420] p-5 shadow-2xl sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#F5C542]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 size-64 rounded-full bg-[#3DD6F5]/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/40 bg-[#F5C542]/12 px-3 py-1 font-semibold text-[#F5C542]">
              <Flame className="size-3.5" aria-hidden="true" />
              Meta {META_UPDATED}
            </span>
            <span className="rounded-full border border-[#2A3145] bg-[#0F1420]/70 px-3 py-1 text-slate-300">
              {champions.length} tướng · {items.length} trang bị · {runes.length} phù hiệu
            </span>
          </div>

          <h1 className="font-heading text-4xl leading-none font-bold tracking-[0.06em] text-white uppercase sm:text-6xl">
            LQ <span className="text-[#F5C542]">TACTICS</span>
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Cẩm nang chiến thuật Liên Quân Mobile dành cho game thủ muốn nắm nhanh meta ban/pick, đọc hiểu macro theo 5 vị trí và tra cứu trang bị — phù hiệu chuẩn trong vài giây.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/ban-pick#tier-list"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#F5C542] px-5 text-sm font-bold text-[#0F1420] shadow-[0_0_24px_rgba(245,197,66,0.28)] transition-all hover:scale-[1.02] hover:bg-[#ffd561]"
            >
              <span>Xem Tier List Meta</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ban-pick#draft"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#3DD6F5]/45 bg-[#3DD6F5]/10 px-5 text-sm font-semibold text-[#3DD6F5] transition-all hover:bg-[#3DD6F5]/20"
            >
              <span>Mở Draft Simulator</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 feature cards */}
      <section aria-labelledby="home-modules-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2
              id="home-modules-heading"
              className="font-heading text-2xl font-bold tracking-wide text-white uppercase"
            >
              Hệ thống công cụ
            </h2>
            <p className="text-xs text-slate-400">
              Chọn mục chiến thuật bạn cần — dữ liệu nguồn: {META_SOURCE}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="card-hover group flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      color: item.accent,
                      backgroundColor: `${item.accent}1A`,
                      borderColor: `${item.accent}44`,
                    }}
                    className="flex size-11 items-center justify-center rounded-xl border"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="size-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5C542]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase group-hover:text-[#F5C542]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tier S showcase */}
      <section
        aria-labelledby="tier-s-heading"
        className="tactical-panel flex flex-col gap-5 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="tier-s-heading"
              className="font-heading flex items-center gap-2 text-2xl font-bold tracking-wide text-white uppercase"
            >
              <span className="inline-block size-2.5 rounded-full bg-[#F5C542] shadow-[0_0_12px_#F5C542]" />
              Tướng Tier S hôm nay
            </h2>
            <p className="text-xs text-slate-400">
              {activeRole
                ? `Đang lọc theo vị trí ${activeRole}. Bấm vào tướng để xem nhanh build & phù hiệu.`
                : "Bấm vào từng tướng để mở modal chi tiết trang bị, phù hiệu và mẹo chơi."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {activeRole && (
              <button
                type="button"
                onClick={() => setRole(null)}
                className="cursor-pointer text-xs font-medium text-[#3DD6F5] hover:underline"
              >
                Hiện tất cả
              </button>
            )}
            <Link
              href="/ban-pick#tier-list"
              className={cn(
                "text-xs font-semibold text-[#F5C542] hover:underline"
              )}
            >
              Xem đủ 4 tier →
            </Link>
          </div>
        </div>

        {tierSChamps.length > 0 ? (
          <div className="flex flex-wrap gap-4 sm:gap-5">
            {tierSChamps.map((champ) => (
              <ChampionCard key={champ.id} champion={champ} size="lg" />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#2A3145] bg-[#0F1420]/50 px-4 py-8 text-center text-sm text-slate-400">
            Không có tướng Tier S ở vị trí {activeRole} trong bộ dữ liệu mẫu.
          </p>
        )}
      </section>
    </div>
  );
}
