"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Flame, Shield, Swords, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const BOTTOM_ITEMS = [
  { href: "/ban-pick", label: "Ban/Pick", icon: Shield },
  { href: "/loi-choi", label: "Lối chơi", icon: Compass },
  { href: "/trang-bi", label: "Trang bị", icon: Swords },
  { href: "/cong-cu", label: "Công cụ", icon: Wrench },
  { href: "/meta", label: "Meta", icon: Flame },
];

/** Thanh điều hướng dưới cùng, chỉ hiện trên điện thoại (< 768px). */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Điều hướng nhanh"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[#2A3145] bg-[#0F1420]/95 backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`) ||
            (item.href === "/trang-bi" && pathname.startsWith("/phu-hieu"));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex h-[60px] flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors",
                  isActive ? "text-[#F5C542]" : "text-slate-400 active:text-white"
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-[2px] w-8 rounded-full bg-[#F5C542]"
                  />
                )}
                <Icon className="size-5" aria-hidden="true" />
                <span className="leading-none">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
