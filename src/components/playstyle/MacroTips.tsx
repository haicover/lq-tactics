import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { MacroTip } from "@/types";

interface MacroTipsProps {
  tips: MacroTip[];
}

export function MacroTips({ tips }: MacroTipsProps) {
  return (
    <Accordion
      multiple
      defaultValue={["tip-0"]}
      className="overflow-hidden rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]"
    >
      {tips.map((tip, idx) => (
        <AccordionItem
          key={tip.title}
          value={`tip-${idx}`}
          className="border-b border-[#2A3145] px-4 last:border-b-0"
        >
          <AccordionTrigger className="cursor-pointer py-3.5 text-sm font-semibold text-slate-100 hover:text-[#F5C542] hover:no-underline">
            <span className="flex items-center gap-2.5 pr-2">
              <span className="font-heading inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-[#F5C542]/15 text-xs font-bold text-[#F5C542]">
                {idx + 1}
              </span>
              <span>{tip.title}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-4 pl-8 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            {tip.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
