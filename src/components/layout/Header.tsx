"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { ChampionSearch } from "./ChampionSearch";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-[#2A3145] bg-[#0F1420]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1760px] items-center justify-between gap-3 px-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4 2xl:gap-6">
          <Logo />
          {/* 6 mục menu chỉ hiện khi đủ rộng (>=1280px) để không bị chật */}
          <MainNav className="hidden xl:flex" />
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ChampionSearch className="hidden md:flex" />

          <Link
            href="/meta"
            className="relative hidden h-9 items-center gap-1.5 rounded-xl border border-[#F5C542]/50 bg-[#F5C542]/12 px-3 text-xs font-bold whitespace-nowrap text-[#F5C542] transition-colors hover:bg-[#F5C542] hover:text-[#0F1420] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] lg:inline-flex"
          >
            <Flame className="size-3.5" aria-hidden="true" />
            <span>Meta hôm nay</span>
            <span className="absolute -top-1.5 -right-1.5 rounded-full border border-[#0F1420] bg-[#E5484D] px-1.5 py-px text-[9px] font-bold tracking-wider text-white uppercase shadow">
              NEW
            </span>
          </Link>

          <MobileDrawer />
        </div>
      </div>
    </header>
  );
}
