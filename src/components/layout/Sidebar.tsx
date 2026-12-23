"use client";

import { Calendar, Filter } from "lucide-react";
import { META_UPDATED } from "@/data/meta";
import { useRoleFilterStore } from "@/stores/role-filter";
import { RoleList } from "./RoleList";

export function Sidebar() {
  const activeRole = useRoleFilterStore((s) => s.role);
  const setRole = useRoleFilterStore((s) => s.setRole);

  return (
    <aside
      aria-label="Lọc theo vị trí"
      className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col overflow-y-auto border-r border-[#2A3145] bg-[#0F1420]/75 px-3 py-5 backdrop-blur-sm supports-[height:100dvh]:h-[calc(100dvh-4rem)] xl:flex 2xl:w-64"
    >
      <div className="mb-3 flex items-center justify-between px-2">
        <h2 className="font-heading flex items-center gap-1.5 text-sm font-bold tracking-[0.12em] text-slate-300 uppercase">
          <Filter className="size-3.5 text-[#F5C542]" aria-hidden="true" />
          <span>Vị trí</span>
        </h2>
        {activeRole && (
          <button
            type="button"
            onClick={() => setRole(null)}
            className="cursor-pointer text-[11px] font-medium text-[#3DD6F5] hover:underline"
          >
            Bỏ lọc
          </button>
        )}
      </div>

      <RoleList />

      <div className="mt-auto rounded-xl border border-[#2A3145] bg-[#1A1F2E]/70 p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F5C542]">
          <Calendar className="size-3.5" aria-hidden="true" />
          <span>Meta cập nhật</span>
        </div>
        <p className="mt-1 text-xs font-medium text-slate-200">{META_UPDATED}</p>
        <p className="mt-1 text-[11px] leading-snug text-slate-400">
          Chọn một vị trí để lọc đồng bộ toàn bộ danh sách tướng trong ứng dụng.
        </p>
      </div>
    </aside>
  );
}
