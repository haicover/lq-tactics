import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-[#2A3145] bg-[#1A1F2E]/50 px-6 py-16 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl border border-[#F5C542]/40 bg-[#F5C542]/10 text-[#F5C542]">
        <Compass className="size-8" aria-hidden="true" />
      </div>
      <p className="font-heading text-6xl font-bold tracking-wider text-[#F5C542]">
        404
      </p>
      <h1 className="font-heading mt-2 text-2xl font-bold tracking-wide text-white uppercase">
        Không tìm thấy trang chiến thuật
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        Đường dẫn bạn vừa mở không tồn tại hoặc đã được di chuyển. Hãy quay về trang chủ để tiếp tục tra cứu meta.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-[#F5C542] px-5 text-sm font-bold text-[#0F1420] transition-colors hover:bg-[#ffd561]"
      >
        <Home className="size-4" aria-hidden="true" />
        <span>Về trang chủ</span>
      </Link>
    </div>
  );
}
