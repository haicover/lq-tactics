import type { ItemType, Role, Tier } from "@/types";

export const ROLES: Role[] = ["Top", "Jungle", "Mid", "ADC", "Support"];
export const TIERS: Tier[] = ["S", "A", "B", "C"];

export const ROLE_META: Record<
  Role,
  {
    label: string;
    viName: string;
    short: string;
    color: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    defaultTips: string[];
  }
> = {
  Top: {
    label: "Top",
    viName: "Đường Tà Thần",
    short: "TOP",
    color: "#F59E0B",
    bgClass: "bg-amber-500/15",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/40",
    defaultTips: [
      "Giữ tầm nhìn bụi sông quanh phút 1:30 để tránh rừng địch gank sớm.",
      "Đẩy lính nhanh trước khi di chuyển xuống đường giữa hỗ trợ tranh chấp mục tiêu.",
      "Ưu tiên giữ lợi thế máu và trao đổi chiêu ngắn theo nhịp hồi chiêu.",
      "Ở giữa trận, chọn thời điểm mở góc sau hoặc tách đẩy tạo áp lực trụ.",
    ],
  },
  Jungle: {
    label: "Jungle",
    viName: "Đi Rừng",
    short: "JGL",
    color: "#22C55E",
    bgClass: "bg-emerald-500/15",
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500/40",
    defaultTips: [
      "Lên cấp 4 nhanh nhất có thể để mở nhịp gank đầu tiên quanh lane rồng.",
      "Theo dõi thời gian hồi bùa lợi và vị trí rừng địch qua bản đồ nhỏ.",
      "Dùng Trừng Trị chuẩn xác khi tranh chấp Rồng hoặc Tà Thần Caesar.",
      "Không cố lao vào đầu giao tranh nếu là sát thủ; chờ chủ lực địch lộ vị trí.",
    ],
  },
  Mid: {
    label: "Mid",
    viName: "Đường Giữa",
    short: "MID",
    color: "#A78BFA",
    bgClass: "bg-violet-400/15",
    textClass: "text-violet-300",
    borderClass: "border-violet-400/40",
    defaultTips: [
      "Dọn lính nhanh rồi đảo cánh hỗ trợ rừng hoặc xạ thủ kiểm soát sông.",
      "Giữ vị trí ở tuyến sau khi giao tranh tổng, tận dụng tầm chiêu cấu rỉa.",
      "Kiểm tra bụi ven sông trước khi di chuyển để tránh bị bắt lẻ giữa đường.",
      "Cân nhắc lên Sách Truy Hồn sớm nếu đội hình địch hồi phục mạnh.",
    ],
  },
  ADC: {
    label: "ADC",
    viName: "Xạ Thủ",
    short: "ADC",
    color: "#F97316",
    bgClass: "bg-orange-500/15",
    textClass: "text-orange-400",
    borderClass: "border-orange-500/40",
    defaultTips: [
      "Tập trung farm ổn định và giữ mạng ở giai đoạn đầu để đạt mốc trang bị.",
      "Luôn đứng gần trợ thủ và tường có lối thoát khi giao tranh nổ ra.",
      "Bắn mục tiêu gần nhất an toàn thay vì lao lên đuổi sát chủ lực địch.",
      "Chủ động tham gia ép trụ và ăn Rồng cùng đồng đội khi đã có lợi thế lính.",
    ],
  },
  Support: {
    label: "Support",
    viName: "Trợ Thủ",
    short: "SUP",
    color: "#3DD6F5",
    bgClass: "bg-cyan-400/15",
    textClass: "text-cyan-300",
    borderClass: "border-cyan-400/40",
    defaultTips: [
      "Soi bụi và giữ tầm nhìn trước khi đồng đội tiến vào khu vực mục tiêu lớn.",
      "Bảo vệ xạ thủ khỏi sát thủ bằng hiệu ứng khống chế đúng thời điểm.",
      "Đầu trận nên đi cùng mid hoặc rừng để tạo áp lực sớm ở sông.",
      "Không ôm lính của chủ lực; ưu tiên trang bị trợ thủ và giáp hỗ trợ đội.",
    ],
  },
};

export const TIER_META: Record<
  Tier,
  {
    label: string;
    color: string;
    score: number;
    textClass: string;
    bgClass: string;
    borderClass: string;
    ringClass: string;
  }
> = {
  S: {
    label: "S",
    color: "#F5C542",
    score: 4,
    textClass: "text-[#F5C542]",
    bgClass: "bg-[#F5C542]/12",
    borderClass: "border-[#F5C542]",
    ringClass: "hover:border-[#FFE07D]",
  },
  A: {
    label: "A",
    color: "#3DD6F5",
    score: 3,
    textClass: "text-[#3DD6F5]",
    bgClass: "bg-[#3DD6F5]/12",
    borderClass: "border-[#3DD6F5]",
    ringClass: "hover:border-[#7BE6FA]",
  },
  B: {
    label: "B",
    color: "#B794F6",
    score: 2,
    textClass: "text-[#B794F6]",
    bgClass: "bg-[#B794F6]/12",
    borderClass: "border-[#B794F6]",
    ringClass: "hover:border-[#D4BEFA]",
  },
  C: {
    label: "C",
    color: "#8A93A6",
    score: 1,
    textClass: "text-[#8A93A6]",
    bgClass: "bg-[#8A93A6]/12",
    borderClass: "border-[#8A93A6]",
    ringClass: "hover:border-[#B2BACC]",
  },
};

export const ITEM_TYPE_META: Record<
  ItemType,
  {
    label: string;
    color: string;
    borderClass: string;
    bgClass: string;
    textClass: string;
    gradient: string;
  }
> = {
  attack: {
    label: "Công vật lý",
    color: "#E5484D",
    borderClass: "border-[#E5484D]",
    bgClass: "bg-[#E5484D]/15",
    textClass: "text-[#F2797D]",
    gradient: "from-[#E5484D]/35 to-[#2A1418]",
  },
  magic: {
    label: "Phép thuật",
    color: "#3B82F6",
    borderClass: "border-[#3B82F6]",
    bgClass: "bg-[#3B82F6]/15",
    textClass: "text-[#6BA5FF]",
    gradient: "from-[#3B82F6]/35 to-[#121D33]",
  },
  defense: {
    label: "Phòng thủ",
    color: "#22C55E",
    borderClass: "border-[#22C55E]",
    bgClass: "bg-[#22C55E]/15",
    textClass: "text-[#5CE08C]",
    gradient: "from-[#22C55E]/35 to-[#10261A]",
  },
  boots: {
    label: "Giày",
    color: "#F5C542",
    borderClass: "border-[#F5C542]",
    bgClass: "bg-[#F5C542]/15",
    textClass: "text-[#F5C542]",
    gradient: "from-[#F5C542]/35 to-[#292210]",
  },
  jungle: {
    label: "Đi rừng",
    color: "#A855F7",
    borderClass: "border-[#A855F7]",
    bgClass: "bg-[#A855F7]/15",
    textClass: "text-[#C78DFF]",
    gradient: "from-[#A855F7]/35 to-[#20132E]",
  },
  support: {
    label: "Phụ trợ",
    color: "#14B8A6",
    borderClass: "border-[#14B8A6]",
    bgClass: "bg-[#14B8A6]/15",
    textClass: "text-[#2DD4BF]",
    gradient: "from-[#14B8A6]/35 to-[#0E2625]",
  },
};
