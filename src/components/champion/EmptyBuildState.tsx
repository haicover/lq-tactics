import { Wrench } from "lucide-react";

interface EmptyBuildStateProps {
  championName?: string;
  label?: string;
}

export function EmptyBuildState({ championName, label }: EmptyBuildStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[#2A3145] bg-[#141926]/65 px-6 py-12 text-center">
      <div className="mb-3 flex size-12 items-center justify-center rounded-2xl border border-[#2A3145] bg-[#1A1F2E] text-[#3DD6F5]">
        <Wrench className="size-6" aria-hidden="true" />
      </div>
      <h3 className="font-heading text-xl font-bold tracking-wide text-white uppercase">
        {label ?? "Đang cập nhật build cho tướng này"}
      </h3>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
        {championName
          ? `Dữ liệu trang bị và phù hiệu chi tiết cho ${championName} đang được cập nhật.`
          : "Dữ liệu đang được cập nhật. Vui lòng quay lại sau."}
      </p>
    </div>
  );
}
