import { Suspense } from "react";
import { Separator } from "@/components/ui/separator";
import { TierListSection } from "@/components/tier-list/TierListSection";
import { DraftSimulator } from "@/components/draft/DraftSimulator";

export default function BanPickPage() {
  return (
    <div className="flex flex-col gap-10">
      <TierListSection />
      <Separator className="bg-[#2A3145]" />
      <Suspense
        fallback={
          <div className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-10 text-center text-sm text-slate-400">
            Đang tải Draft Simulator...
          </div>
        }
      >
        <DraftSimulator />
      </Suspense>
    </div>
  );
}
