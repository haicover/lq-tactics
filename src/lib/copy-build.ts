import { resolveItems } from "@/lib/data";
import type { BuildSet, Champion } from "@/types";

export function formatBuildForCopy(champion: Champion, build?: BuildSet): string {
  const targetBuild = build ?? champion.builds?.[0];
  if (!targetBuild) {
    return `${champion.name}: Đang cập nhật build.`;
  }

  const itemNames = resolveItems(targetBuild.items).map((item) => item.name);
  const runePart = champion.runePage
    ? ` Phù hiệu: ${champion.runePage.mainBranch} + ${champion.runePage.secondary
        .map((r) => r.name)
        .join(", ")}`
    : "";

  return `${champion.name} - ${targetBuild.name}: [${itemNames.join(", ")}]${runePart}`;
}
