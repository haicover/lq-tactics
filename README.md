# LQ Tactics — Cẩm nang chiến thuật Liên Quân Mobile

Ứng dụng web cẩm nang chiến thuật Liên Quân Mobile (Arena of Valor) được xây dựng bằng **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** và **shadcn/ui**, mang phong cách dark tactical gaming (`#0F1420` / `#1A1F2E`, điểm nhấn vàng gold `#F5C542`, cyan `#3DD6F5`, đỏ `#E5484D`).

## Tính năng chính

1. **Ban/Pick & Tier List (`/ban-pick`)**
   - Bảng Tier List 4 hạng **S / A / B / C** lọc theo vai trò, hạng và công tắc *Chỉ hiện tướng có trong meta*.
   - **Kéo-thả** tướng giữa các hạng bằng `dnd-kit` và tự động lưu vào `localStorage`.
   - **Xuất ảnh PNG** bảng Tier List bằng `html2canvas-pro`.
   - **Draft Simulator 2 đội** (Blue / Red): cấm 3 tướng xen kẽ + chọn 5 tướng theo thứ tự rắn (`B · RR · BB · RR · BB · R`), đồng hồ 30s (tắt/bật được), Random draft, Reset, chia sẻ URL qua base64url (`?d=`) và đánh giá đội hình sau khi hoàn tất.
2. **Lối chơi 5 vị trí (`/loi-choi`)**
   - 5 tab vai trò **Top / Jungle / Mid / ADC / Support** đồng bộ với thanh lọc Sidebar.
   - Mỗi vị trí có hero banner, nhiệm vụ chính, 3 xu hướng meta, accordion 6 mẹo macro và 5 tướng tiêu biểu.
3. **Trang bị & Phù hiệu (`/trang-bi` và `/phu-hieu`)**
   - Bố cục 2 cột (desktop) / 1 cột (mobile) với ô tìm kiếm lọc trực tiếp và nút chuyển chế độ **Vai trò / A → Z**.
   - **130 tướng mặc định Liên Quân Mobile (AOV)** sắp xếp A → Z, **100% có ảnh chân dung + splash mặc định gốc từ Garena**, đầy đủ **2–3 bộ build (× 6 món, ưu tiên build chuẩn Học Viện Garena)**, **bảng phù hiệu** và **4 mẹo chơi riêng**.
   - **Tab Kho trang bị A → Z (112 món)** gồm đủ 3 bậc (*Cao cấp, Trung cấp, Cơ bản*) và 6 nhóm (*Công vật lý, Phép thuật, Phòng thủ, Giày, Đi rừng, Phụ trợ*) kèm icon gốc & giá vàng.
   - **Tab Hệ thống Phù hiệu A → Z (31 phù hiệu)** xem theo **4 Thế lực** (có ảnh nền gốc) hoặc **Danh sách A → Z**.
   - Hỗ trợ **Copy build** nhanh vào clipboard và **Lưu build yêu thích** (`localStorage`).
4. **ChampionDetailModal (dùng chung toàn app)**
   - Bấm vào bất kỳ `ChampionCard` nào để mở modal chi tiết 3 tab (Trang bị / Phù hiệu / Lối chơi), hỗ trợ ESC, focus trap và nút xem chi tiết đầy đủ.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui (Base UI primitives)
- **Fonts:** Rajdhani (heading) + Be Vietnam Pro (body) qua `next/font/google`
- **State:** Zustand (+ `persist` cho Tier List và build yêu thích)
- **Tương tác:** `@dnd-kit/core`, `@dnd-kit/sortable`, `framer-motion`, `html2canvas-pro`, `sonner`, `lucide-react`

## Hướng dẫn chạy

```bash
# 1. Cài đặt thư viện
npm install

# 2. (Tùy chọn) Đồng bộ lại dữ liệu & 407 ảnh gốc Garena (130 tướng, 112 trang bị, 31 phù hiệu)
npm run sync:aov

# 3. Chạy môi trường development
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000).

```bash
# Kiểm tra mã nguồn & build production
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Cấu trúc thư mục

```text
├── scripts/
│   └── generate-placeholders.mjs   # Sinh SVG thumb (256x256) & splash (1280x720)
├── public/champions/               # Ảnh placeholder cục bộ cho 25 tướng
├── src/
│   ├── app/                        # Routes: /, /ban-pick, /loi-choi, /trang-bi, /phu-hieu
│   ├── components/
│   │   ├── champion/               # ChampionCard, RoleBadge, TierBadge, ItemIcon, RuneIcon, Modal
│   │   ├── layout/                 # Header, MainNav, ChampionSearch, Sidebar, MobileDrawer, Footer
│   │   ├── tier-list/              # TierListSection, TierFilterBar, TierRow, DraggableChampion
│   │   ├── draft/                  # DraftSimulator, TeamPanel, DraftCenter, DraftGrid, DraftEvaluation
│   │   ├── playstyle/              # PlaystyleView, RoleHero, MetaTrendCard, MacroTips
│   │   ├── builds/                 # BuildExplorer, ChampionPicker, ChampionBuildView
│   │   └── ui/                     # shadcn/ui primitives
│   ├── data/                       # champions.json, items.json, runes.json, roles.ts, playstyles.ts, meta.ts
│   ├── hooks/                      # use-hydrated.ts
│   ├── lib/                        # data.ts, draft.ts, copy-build.ts, utils.ts
│   ├── stores/                     # role-filter, tier-list, draft, champion-modal, favorites
│   └── types/                      # TypeScript interfaces dùng chung
```

## Thay dữ liệu thật

- **Danh sách tướng:** chỉnh `src/data/champions.json` (giữ đúng `id`, `role`, `tier`).
- **Trang bị & Phù hiệu:** chỉnh `src/data/items.json` và `src/data/runes.json`, tham chiếu theo `id`.
- **Ảnh tướng:** thay các file trong `public/champions/thumb/` và `public/champions/splash/` hoặc đổi URL trong trường `thumb`/`splash` của `champions.json`.

## Ghi chú & Bản quyền

- Dự án chứa **130 tướng mặc định**, **112 trang bị** (Cơ bản / Trung cấp / Cao cấp) và **31 phù hiệu** (4 thế lực), toàn bộ **407 hình ảnh gốc từ Garena** được tải cục bộ vào `public/aov/` qua `npm run sync:aov` để tải nhanh và không lỗi CORS khi xuất ảnh tier list.
- Nguồn dữ liệu tham khảo: [lienquan.garena.vn](https://lienquan.garena.vn) (qua kho JSON mở `MLuc24/lien-quan-data`).
- Hình ảnh gốc, tên tướng và thương hiệu *Liên Quân Mobile / Arena of Valor* thuộc bản quyền của **Garena / Tencent Games**. LQ Tactics là dự án fan-made phi thương mại.
