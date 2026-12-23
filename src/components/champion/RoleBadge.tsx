import { ROLE_META } from "@/data/roles";
import type { Role } from "@/types";
import { cn } from "@/lib/utils";
import { RoleIcon } from "./RoleIcon";

interface RoleBadgeProps {
  role: Role;
  size?: "xs" | "md";
  className?: string;
}

export function RoleBadge({ role, size = "md", className }: RoleBadgeProps) {
  const meta = ROLE_META[role];

  if (size === "xs") {
    return (
      <span
        title={meta.label}
        aria-label={meta.label}
        style={{ backgroundColor: "#0F1420E6", borderColor: `${meta.color}99`, color: meta.color }}
        className={cn(
          "inline-flex size-[18px] items-center justify-center rounded-full border shadow-sm backdrop-blur-xs",
          className
        )}
      >
        <RoleIcon role={role} className="size-[11px]" />
      </span>
    );
  }

  return (
    <span
      style={{
        backgroundColor: `${meta.color}1F`,
        borderColor: `${meta.color}66`,
        color: meta.color,
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
        className
      )}
    >
      <RoleIcon role={role} className="size-3.5" />
      <span>{meta.label}</span>
    </span>
  );
}
