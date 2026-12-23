import Link from "next/link";
import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542] rounded-lg",
        className
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5C542] to-[#C88A1A] text-[#0F1420] shadow-[0_0_20px_rgba(245,197,66,0.28)] transition-transform duration-200 group-hover:scale-105">
        <Shield className="size-5 fill-[#0F1420]/15 stroke-[2.4]" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-bold tracking-[0.08em] text-white uppercase">
          LQ <span className="text-[#F5C542]">TACTICS</span>
        </span>
        <span className="hidden text-[9px] font-medium tracking-[0.2em] text-slate-400 uppercase sm:block">
          Arena of Valor
        </span>
      </span>
    </Link>
  );
}
