"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { href: "/ban-pick", label: "Ban/Pick" },
  { href: "/loi-choi", label: "Lối chơi" },
  { href: "/trang-bi", label: "Trang bị" },
  { href: "/phu-hieu", label: "Phù hiệu" },
  { href: "/cong-cu", label: "Công cụ" },
  { href: "/meta", label: "Meta" },
];

interface MainNavProps {
  className?: string;
}

export function MainNav({ className }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Điều hướng chính" className={cn("flex items-center gap-1", className)}>
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative inline-flex h-16 items-center px-2.5 text-sm font-medium whitespace-nowrap 2xl:px-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#F5C542]",
              isActive
                ? "text-[#F5C542]"
                : "text-slate-300 hover:text-white"
            )}
          >
            {item.label}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[#F5C542] shadow-[0_0_10px_rgba(245,197,66,0.65)]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
