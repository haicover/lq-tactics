import {
  Crosshair,
  HeartHandshake,
  Shield,
  Sparkles,
  Trees,
} from "lucide-react";
import type { Role } from "@/types";
import { cn } from "@/lib/utils";

interface RoleIconProps {
  role: Role;
  className?: string;
}

export function RoleIcon({ role, className }: RoleIconProps) {
  const cls = cn("size-4 shrink-0", className);
  switch (role) {
    case "Top":
      return <Shield className={cls} aria-hidden="true" />;
    case "Jungle":
      return <Trees className={cls} aria-hidden="true" />;
    case "Mid":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "ADC":
      return <Crosshair className={cls} aria-hidden="true" />;
    case "Support":
      return <HeartHandshake className={cls} aria-hidden="true" />;
  }
}
