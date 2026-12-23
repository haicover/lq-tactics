import { Suspense } from "react";
import { BuildExplorer } from "@/components/builds/BuildExplorer";

export default function TrangBiPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-10 text-center text-sm text-slate-400">
          Đang tải trang tra cứu trang bị...
        </div>
      }
    >
      <BuildExplorer focus="items" />
    </Suspense>
  );
}
