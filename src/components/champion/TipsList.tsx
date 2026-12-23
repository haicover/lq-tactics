import { Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface TipsListProps {
  tips: string[];
  className?: string;
}

export function TipsList({ tips, className }: TipsListProps) {
  if (tips.length === 0) return null;

  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {tips.map((tip, index) => (
        <li
          key={index}
          className="flex items-start gap-3 rounded-xl border border-[#2A3145]/80 bg-[#141926]/80 p-3 text-sm leading-relaxed text-slate-200"
        >
          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-[#F5C542]/15 text-[#F5C542]">
            <Lightbulb className="size-3.5" aria-hidden="true" />
          </span>
          <span>{tip}</span>
        </li>
      ))}
    </ul>
  );
}
