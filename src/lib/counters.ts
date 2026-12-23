import { champions, getChampion } from "@/lib/data";
import { TIER_META } from "@/data/roles";
import type { Champion } from "@/types";

export interface CounterPickResult {
  champion: Champion;
  rating: "Khắc chế cứng" | "Ưu thế lớn" | "Khắc chế tốt";
  reason: string;
}

const CURATED_COUNTERS: Record<string, { id: string; rating: CounterPickResult["rating"]; reason: string }[]> = {
  florentino: [
    { id: "aleister", rating: "Khắc chế cứng", reason: "Chiêu cuối Ngục Tù Vĩnh Hằng khóa cứng khiến Florentino không thể nhặt hoa và bị dồn sát thương chết ngay." },
    { id: "arum", rating: "Khắc chế cứng", reason: "Thú Khốn bỏ qua mọi kháng hiệu ứng, ghim chết Florentino ngay khi hắn lao vào giữa đội hình." },
    { id: "charlotte", rating: "Ưu thế lớn", reason: "Nội tại giảm tốc đánh và sát thương combo giúp Charlotte trao đổi chiêu bền bỉ ngang kèo với Florentino." },
    { id: "omen", rating: "Khắc chế tốt", reason: "Sát Vực trói chặt không gian di chuyển, hạn chế tối đa biên độ nhặt hoa vòng cung." },
    { id: "marja", rating: "Khắc chế tốt", reason: "Cấu rỉa tầm trung và bật Hồn Ma bất tử né trọn chuỗi hoa ở đường Tà Thần." },
  ],
  aoi: [
    { id: "aleister", rating: "Khắc chế cứng", reason: "Khóa mục tiêu chắc chắn ngay khi Aoi đáp dây xuống bắt chủ lực." },
    { id: "arum", rating: "Khắc chế cứng", reason: "Giữ Thú Khốn để trói ngược mỗi khi Aoi bay vào tuyến sau." },
    { id: "baldum", rating: "Ưu thế lớn", reason: "Lượng giáp khổng lồ và Địa Lao hất tung cắt đứt hoàn toàn chuỗi đu dây của Aoi." },
    { id: "mina", rating: "Khắc chế tốt", reason: "Khiêu khích diện rộng buộc Aoi phải đứng lại chịu đòn thay vì rút bằng chiêu cuối." },
    { id: "zip", rating: "Khắc chế tốt", reason: "Nuốt gọn xạ thủ giải cứu tức thì khiến pha băng trụ của Aoi đổ sông đổ bể." },
  ],
  murad: [
    { id: "arum", rating: "Khắc chế cứng", reason: "Canh góc đặt bóng chiêu 1 hoặc ngay lúc Murad vừa lướt vào để Thú Khốn." },
    { id: "aleister", rating: "Khắc chế cứng", reason: "Khóa chặt khiến Murad không kịp quay về bóng an toàn." },
    { id: "kriknak", rating: "Ưu thế lớn", reason: "Cướp rừng áp đảo giai đoạn đầu, không cho Murad khoảng trống tích nội tại." },
    { id: "nakroth", rating: "Khắc chế tốt", reason: "Cơ động tương đương để đuổi thẳng tới bóng chiêu 1 và dọn sạch quái rừng của Murad." },
    { id: "max", rating: "Khắc chế tốt", reason: "Chiêu cuối soi sáng vị trí đặt bóng và bay thẳng tới kết liễu." },
  ],
  hayate: [
    { id: "arum", rating: "Khắc chế cứng", reason: "Ngắt ngay chiêu cuối Bão Phi Tiêu của Hayate và dồn sát thương cùng đồng đội." },
    { id: "aleister", rating: "Khắc chế cứng", reason: "Khống chế không thể giải bằng Thanh Tẩy, khóa chết Hayate giữa vòng vây." },
    { id: "valhein", rating: "Ưu thế lớn", reason: "Đè đường cực gắt từ cấp 1–4 khiến Hayate thọt vàng và chậm ngưỡng 150% tốc đánh." },
    { id: "paine", rating: "Ưu thế lớn", reason: "Câm lặng và sốc sát thương phép từ tầm xa trước khi Hayate kịp thả diều." },
    { id: "kaine", rating: "Khắc chế tốt", reason: "Tàng hình áp sát dồn combo chớp nhoáng ép Hayate luôn phải chơi phòng ngự." },
  ],
  dolia: [
    { id: "chaugnar", rating: "Khắc chế tốt", reason: "Giải khống chế và giảm tác dụng chuỗi làm choáng khi Dolia reset chiêu cuối cho đồng đội." },
    { id: "zip", rating: "Ưu thế lớn", reason: "Cứu đồng đội khỏi chuỗi double ultimate do Dolia kích hoạt." },
    { id: "grakk", rating: "Khắc chế tốt", reason: "Kéo tách Dolia khỏi xạ thủ khiến khả năng hồi máu và liên kết chiêu bị ngắt quãng." },
    { id: "lauriel", rating: "Ưu thế lớn", reason: "Trừng phạt mạnh khi đội hình Dolia đứng cụm trong vùng nước chiêu 2." },
  ],
  aya: [
    { id: "maloch", rating: "Ưu thế lớn", reason: "Sát thương chuẩn diện rộng xuyên qua lớp lá chắn ảo dày mà Aya tạo ra." },
    { id: "hayate", rating: "Ưu thế lớn", reason: "Xả sát thương chuẩn liên hoàn phá giáp ảo nhanh chóng ở giữa và cuối trận." },
    { id: "arum", rating: "Khắc chế cứng", reason: "Khóa chết vật chủ đang mang Aya giúp cả đội hạ gục 2 mục tiêu cùng lúc." },
    { id: "aleister", rating: "Khắc chế cứng", reason: "Ngục Tù Vĩnh Hằng bỏ qua mọi lá chắn, vô hiệu hóa lối chơi bất tử của Aya." },
  ],
  krixi: [
    { id: "paine", rating: "Khắc chế cứng", reason: "Câm lặng và bay thẳng sau lưng khiến Krixi không kịp ném hất tung bảo vệ bản thân." },
    { id: "aoi", rating: "Ưu thế lớn", reason: "Độ cơ động vượt trội dễ dàng né chiêu 1/2 và sốc sát thương Krixi tức thì." },
    { id: "zata", rating: "Ưu thế lớn", reason: "Bay chiêu cuối không thể bị chọn làm mục tiêu để băng trụ kết liễu Krixi." },
    { id: "nakroth", rating: "Khắc chế tốt", reason: "Cắt góc nhanh và ép Krixi mất phép Tốc Biến liên tục." },
  ],
  yue: [
    { id: "paine", rating: "Khắc chế cứng", reason: "Áp sát tầm siêu xa từ ngoài màn hình, khiến Yue không kịp giữ khoảng cách cấu rỉa." },
    { id: "aoi", rating: "Ưu thế lớn", reason: "Đu dây vượt góc cắt chiêu của Yue và dứt điểm cực nhanh." },
    { id: "nakroth", rating: "Ưu thế lớn", reason: "Lướt liên tục làm Yue rất khó canh điểm cắt trung tâm." },
    { id: "zata", rating: "Khắc chế tốt", reason: "Băng thẳng vào tuyến sau miễn nhiễm sát thương cấu rỉa của Yue." },
  ],
  lauriel: [
    { id: "aleister", rating: "Khắc chế cứng", reason: "Khóa cứng ngay trong vùng Phán Xét để Lauriel không thể lướt né chiêu." },
    { id: "arum", rating: "Khắc chế cứng", reason: "Chiêu cuối Thú Khốn dập tắt hoàn toàn khả năng cân 3 của Lauriel." },
    { id: "raz", rating: "Ưu thế lớn", reason: "Đẩy lùi và sốc sát thương một nhịp ép Lauriel bốc hơi trước khi kịp hồi máu." },
    { id: "hayate", rating: "Khắc chế tốt", reason: "Giữ tầm và xả sát thương chuẩn ngược lại, buộc Lauriel phải di chuyển liên tục." },
  ],
  "ngo-khong": [
    { id: "krizzix", rating: "Khắc chế cứng", reason: "Tầm nhìn từ chiêu 1 lộ hoàn toàn vị trí tàng hình của Ngộ Không." },
    { id: "ilumia", rating: "Khắc chế tốt", reason: "Chiêu cuối Thần Trận soi sáng toàn bản đồ và làm choáng phá nhịp gank." },
    { id: "baldum", rating: "Ưu thế lớn", reason: "Lượng giáp vật lý dày khiến Ngộ Không đập chí mạng vẫn không đủ hạ gục." },
    { id: "max", rating: "Khắc chế tốt", reason: "Đánh dấu soi vị trí ẩn thân liên tục giúp xạ thủ đội nhà luôn an toàn." },
  ],
  zip: [
    { id: "lauriel", rating: "Ưu thế lớn", reason: "Phát huy tối đa sát thương chuẩn diện rộng khi Zip gom nhiều người đứng sát nhau." },
    { id: "veres", rating: "Ưu thế lớn", reason: "Tích Huyết Xích cực nhanh trên dàn địch tiến lên cùng Zip." },
    { id: "maloch", rating: "Khắc chế tốt", reason: "Chiêu cuối Luyện Ngục phản công cực rát ngay tại điểm Zip nhả đồng đội." },
    { id: "arum", rating: "Khắc chế tốt", reason: "Khóa chặt chủ lực vừa được Zip nhả ra." },
  ],
  biron: [
    { id: "florentino", rating: "Ưu thế lớn", reason: "Sát thương chuẩn và khả năng né đòn từ chuỗi nhặt hoa khắc chế tốt đấu sĩ tay ngắn." },
    { id: "charlotte", rating: "Ưu thế lớn", reason: "Giảm tốc đánh và độ dẻo dai giúp câu kéo vượt qua nhịp cường hóa của Biron." },
    { id: "lauriel", rating: "Khắc chế tốt", reason: "Lướt né chiêu 1 và trả sát thương chuẩn liên tục khiến Biron khó chạm vào người." },
    { id: "hayate", rating: "Khắc chế tốt", reason: "Thả diều tầm xa và xuyên thủng lớp lá chắn của Biron." },
  ],
  baldum: [
    { id: "lauriel", rating: "Khắc chế cứng", reason: "Sát thương chuẩn liên hoàn xé tan giáp vật lý dày của Baldum." },
    { id: "hayate", rating: "Khắc chế cứng", reason: "Gây sát thương chuẩn diện rộng khiến Baldum dù trâu bò vẫn tụt máu cực nhanh." },
    { id: "chaugnar", rating: "Ưu thế lớn", reason: "Giải hiệu ứng làm chậm và hất tung giúp cả đội thoát khỏi pha mở giao tranh." },
    { id: "florentino", rating: "Khắc chế tốt", reason: "Trao đổi chiêu bằng sát thương % máu cực hiệu quả vào tuyến trước." },
  ],
  stuart: [
    { id: "paine", rating: "Khắc chế cứng", reason: "Sát thương phép bùng nổ xuyên qua trạng thái miễn sát thương vật lý của Stuart." },
    { id: "keera", rating: "Khắc chế cứng", reason: "Sát thủ phép dồn combo cực nhanh, vô hiệu hóa hoàn toàn lợi thế chiêu 2." },
    { id: "tulen", rating: "Ưu thế lớn", reason: "Bùng nổ sát thương phép tầm trung ép Stuart phải lùi sâu." },
    { id: "raz", rating: "Khắc chế tốt", reason: "Combo sát thương phép sốc thẳng mặt trước khi Stuart kịp phản đòn." },
  ],
};

function hasTag(c: Champion, tag: string) {
  return (c.tags ?? []).includes(tag as never);
}

export function getCounterPicks(target: Champion): CounterPickResult[] {
  const curated = CURATED_COUNTERS[target.id];
  if (curated) {
    const mapped = curated
      .map((entry) => {
        const champ = getChampion(entry.id);
        if (!champ) return null;
        return { champion: champ, rating: entry.rating, reason: entry.reason };
      })
      .filter((x): x is CounterPickResult => Boolean(x));
    if (mapped.length >= 4) return mapped.slice(0, 5);
  }

  // Smart rule-based fallback for all 130 champions
  const candidates = champions.filter((c) => c.id !== target.id);
  const scored = candidates.map((c) => {
    let score = TIER_META[c.tier].score * 2;
    let reason = `Sở hữu chất tướng ${c.tier === "S" ? "mạnh hàng đầu meta" : "ổn định"}, dễ giành lợi thế trước ${target.name}.`;

    const isTargetAssassin = hasTag(target, "Sát thủ");
    const isTargetTank = hasTag(target, "Đỡ đòn");
    const isTargetMage = hasTag(target, "Pháp sư");
    const isTargetAdc = hasTag(target, "Xạ thủ");
    const isTargetFighter = hasTag(target, "Đấu sĩ");

    if (isTargetAssassin && (c.id === "aleister" || c.id === "arum" || c.id === "baldum" || c.id === "zip")) {
      score += 12;
      reason = `Khống chế cứng/bảo kê cực mạnh khiến ${target.name} khó lao vào bắt lẻ tuyến sau.`;
    } else if (isTargetTank && (c.id === "hayate" || c.id === "lauriel" || c.id === "maloch" || c.id === "florentino")) {
      score += 11;
      reason = `Gây sát thương chuẩn/% máu dồi dào, xuyên thủng lớp giáp dày của ${target.name}.`;
    } else if (isTargetMage && (c.id === "paine" || c.id === "aoi" || c.id === "keera" || c.id === "nakroth")) {
      score += 10;
      reason = `Độ cơ động cao và sốc sát thương nhanh giúp áp sát kết liễu ${target.name} trước khi kịp tung chiêu.`;
    } else if (isTargetAdc && (c.id === "aoi" || c.id === "paine" || c.id === "kaine" || c.id === "kriknak" || c.id === "stuart")) {
      score += 10;
      reason = `Tạo áp lực bắt lẻ cực mạnh, hạn chế khoảng trống farm và bắn của ${target.name}.`;
    } else if (isTargetFighter && c.role === "Top") {
      if (["florentino", "biron", "charlotte", "yena", "omen"].includes(c.id)) {
        score += 9;
        reason = `Đè đường 1v1 vượt trội và kiểm soát nhịp độ cánh Tà Thần tốt hơn ${target.name}.`;
      }
    }

    if (c.role === target.role) score += 3;
    return { champion: c, score, reason };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5).map((item, idx) => ({
    champion: item.champion,
    rating: idx === 0 ? "Khắc chế cứng" : idx < 3 ? "Ưu thế lớn" : "Khắc chế tốt",
    reason: item.reason,
  }));
}

export interface SynergyResult {
  score: number; // 0..100
  label: string;
  reasons: string[];
  comboTip: string;
}

const CURATED_SYNERGIES: { pair: [string, string]; score: number; label: string; reasons: string[]; comboTip: string }[] = [
  {
    pair: ["dolia", "heino"],
    score: 98,
    label: "Bộ đôi hủy diệt meta",
    reasons: [
      "Tương tác đặc biệt hồi lại chiêu cuối kết hợp sát thương/hồi phục cực đại.",
      "Vừa mạnh ở giao tranh tổng vừa có khả năng phục hồi và bảo vệ trụ nhà.",
    ],
    comboTip: "Heino mở giao tranh bằng chiêu cuối rồi Dolia lập tức nối Thiên Thanh để xả thêm một vòng chiêu.",
  },
  {
    pair: ["dolia", "zata"],
    score: 95,
    label: "Cặp bài trùng băng trụ",
    reasons: [
      "Dolia reset chiêu cuối giúp Zata bay hai lượt liên tiếp xé nát tuyến sau.",
      "Dọn lính nhanh và tạo áp lực đảo cánh từ cấp độ 4.",
    ],
    comboTip: "Zata bay đợt 1 ép phép bổ trợ, đáp xuống vùng nước Dolia nhận reset rồi bay kết liễu đợt 2.",
  },
  {
    pair: ["aya", "hayate"],
    score: 94,
    label: "Song sát bảo kê bất tử",
    reasons: [
      "Lá chắn lớn từ Aya giúp Hayate tự tin lướt chiêu cuối giữa đội hình địch.",
      "Hiệu ứng biến thú bông cắt đứt sát thủ địch lao vào.",
    ],
    comboTip: "Aya nhập vào Hayate trước giao tranh, kích hoạt lá chắn và chiêu cuối ngay khi Hayate lướt vào tâm combat.",
  },
  {
    pair: ["aya", "taara"],
    score: 93,
    label: "Cỗ máy càn quét tuyến trước",
    reasons: [
      "Lượng máu/hồi phục khủng khiếp kết hợp lá chắn ảo khiến địch cực khó hạ gục.",
      "Quấy rối toàn bộ tuyến sau để chủ lực thoải mái xả sát thương.",
    ],
    comboTip: "Taara băng sâu giữ sự chú ý của 3–4 tướng địch trong khi Aya liên tục bảo kê và cấu rỉa.",
  },
  {
    pair: ["grakk", "krixi"],
    score: 90,
    label: "Combo bắt lẻ chết chắc",
    reasons: [
      "Grakk kéo trúng mục tiêu → Krixi nối hất tung và chiêu cuối dứt điểm ngay.",
      "Tạo áp lực tâm lý mạnh ở khu vực bụi sông và đường giữa.",
    ],
    comboTip: "Giữ chiêu 2 của Krixi ngay sau khi Grakk tung Xích Ma Quái để khóa chết không cho địch Tốc Biến.",
  },
  {
    pair: ["baldum", "yue"],
    score: 91,
    label: "Khóa góc – Xả kiếm",
    reasons: [
      "Baldum giam mục tiêu bằng Địa Lao giúp Yue cắt trúng tâm 100%.",
      "Cân bằng hoàn hảo giữa chống chịu tuyến trước và sát thương phép tầm xa.",
    ],
    comboTip: "Yue canh điểm kết thúc Địa Lao để tung combo chiêu 1/2 ngay khoảnh khắc địch vừa trồi lên.",
  },
  {
    pair: ["arum", "aleister"],
    score: 92,
    label: "Cặp khóa cứng tuyệt đối",
    reasons: [
      "Không sát thủ nào dám lao vào trước 2 chiêu cuối không thể giải.",
      "Biến mọi pha bắt lẻ 1 mục tiêu thành lợi thế 5v4 nhanh chóng.",
    ],
    comboTip: "Phân công luân phiên dùng chiêu cuối để tránh xả chồng khống chế vào cùng một mục tiêu.",
  },
];

export function evaluateSynergy(a: Champion, b: Champion): SynergyResult {
  if (a.id === b.id) {
    return {
      score: 0,
      label: "Hãy chọn 2 tướng khác nhau",
      reasons: ["Mỗi đội hình chuẩn không thể chọn trùng tướng."],
      comboTip: "Thử chọn thêm một tướng hỗ trợ hoặc chủ lực khác vai trò để xem độ ăn ý.",
    };
  }

  for (const entry of CURATED_SYNERGIES) {
    const [p1, p2] = entry.pair;
    if ((a.id === p1 && b.id === p2) || (a.id === p2 && b.id === p1)) {
      return {
        score: entry.score,
        label: entry.label,
        reasons: entry.reasons,
        comboTip: entry.comboTip,
      };
    }
  }

  let score = 58 + (TIER_META[a.tier].score + TIER_META[b.tier].score) * 2;
  const reasons: string[] = [];

  if (a.role !== b.role) {
    score += 10;
    reasons.push(`Khác vai trò (${a.role} + ${b.role}), không giẫm chân tài nguyên.`);
  } else {
    score -= 12;
    reasons.push(`Trùng vai trò ${a.role}, dễ cạnh tranh lính/bùa lợi.`);
  }

  const aAp = hasTag(a, "Pháp sư");
  const bAp = hasTag(b, "Pháp sư");
  const aAd = hasTag(a, "Xạ thủ") || hasTag(a, "Sát thủ") || hasTag(a, "Đấu sĩ");
  const bAd = hasTag(b, "Xạ thủ") || hasTag(b, "Sát thủ") || hasTag(b, "Đấu sĩ");
  if ((aAp && bAd) || (bAp && aAd)) {
    score += 9;
    reasons.push("Cân bằng sát thương Phép và Vật lý, buộc địch phải lên cả giáp lẫn kháng phép.");
  }

  const aTank = hasTag(a, "Đỡ đòn") || hasTag(a, "Trợ thủ");
  const bTank = hasTag(b, "Đỡ đòn") || hasTag(b, "Trợ thủ");
  const aCarry = hasTag(a, "Xạ thủ") || hasTag(a, "Pháp sư");
  const bCarry = hasTag(b, "Xạ thủ") || hasTag(b, "Pháp sư");

  if ((aTank && bCarry) || (bTank && aCarry)) {
    score += 11;
    reasons.push("Đủ cặp Bảo kê/Mở giao tranh + Chủ lực tuyến sau xả sát thương an toàn.");
  }

  if (hasTag(a, "Sát thủ") && hasTag(b, "Sát thủ")) {
    score += 3;
    reasons.push("Khả năng bắt lẻ và snowball đầu trận cao, nhưng cần cẩn thận khi giao tranh tổng kéo dài.");
  }

  const finalScore = Math.max(35, Math.min(96, score));
  const label =
    finalScore >= 86
      ? "Ăn ý tuyệt vời"
      : finalScore >= 74
        ? "Phối hợp tốt"
        : finalScore >= 60
          ? "Tương đối ổn định"
          : "Khó phối hợp";

  const comboTip =
    aTank && bCarry
      ? `${a.name} chủ động soi bụi và giữ khống chế mở góc để ${b.name} an toàn xả sát thương.`
      : bTank && aCarry
        ? `${b.name} chủ động che chắn và gom góc để ${a.name} tối ưu lượng sát thương.`
        : `Phối hợp nhịp đảo cánh giữa ${a.name} và ${b.name} quanh khu vực sông để tạo lợi thế hơn người.`;

  return { score: finalScore, label, reasons, comboTip };
}
