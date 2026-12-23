import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { META_SOURCE, META_UPDATED, SOURCE_URL } from "@/data/meta";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-[#2A3145] bg-[#0F1420]/90">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-3 px-3 py-6 text-xs leading-relaxed text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            Dữ liệu tham khảo, meta cập nhật{" "}
            <strong className="font-semibold text-slate-200">{META_UPDATED}</strong>
          </span>
          <span aria-hidden="true" className="text-[#2A3145]">
            •
          </span>
          <span>Nguồn: {META_SOURCE}</span>
          <span aria-hidden="true" className="text-[#2A3145]">
            •
          </span>
          <Link
            href={SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#3DD6F5] hover:underline"
          >
            <span>Trang chủ Liên Quân</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </Link>
        </div>

        <p className="text-[11px] text-slate-500">
          Hình ảnh và tên tướng thuộc bản quyền của Garena / Tencent Games. LQ Tactics là dự án fan-made phi thương mại.
        </p>
      </div>
    </footer>
  );
}
