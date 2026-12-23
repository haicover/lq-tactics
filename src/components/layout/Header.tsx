"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { ChampionSearch } from "./ChampionSearch";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-[#2A3145] bg-[#0F1420]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Logo />
          <MainNav className="hidden md:flex" />
        </div>

        <div className="flex items-center gap-2.5">
          <ChampionSearch className="hidden md:flex" />

          <Link
            href="/ban-pick#tier-list"
            className="relative hidden h-9 items-center gap-1.5 rounded-xl border border-[#F5C542]/50 bg-[#F5C542]/12 px-3 text-xs font-bold whitespace-nowrap text-[#F5C542] transition-all hover:bg-[#F5C542] hover:text-[#0F1420] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] sm:inline-flex"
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
