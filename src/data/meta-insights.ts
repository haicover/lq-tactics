import type { Tier } from "@/types";

export type PatchChangeType = "buff" | "nerf" | "adjust";

export interface PatchChampionChange {
  championId: string;
  type: PatchChangeType;
  summary: string;
  impact: string;
}

export interface PatchNoteEntry {
  version: string;
  date: string;
  title: string;
  highlight: string;
  changes: PatchChampionChange[];
  systemNotes: string[];
}

export interface PickBanStatEntry {
  championId: string;
  pickRate: number; // %
  banRate: number; // %
  winRate: number; // %
  trend: "up" | "down" | "stable";
}

export interface MetaTimelineEntry {
  championId: string;
  history: Record<string, Tier>;
  note: string;
}

export const TIMELINE_SEASONS = [
  "S4/2025",
  "S1/2026",
  "S2/2026",
  "Hiện tại",
] as const;

export const UPDATED_CHAMPION_MAP: Record<
  string,
  { label: string; kind: PatchChangeType }
> = {
  biron: { label: "BUFF", kind: "buff" },
  billow: { label: "BUFF", kind: "buff" },
  heino: { label: "NERF", kind: "nerf" },
  dolia: { label: "NERF", kind: "nerf" },
  stuart: { label: "BUFF", kind: "buff" },
  aoi: { label: "ĐC", kind: "adjust" },
  florentino: { label: "ĐC", kind: "adjust" },
  charlotte: { label: "BUFF", kind: "buff" },
  yue: { label: "NERF", kind: "nerf" },
  keera: { label: "BUFF", kind: "buff" },
  baldum: { label: "BUFF", kind: "buff" },
  hayate: { label: "ĐC", kind: "adjust" },
  krixi: { label: "MỚI", kind: "buff" },
  murad: { label: "MỚI", kind: "adjust" },
  annette: { label: "MỚI", kind: "buff" },
  aya: { label: "NERF", kind: "nerf" },
};

export const UPDATED_CHAMPION_IDS = new Set<string>(
  Object.keys(UPDATED_CHAMPION_MAP)
);

export const PATCH_NOTES: PatchNoteEntry[] = [
  {
    version: "Bản cập nhật Mùa Đông 2026",
    date: "23/12/2026",
    title: "Tăng sức mạnh đấu sĩ cận chiến, giảm nhẹ bộ đôi Dolia – Heino",
    highlight:
      "Meta xoay quanh kiểm soát giao tranh đường Tà Thần và bắt lẻ nhanh giữa trận. Các tướng hồi phục bị giảm nhẹ tầm ảnh hưởng khi gặp Đao/Sách Truy Hồn.",
    changes: [
      {
        championId: "biron",
        type: "buff",
        summary: "Giảm 1 giây hồi chiêu 1 ở cấp đầu và tăng lá chắn cường hóa.",
        impact: "Đè đường Top cực gắt từ cấp 2–4, trở thành lựa chọn ưu tiên Tier S.",
      },
      {
        championId: "billow",
        type: "buff",
        summary: "Tăng sát thương cơ bản chiêu 2 và tối ưu tốc độ đáp chiêu cuối.",
        impact: "Dọn rừng nhanh hơn, tỷ lệ thắng tăng rõ ở rank Cao Thủ trở lên.",
      },
      {
        championId: "charlotte",
        type: "buff",
        summary: "Tăng hiệu ứng giảm tốc đánh nội tại lên chủ lực đối phương.",
        impact: "Khắc chế cực tốt đấu sĩ tốc đánh và xạ thủ tay ngắn.",
      },
      {
        championId: "stuart",
        type: "buff",
        summary: "Rút ngắn hồi chiêu 1 và tăng sát thương cộng thêm theo công vật lý.",
        impact: "Đẩy nhịp áp đảo đường Rồng sớm, buộc địch phải dè chừng khi chọn xạ thủ tay dài.",
      },
      {
        championId: "dolia",
        type: "nerf",
        summary: "Tăng hồi chiêu cuối Thiên Thanh thêm 6 giây ở cấp đầu.",
        impact: "Vẫn rất mạnh khi ghép combo cùng Heino/Zata nhưng bớt áp lực đầu game.",
      },
      {
        championId: "heino",
        type: "nerf",
        summary: "Giảm nhẹ sát thương cấu rỉa chiêu 1 dạng đánh xa.",
        impact: "Cần căn vị trí tốt hơn trước khi chuyển dạng cận chiến mở giao tranh.",
      },
      {
        championId: "yue",
        type: "nerf",
        summary: "Giảm 5% tỷ lệ công phép ở điểm cắt chiêu 2.",
        impact: "Vẫn giữ vị thế pháp sư cấu rỉa số 1 nhưng không còn one-shot quá dễ đầu trận.",
      },
      {
        championId: "aoi",
        type: "adjust",
        summary: "Cân bằng sát thương đầu trận, tăng nhẹ tỷ lệ ở cuối trận.",
        impact: "Khuyến khích người chơi Aoi tích cực kiểm soát mục tiêu lớn thay vì băng trụ liều.",
      },
    ],
    systemNotes: [
      "Tăng nhẹ giá trị vàng của Rồng Ánh Sáng đầu tiên nhằm thúc đẩy giao tranh phút 2.",
      "Tối ưu hiển thị biểu tượng Trọng Thương khi lên Đao Truy Hồn và Sách Truy Hồn.",
      "Điều chỉnh nhỏ tốc độ hồi máu tại tế đàn sau phút 15.",
    ],
  },
  {
    version: "Bản cân bằng Giữa Mùa",
    date: "02/12/2026",
    title: "Củng cố dàn đỡ đòn mở giao tranh & sát thủ phép đi rừng",
    highlight:
      "Baldum và Keera được tăng nhẹ chỉ số cốt lõi giúp đa dạng hóa đội hình ban/pick ngoài các tướng quen thuộc.",
    changes: [
      {
        championId: "baldum",
        type: "buff",
        summary: "Tăng giáp cộng thêm từ nội tại và giảm tiêu hao năng lượng chiêu 2.",
        impact: "Tuyến trước cực cứng trước các đội hình dồn sát thương vật lý.",
      },
      {
        championId: "keera",
        type: "buff",
        summary: "Tăng tốc chạy trong trạng thái chiêu cuối xuyên tường.",
        impact: "Áp sát xạ thủ linh hoạt hơn, thường xuyên xuất hiện trong lượt cấm.",
      },
      {
        championId: "aya",
        type: "nerf",
        summary: "Giảm nhẹ lớp lá chắn tạo ra khi nhập vào chủ lực.",
        impact: "Hạn chế combo bất tử với đấu sĩ/xạ thủ nhưng vẫn là lựa chọn bảo kê hàng đầu.",
      },
      {
        championId: "florentino",
        type: "adjust",
        summary: "Giữ sát thương chuẩn theo % máu, giảm nhẹ hồi máu khi nhặt hoa hụt.",
        impact: "Tăng tính phân hóa kỹ năng giữa người mới và cao thủ Florentino.",
      },
    ],
    systemNotes: [
      "Cập nhật gợi ý trang bị mặc định ở Học Viện Liên Quân cho 20+ tướng.",
      "Cân bằng lượng sát thương cộng thêm của Gươm Loki lên quái rừng.",
    ],
  },
];

// Reference/editorial community statistics (marked clearly as mock/reference in UI)
export const PICK_BAN_STATS: PickBanStatEntry[] = [
  { championId: "dolia", pickRate: 18.4, banRate: 68.2, winRate: 53.6, trend: "down" },
  { championId: "aya", pickRate: 16.9, banRate: 61.5, winRate: 54.1, trend: "stable" },
  { championId: "aoi", pickRate: 19.2, banRate: 54.8, winRate: 51.8, trend: "up" },
  { championId: "heino", pickRate: 17.5, banRate: 49.3, winRate: 52.9, trend: "down" },
  { championId: "florentino", pickRate: 21.8, banRate: 46.7, winRate: 52.4, trend: "stable" },
  { championId: "yue", pickRate: 18.1, banRate: 43.2, winRate: 52.1, trend: "down" },
  { championId: "zip", pickRate: 12.6, banRate: 41.0, winRate: 53.2, trend: "stable" },
  { championId: "billow", pickRate: 15.8, banRate: 38.4, winRate: 53.8, trend: "up" },
  { championId: "stuart", pickRate: 20.5, banRate: 35.1, winRate: 53.4, trend: "up" },
  { championId: "biron", pickRate: 17.9, banRate: 32.7, winRate: 53.9, trend: "up" },
  { championId: "keera", pickRate: 14.3, banRate: 30.2, winRate: 52.7, trend: "up" },
  { championId: "paine", pickRate: 13.7, banRate: 29.4, winRate: 51.9, trend: "stable" },
  { championId: "hayate", pickRate: 24.6, banRate: 27.1, winRate: 51.2, trend: "stable" },
  { championId: "krixi", pickRate: 26.2, banRate: 18.5, winRate: 52.5, trend: "up" },
  { championId: "baldum", pickRate: 15.1, banRate: 22.8, winRate: 54.0, trend: "up" },
  { championId: "murad", pickRate: 19.4, banRate: 21.3, winRate: 50.8, trend: "stable" },
  { championId: "violet", pickRate: 23.1, banRate: 16.4, winRate: 51.6, trend: "stable" },
  { championId: "annette", pickRate: 14.8, banRate: 14.2, winRate: 52.8, trend: "up" },
  { championId: "charlotte", pickRate: 13.2, banRate: 19.7, winRate: 53.1, trend: "up" },
  { championId: "tulen", pickRate: 16.4, banRate: 15.0, winRate: 51.4, trend: "down" },
];

export const META_TIMELINE: MetaTimelineEntry[] = [
  {
    championId: "biron",
    history: { "S4/2025": "B", "S1/2026": "A", "S2/2026": "A", "Hiện tại": "S" },
    note: "Liên tục được tăng nhẹ chỉ số đầu trận, vươn lên làm vua đường Tà Thần.",
  },
  {
    championId: "billow",
    history: { "S4/2025": "C", "S1/2026": "B", "S2/2026": "A", "Hiện tại": "S" },
    note: "Bùng nổ sau đợt tối ưu tốc độ dọn rừng và chiêu cuối mới.",
  },
  {
    championId: "baldum",
    history: { "S4/2025": "B", "S1/2026": "B", "S2/2026": "A", "Hiện tại": "S" },
    note: "Trở lại mạnh mẽ để khắc chế dàn xạ thủ vật lý và sát thủ lao vào.",
  },
  {
    championId: "charlotte",
    history: { "S4/2025": "B", "S1/2026": "A", "S2/2026": "A", "Hiện tại": "S" },
    note: "Cực kỳ hiệu quả trong meta nhiều đấu sĩ/xạ thủ tốc đánh.",
  },
  {
    championId: "florentino",
    history: { "S4/2025": "S", "S1/2026": "S", "S2/2026": "S", "Hiện tại": "S" },
    note: "Phong độ ổn định bậc nhất mọi mùa giải ở tay người chơi kỹ năng cao.",
  },
  {
    championId: "dolia",
    history: { "S4/2025": "S", "S1/2026": "S", "S2/2026": "S", "Hiện tại": "S" },
    note: "Dù bị nerf nhẹ hồi chiêu nhưng vẫn luôn đứng top lượt cấm.",
  },
  {
    championId: "stuart",
    history: { "S4/2025": "B", "S1/2026": "A", "S2/2026": "A", "Hiện tại": "S" },
    note: "Khả năng miễn sát thương vật lý giúp Stuart áp đảo kèo xạ thủ đầu trận.",
  },
  {
    championId: "tulen",
    history: { "S4/2025": "S", "S1/2026": "S", "S2/2026": "A", "Hiện tại": "S" },
    note: "Từng tụt nhẹ vì meta cấu rỉa tầm xa nhưng vẫn giữ sức mạnh snowball tốt.",
  },
  {
    championId: "yue",
    history: { "S4/2025": "A", "S1/2026": "S", "S2/2026": "S", "Hiện tại": "S" },
    note: "Pháp sư cấu rỉa giữ vững ngôi vương dù giảm nhẹ hệ số công phép.",
  },
  {
    championId: "quillen",
    history: { "S4/2025": "A", "S1/2026": "B", "S2/2026": "B", "Hiện tại": "C" },
    note: "Gặp khó trong meta trợ thủ chuộng Đại Địa Ma Nhãn soi tàng hình.",
  },
  {
    championId: "yorn",
    history: { "S4/2025": "B", "S1/2026": "B", "S2/2026": "C", "Hiện tại": "C" },
    note: "Kém cơ động trước dàn sát thủ bay nhảy như Aoi, Paine, Keera.",
  },
  {
    championId: "lu-bo",
    history: { "S4/2025": "A", "S1/2026": "B", "S2/2026": "B", "Hiện tại": "B" },
    note: "Vẫn ổn định khi tay đôi nhưng dễ bị giảm tác dụng bởi đồ Trọng Thương.",
  },
];
