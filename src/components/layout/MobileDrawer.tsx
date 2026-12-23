"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { NAV_ITEMS } from "./MainNav";
import { Logo } from "./Logo";
import { ChampionSearch } from "./ChampionSearch";
import { RoleList } from "./RoleList";
import { cn } from "@/lib/utils";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Mở menu"
            className="size-10 border-[#2A3145] bg-[#1A1F2E] text-slate-200 hover:border-[#F5C542]/50 hover:text-[#F5C542] xl:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[86vw] max-w-[340px] border-l border-[#2A3145] bg-[#0F1420] p-0 text-slate-100 sm:max-w-[340px]"
      >
        <SheetHeader className="border-b border-[#2A3145] px-4 py-3.5 text-left">
          <SheetTitle className="sr-only">Menu LQ Tactics</SheetTitle>
          <SheetDescription className="sr-only">
            Điều hướng và lọc vị trí tướng trên thiết bị di động
          </SheetDescription>
          <Logo onClick={() => setOpen(false)} />
        </SheetHeader>

        <div className="safe-bottom flex flex-1 flex-col gap-5 overflow-y-auto p-4">
          <div className="md:hidden">
            <ChampionSearch
              enableShortcut={false}
              onSelectChampion={() => setOpen(false)}
            />
          </div>

          <Link
            href="/meta"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E5A924] px-4 py-2.5 text-sm font-bold text-[#0F1420] shadow-md"
          >
            <Flame className="size-4" aria-hidden="true" />
            <span>Meta hôm nay</span>
            <span className="rounded-full bg-[#E5484D] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase">
              NEW
            </span>
          </Link>

          <div className="flex flex-col gap-1">
            <p className="font-heading mb-1 px-2 text-xs font-bold tracking-[0.14em] text-slate-400 uppercase">
              Danh mục
            </p>
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border-[#F5C542]/50 bg-[#F5C542]/12 text-[#F5C542]"
                      : "border-transparent text-slate-200 hover:bg-[#1A1F2E]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Separator className="bg-[#2A3145]" />

          <div>
            <p className="font-heading mb-2 px-2 text-xs font-bold tracking-[0.14em] text-slate-400 uppercase">
              Lọc theo vị trí
            </p>
            <RoleList onSelect={() => setOpen(false)} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
