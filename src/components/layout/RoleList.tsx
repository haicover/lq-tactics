"use client";

import { LayoutGrid } from "lucide-react";
import { ROLE_META, ROLES } from "@/data/roles";
import { champions, roleCounts } from "@/lib/data";
import { useRoleFilterStore } from "@/stores/role-filter";
import { RoleIcon } from "@/components/champion/RoleIcon";
import { cn } from "@/lib/utils";

interface RoleListProps {
  onSelect?: () => void;
  className?: string;
}

export function RoleList({ onSelect, className }: RoleListProps) {
  const activeRole = useRoleFilterStore((s) => s.role);
  const setRole = useRoleFilterStore((s) => s.setRole);
  const toggleRole = useRoleFilterStore((s) => s.toggleRole);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <button
        type="button"
        onClick={() => {
          setRole(null);
          onSelect?.();
        }}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#F5C542]",
          activeRole === null
            ? "border-[#F5C542]/60 bg-[#F5C542]/12 text-[#F5C542]"
            : "border-transparent text-slate-300 hover:border-[#2A3145] hover:bg-[#1A1F2E] hover:text-white"
        )}
      >
        <span className="flex items-center gap-2.5">
          <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
          <span>Tất cả vị trí</span>
        </span>
        <span
          className={cn(
            "rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
            activeRole === null
              ? "bg-[#F5C542]/20 text-[#F5C542]"
              : "bg-[#222839] text-slate-400"
          )}
        >
          {champions.length}
        </span>
      </button>

      {ROLES.map((role) => {
        const meta = ROLE_META[role];
        const isActive = activeRole === role;
        return (
          <button
            key={role}
            type="button"
            onClick={() => {
              toggleRole(role);
              onSelect?.();
            }}
            className={cn(
              "flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#F5C542]",
              isActive
                ? "border-[#F5C542]/60 bg-[#F5C542]/12 text-white shadow-[0_0_16px_rgba(245,197,66,0.12)]"
                : "border-transparent text-slate-300 hover:border-[#2A3145] hover:bg-[#1A1F2E] hover:text-white"
            )}
          >
            <span className="flex items-center gap-2.5">
              <span
                style={{
                  color: isActive ? "#F5C542" : meta.color,
                  backgroundColor: `${isActive ? "#F5C542" : meta.color}1A`,
                }}
                className="flex size-7 items-center justify-center rounded-lg"
              >
                <RoleIcon role={role} className="size-4" />
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span>{meta.label}</span>
                <span className="text-[10px] font-normal text-slate-400">
                  {meta.viName}
                </span>
              </span>
            </span>
            <span
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
                isActive
                  ? "bg-[#F5C542]/20 text-[#F5C542]"
                  : "bg-[#222839] text-slate-400"
              )}
            >
              {roleCounts[role]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
