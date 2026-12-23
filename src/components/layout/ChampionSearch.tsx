"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { champions, normalizeText } from "@/lib/data";
import { TierBadge } from "@/components/champion/TierBadge";
import { cn } from "@/lib/utils";

interface ChampionSearchProps {
  className?: string;
  onSelectChampion?: (championId: string) => void;
  enableShortcut?: boolean;
}

export function ChampionSearch({
  className,
  onSelectChampion,
  enableShortcut = true,
}: ChampionSearchProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!enableShortcut) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/" && !isTyping) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableShortcut]);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return champions.slice(0, 12);
    return champions.filter(
      (c) =>
        normalizeText(c.name).includes(q) ||
        normalizeText(c.title).includes(q) ||
        normalizeText(c.role).includes(q)
    );
  }, [query]);

  const handleSelect = (id: string) => {
    setOpen(false);
    setQuery("");
    if (onSelectChampion) {
      onSelectChampion(id);
    } else {
      router.push(`/trang-bi?champ=${id}`);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className={cn(
              "flex h-9 w-full items-center gap-2 rounded-xl border border-[#2A3145] bg-[#141926] px-3 text-left text-xs text-slate-400 transition-colors hover:border-[#3DD6F5]/50 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] md:w-48 lg:w-56",
              className
            )}
          />
        }
      >
        <Search className="size-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        <span className="flex-1 truncate">Tìm tướng...</span>
        <kbd className="hidden rounded border border-[#2A3145] bg-[#1A1F2E] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 lg:inline-block">
          /
        </kbd>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[300px] border border-[#2A3145] bg-[#141926] p-0 shadow-2xl ring-0"
      >
        <Command shouldFilter={false} className="bg-transparent">
          <CommandInput
            ref={inputRef}
            value={query}
            onValueChange={setQuery}
            placeholder="Nhập tên hoặc danh hiệu tướng..."
            className="text-slate-100 placeholder:text-slate-500"
          />
          <CommandList className="max-h-72">
            <CommandEmpty className="py-6 text-xs text-slate-400">
              Không tìm thấy tướng phù hợp.
            </CommandEmpty>
            <CommandGroup heading="Tướng gợi ý">
              {filtered.map((champ) => (
                <CommandItem
                  key={champ.id}
                  value={champ.id}
                  onSelect={() => handleSelect(champ.id)}
                  className="cursor-pointer rounded-lg px-2 py-1.5 data-selected:bg-[#222839]"
                >
                  <img
                    src={champ.thumb}
                    alt={champ.name}
                    width={32}
                    height={32}
                    className="size-8 shrink-0 rounded-lg border border-[#2A3145] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {champ.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      {champ.role} · {champ.title}
                    </p>
                  </div>
                  <TierBadge tier={champ.tier} size="sm" />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
