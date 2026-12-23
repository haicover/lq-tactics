"use client";

import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ROLE_META, ROLES, TIER_META, TIERS } from "@/data/roles";
import type { Role, Tier } from "@/types";
import { cn } from "@/lib/utils";

interface TierFilterBarProps {
  role: Role | null;
  onRoleChange: (role: Role | null) => void;
  selectedTiers: Tier[];
  onSelectedTiersChange: (tiers: Tier[]) => void;
  metaOnly: boolean;
  onMetaOnlyChange: (value: boolean) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onReset: () => void;
}

export function TierFilterBar({
  role,
  onRoleChange,
  selectedTiers,
  onSelectedTiersChange,
  metaOnly,
  onMetaOnlyChange,
  searchQuery,
  onSearchQueryChange,
  onReset,
}: TierFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Role filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Vai trò
          </span>
          <ToggleGroup
            value={[role ?? "ALL"]}
            onValueChange={(vals) => {
              const last = vals[vals.length - 1];
              if (!last || last === "ALL") {
                onRoleChange(null);
              } else {
                onRoleChange(last as Role);
              }
            }}
            spacing={1}
            className="flex-wrap"
          >
            <ToggleGroupItem
              value="ALL"
              className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
            >
              Tất cả
            </ToggleGroupItem>
            {ROLES.map((r) => (
              <ToggleGroupItem
                key={r}
                value={r}
                className="h-8 rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-slate-300 data-pressed:border-[#F5C542]/70 data-pressed:bg-[#F5C542]/15 data-pressed:text-[#F5C542]"
              >
                {ROLE_META[r].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        {/* Reset button */}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onReset}
          className="h-8 border-[#2A3145] bg-[#141926] text-xs text-slate-300 hover:border-[#F5C542]/50 hover:text-[#F5C542]"
        >
          <RotateCcw className="size-3.5" />
          <span>Khôi phục mặc định</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2A3145]/70 pt-3">
        {/* Tier rank multi-select */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Hạng
          </span>
          <ToggleGroup
            multiple
            value={selectedTiers}
            onValueChange={(vals) => {
              if (vals.length === 0) return; // luôn giữ ít nhất 1 tier hiển thị
              onSelectedTiersChange(vals as Tier[]);
            }}
            spacing={1}
          >
            {TIERS.map((tier) => {
              const active = selectedTiers.includes(tier);
              const meta = TIER_META[tier];
              return (
                <ToggleGroupItem
                  key={tier}
                  value={tier}
                  style={
                    active
                      ? {
                          color: meta.color,
                          borderColor: `${meta.color}99`,
                          backgroundColor: `${meta.color}1F`,
                        }
                      : undefined
                  }
                  className={cn(
                    "font-heading h-8 w-9 rounded-lg border border-[#2A3145] bg-[#141926] text-sm font-bold text-slate-400"
                  )}
                >
                  {tier}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
        </div>

        {/* Search + Meta only toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-52">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Tìm nhanh tướng..."
              className="h-8 border-[#2A3145] bg-[#141926] pl-8 text-xs text-slate-100 placeholder:text-slate-500"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-200 select-none">
            <Switch checked={metaOnly} onCheckedChange={onMetaOnlyChange} />
            <span>Chỉ hiện tướng có trong meta</span>
          </label>
        </div>
      </div>
    </div>
  );
}
