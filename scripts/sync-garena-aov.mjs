import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");
const aovDir = path.join(root, "public", "aov");
const thumbDir = path.join(aovDir, "heroes", "thumb");
const splashDir = path.join(aovDir, "heroes", "splash");
const itemImgDir = path.join(aovDir, "items");
const runeImgDir = path.join(aovDir, "runes");
const runeBgDir = path.join(aovDir, "runes", "bg");

for (const d of [thumbDir, splashDir, itemImgDir, runeImgDir, runeBgDir]) {
  fs.mkdirSync(d, { recursive: true });
}

const REMOTE_BASE =
  "https://raw.githubusercontent.com/MLuc24/lien-quan-data/main/data/";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

// Vietnamese descriptions for all 31 official runes (keyed by normalized name)
const RUNE_DESC_MAP = {
  // Vực hỗn mang
  "ma hoa":
    "Cấp I: Đánh thường và tung chiêu trúng tướng địch gây thêm sát thương thích ứng theo nhịp.",
  "du anh":
    "Cấp I: Dùng chiêu lướt tích cộng dồn trong 2 giây (tối đa 3), đòn đánh kế tiếp tiêu hao gây thêm sát thương.",
  "hap huyet":
    "Cấp I: Hạ gục hoặc phụ hạ tướng địch giúp hồi lại lượng máu và năng lượng đã mất.",
  "hoi phuc":
    "Cấp I: Hạ gục hoặc phụ hạ tướng địch giúp hồi lại lượng máu và năng lượng đã mất.",
  "co thu":
    "Cấp II: Nhận thêm chỉ số kháng hiệu ứng, giảm thời gian chịu khống chế từ đối phương.",
  "cuong cong":
    "Cấp II: Gia tăng công vật lý và công phép theo cấp tướng, khuếch đại ngưỡng sát thương giữa trận.",
  "dau khi":
    "Cấp III: Tích cộng dồn khi đánh thường hoặc tung chiêu trúng địch; khi đầy tăng tốc đánh, sát thương và hút máu.",
  "ma chu":
    "Cấp III: Tung chiêu/đánh trúng tích 3 dấu ấn, phát nổ gây sát thương thích ứng theo % máu đã mất.",
  "ma tinh":
    "Cấp III: Sau khi tung chiêu cuối lập tức giảm mạnh hồi chiêu cơ bản; hạ/phụ hạ kéo dài hiệu lực.",
  // Tháp quang minh
  "tuong phan":
    "Cấp I: Tăng sát thương gây ra lên tướng địch nhưng đồng thời nhận thêm một phần nhỏ sát thương.",
  "sung man":
    "Cấp I: Tung chiêu hoặc đánh thường trúng tướng địch giúp hồi lại một phần năng lượng tối đa.",
  "thanh chau":
    "Cấp I: Tự động gia tăng giảm thời gian hồi chiêu tối đa khi trận đấu tiến về giữa và cuối game.",
  "bi quyet":
    "Cấp II: Cộng thêm tỷ lệ chí mạng và gia tăng công phép nhận được từ trang bị.",
  "xuyen tam":
    "Cấp II: Cung cấp xuyên giáp và xuyên giáp phép tăng dần theo cấp độ tướng.",
  "than quang":
    "Cấp III: Chiêu thức hoặc đòn đánh đầu tiên trúng tướng địch gọi xuống tia sấm gây thêm sát thương phép.",
  "thanh thuan":
    "Cấp III: Khi chịu sát thương lớn trong thời gian ngắn, nhận lớp lá chắn dày và hút máu phép để sinh tồn.",
  "tinh linh":
    "Cấp III: Đòn đánh thường thứ 3 liên tiếp trúng tướng địch triệu hồi tiểu thiên thần hỗ trợ tấn công.",
  // Rừng nguyên sinh
  "canh gac":
    "Cấp I: Tăng cường khả năng kiểm soát tầm nhìn ở sông và hồi phục nhẹ khi đứng trong vùng trụ.",
  "am kich":
    "Cấp I: Gia tăng sát thương cho đòn đánh hoặc chiêu đầu tiên khi tấn công từ trong bụi cỏ.",
  "nhay ben":
    "Cấp I: Tăng tốc độ di chuyển khi đi gần bờ tường hoặc di chuyển qua khu vực rừng và sông.",
  "sinh ton":
    "Cấp II: Tăng máu tối đa và cộng thêm máu khi hạ gục lính/quái rừng, tối ưu chống chịu kéo dài.",
  "bom mau":
    "Cấp II: Cường hóa hiệu ứng hồi máu và lá chắn tạo ra cho bản thân cùng đồng đội lân cận.",
  "moc giap":
    "Cấp III: Tích tầng khi đứng gần đồng đội hoặc giao tranh, gia tăng giáp và giáp phép kèm hồi máu.",
  "du hiep":
    "Cấp III: Tối ưu lối đánh đảo cánh (roam), cộng thêm tốc chạy và tài nguyên khi hỗ trợ đồng đội.",
  "troi buoc":
    "Cấp III: Cường hóa hiệu ứng khống chế cứng trúng địch, gây thêm sát thương phép và làm suy yếu mục tiêu.",
  // Thành khởi nguyên
  "mat ngu":
    "Cấp I: Giảm thời gian hồi chiêu của các phép bổ trợ (giúp Tốc Biến, Thanh Tẩy, Bộc Phá sẵn sàng sớm hơn).",
  "qua cau bang suong":
    "Cấp I: Nhận một lần kích hoạt hóa vàng bất tử miễn sát thương sau phút thứ 4, kèm lá chắn khi kết thúc.",
  "sieu hoi mau":
    "Cấp I: Nâng cấp phép Hồi Máu mặc định thành Siêu Hồi Máu, hồi tức thì lượng lớn máu và năng lượng.",
  "tho san":
    "Cấp II: Hạ hoặc phụ hạ mỗi tướng địch khác nhau cộng vĩnh viễn công vật lý và công phép (tối đa 6 tầng).",
  "uy ap":
    "Cấp II: Hỗ trợ kết liễu lính nhanh hơn và thưởng thêm vàng khi tích đủ lượt dọn lính.",
  "luyen kim":
    "Cấp III: Tích cộng dồn theo thời gian; tấn công tướng địch hoặc trụ quy đổi thành vàng giúp lên đồ thần tốc.",
  "chuyen sinh":
    "Cấp III: Khi bị hạ gục cho phép hồi sinh ngay tại tế đàn (hồi chiêu tăng dần sau mỗi lần kích hoạt).",
};

const BRANCH_COLOR_MAP = {
  "vuc-hon-mang": "#E5484D",
  "thap-quang-minh": "#F5C542",
  "rung-nguyen-sinh": "#22C55E",
  "thanh-khoi-nguyen": "#3DD6F5",
};

const BRANCH_TITLE_MAP = {
  "vuc-hon-mang": "Vực Hỗn Mang",
  "thap-quang-minh": "Tháp Quang Minh",
  "rung-nguyen-sinh": "Rừng Nguyên Sinh",
  "thanh-khoi-nguyen": "Thành Khởi Nguyên",
};

const ITEM_GROUP_MAP = {
  "Công vật lý": "attack",
  "Phép thuật": "magic",
  "Phòng thủ": "defense",
  "Giày": "boots",
  "Đi rừng": "jungle",
  "Bảo thạch": "support",
};

const LANE_TO_ROLE = {
  "Đường Tà Thần": "Top",
  "Đi rừng": "Jungle",
  "Đường giữa": "Mid",
  "Đường Rồng": "ADC",
  "Hỗ trợ": "Support",
};

const CLASS_TO_ROLE = {
  "Đấu sĩ": "Top",
  "Sát thủ": "Jungle",
  "Pháp sư": "Mid",
  "Xạ thủ": "ADC",
  "Trợ thủ": "Support",
  "Đỡ đòn": "Support",
};

function normalizeKey(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeSlugCompact(str) {
  return normalizeKey(str).replace(/\s+/g, "");
}

function slugify(str) {
  return normalizeKey(str).replace(/\s+/g, "-");
}

function titleCaseRune(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function getExtFromUrl(url, fallback = ".jpg") {
  try {
    const pathname = new URL(url).pathname;
    const ext = path.extname(pathname).toLowerCase();
    if ([".png", ".jpg", ".jpeg", ".webp", ".gif"].includes(ext)) return ext;
  } catch {
    // ignore
  }
  return fallback;
}

function stripHtmlTags(str) {
  return String(str || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function shortenNote(text, maxLen = 230) {
  const clean = stripHtmlTags(text);
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastPeriod = sliced.lastIndexOf(".");
  if (lastPeriod > 90) return sliced.slice(0, lastPeriod + 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced) + "...";
}

function capitalizeFirst(str) {
  const s = String(str || "").trim();
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

async function fetchJson(filename) {
  const res = await fetch(REMOTE_BASE + filename, {
    headers: { "User-Agent": UA },
  });
  if (!res.ok) throw new Error(`Failed fetching ${filename}: ${res.status}`);
  return res.json();
}

async function downloadFile(url, destPath, retries = 3) {
  if (fs.existsSync(destPath)) {
    const stat = fs.statSync(destPath);
    if (stat.size > 100) return { status: "cached", size: stat.size };
  }
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": UA,
          Referer: "https://lienquan.garena.vn/",
          Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 100) throw new Error(`Tiny buffer: ${buf.length}B`);
      fs.writeFileSync(destPath, buf);
      return { status: "downloaded", size: buf.length };
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
  }
  return { status: "failed", error: lastErr?.message || "Unknown error" };
}

async function runPool(tasks, concurrency = 16) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const current = idx++;
      results[current] = await tasks[current]();
    }
  }
  const workers = Array.from(
    { length: Math.min(concurrency, tasks.length) },
    () => worker()
  );
  await Promise.all(workers);
  return results;
}

function makeSvgFallback(filePath, label, colorA = "#F5C542", colorB = "#1A1F2E") {
  const safe = String(label).replace(/[&<>"]/g, "");
  const initials = safe.slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colorB}"/><stop offset="100%" stop-color="#0F1420"/></linearGradient></defs><rect width="256" height="256" fill="url(#g)"/><text x="128" y="138" text-anchor="middle" font-family="sans-serif" font-size="88" font-weight="700" fill="${colorA}">${initials}</text></svg>`;
  fs.writeFileSync(filePath, svg, "utf8");
}

function buildFallbackTemplates(itemIds) {
  const pickValid = (arr) => arr.filter((id) => itemIds.has(id));
  const ensureSix = (primary, extras) => {
    const out = [];
    for (const id of [...primary, ...extras]) {
      if (itemIds.has(id) && !out.includes(id)) out.push(id);
      if (out.length === 6) break;
    }
    return out;
  };
  const fallbackPool = [
    "giay-kien-cuong",
    "giap-ho-menh",
    "thuong-longinus",
    "huan-chuong-troy",
    "khien-that-truyen",
    "giap-gaia",
  ];
  return {
    Top: (n, isMagic) =>
      isMagic
        ? {
            builds: [
              { id: "ap-bruiser", name: "Build phép chống chịu", items: ensureSix(["giay-kien-cuong", "mat-na-berith", "giap-gaia", "bang-nhan-skadi", "huan-chuong-troy", "giap-ho-menh"], fallbackPool), why: `Cân bằng sát thương phép theo phần trăm máu và độ cứng cáp để ${n} bám trụ giao tranh dài hơi.` },
              { id: "ap-anti", name: "Build khắc chế hồi máu", items: ensureSix(["giay-ho-ve", "mat-na-berith", "sach-truy-hon", "ao-choang-than-ra", "giap-gaia", "nham-thuan"], fallbackPool), why: `Giảm hồi máu đối thủ và gây sát thương thiêu đốt diện rộng khi đội cần người mở tuyến trước.` },
            ],
            runePage: { mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["nhay-ben", "sinh-ton"], secondary: ["cuong-cong", "du-anh", "bom-mau"], why: `Tối ưu khả năng càn lướt và hồi phục bền bỉ cho ${n} ở đường Tà Thần.` },
          }
        : {
            builds: [
              { id: "core", name: "Build đấu sĩ chuẩn", items: ensureSix(["giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "thuong-khung-kiem", "huan-chuong-troy", "giap-ho-menh"], fallbackPool), why: `Bộ đồ cân bằng sát thương, giảm hồi chiêu và chống chịu giúp ${n} áp đảo đường cánh lẫn giao tranh tổng.` },
              { id: "tanky", name: "Build chống chịu càn quét", items: ensureSix(["giay-ho-ve", "thuong-longinus", "ao-choang-bang-gia", "giap-gaia", "khien-that-truyen", "giap-ho-menh"], fallbackPool), why: `Gia tăng độ bền khi đội nhà thiếu tướng mở giao tranh, giữ chân kẻ địch hiệu quả.` },
            ],
            runePage: { mainBranch: "Vực Hỗn Mang", keystone: "dau-khi", main: ["du-anh", "cuong-cong"], secondary: ["sinh-ton", "bom-mau", "qua-cau-bang-suong-rune"], why: `Đấu Khí cùng Bơm Máu phát huy sức mạnh trao đổi chiêu dài hơi của ${n}.` },
          },
    Jungle: (n, isMagic) =>
      isMagic
        ? {
            builds: [
              { id: "ap-jgl", name: "Build sát thủ phép rừng", items: ensureSix(["guom-loki", "giay-kien-cuong", "guom-tan-the", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], fallbackPool), why: `Tối đa sát thương phép dồn nhanh giúp ${n} dọn rừng mượt và bắt lẻ tuyến sau.` },
              { id: "ap-sustain", name: "Build phép bền bỉ", items: ensureSix(["guom-loki", "giay-kien-cuong", "thap-tu-kiem", "quyen-truong-rhea", "vuong-mien-hecate", "truong-hon-mang"], fallbackPool), why: `Tăng hút máu phép và lá chắn bảo hộ khi đối đầu đội hình nhiều đấu sĩ trâu bò.` },
            ],
            runePage: { mainBranch: "Vực Hỗn Mang", keystone: "ma-tinh", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "sung-man"], why: `Ma Tính rút ngắn hồi chiêu cơ bản sau chiêu cuối giúp ${n} xoay combo liên tục.` },
          }
        : {
            builds: [
              { id: "jgl-burst", name: "Build đi rừng sát thương", items: ensureSix(["kiem-truy-hon", "giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "giap-ho-menh"], fallbackPool), why: `Tối ưu khả năng dồn sát thương và kiểm soát nhịp gank sớm cho ${n}.` },
              { id: "jgl-pen", name: "Build xuyên giáp late", items: ensureSix(["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "kiem-muramasa", "nanh-fenrir", "liem-doat-menh"], fallbackPool), why: `Xuyên thủng giáp dày của đội hình chống chịu về giữa và cuối trận.` },
            ],
            runePage: { mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"], why: `Ma Chú cộng thêm sát thương nổ trong nhịp combo áp sát chủ lực của ${n}.` },
          },
    Mid: (n) => ({
      builds: [
        { id: "mid-burst", name: "Build pháp sư bùng nổ", items: ensureSix(["giay-phu-thuy", "truong-bung-no", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong", "sach-thanh"], fallbackPool), why: `Khuếch đại công phép và xuyên giáp phép để ${n} cấu rỉa mạnh và dồn sát thương nhanh.` },
        { id: "mid-anti", name: "Build khắc chế hồi máu", items: ensureSix(["giay-thuat-si", "mat-na-berith", "sach-truy-hon", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], fallbackPool), why: `Bổ sung giảm hồi máu và đốt % máu khi đối thủ sở hữu nhiều tướng hồi phục.` },
      ],
      runePage: { mainBranch: "Tháp Quang Minh", keystone: "than-quang", main: ["sung-man", "xuyen-tam"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"], why: `Thần Quang tối ưu sát thương cấu rỉa tầm xa, Sung Mãn giữ ổn định năng lượng cho ${n}.` },
    }),
    ADC: (n) => ({
      builds: [
        { id: "adc-crit", name: "Build xạ thủ chí mạng", items: ensureSix(["giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "diet-than-cung", "cung-ta-ma", "giap-ho-menh"], fallbackPool), why: `Tối đa tốc đánh, chí mạng và xuyên giáp phần trăm giúp ${n} gánh sát thương cuối trận.` },
        { id: "adc-safe", name: "Build thả diều an toàn", items: ensureSix(["giay-kien-cuong", "vuot-hung-tan", "thanh-kiem", "diet-than-cung", "kiem-fafnir", "liem-doat-menh"], fallbackPool), why: `Tăng độ an toàn khi đội địch có nhiều sát thủ áp sát và khống chế cứng.` },
      ],
      runePage: { mainBranch: "Thành Khởi Nguyên", keystone: "luyen-kim", main: ["qua-cau-bang-suong-rune", "tho-san"], secondary: ["tuong-phan", "bi-quyet", "du-anh"], why: `Luyện Kim tăng tốc kiếm vàng giúp ${n} hoàn thiện các trang bị lõi sớm hơn.` },
    }),
    Support: (n, isMagic) =>
      isMagic
        ? {
            builds: [
              { id: "sup-ap", name: "Build bảo kê toàn diện", items: ensureSix(["dai-dia-than-khien", "giay-thuat-si", "mat-na-berith", "sach-truy-hon", "huan-chuong-troy", "giap-ho-menh"], fallbackPool), why: `Kết hợp lá chắn bảo vệ đồng đội, hồi chiêu nhanh và giảm hồi phục giúp ${n} kiểm soát giao tranh tốt.` },
              { id: "sup-cleanse", name: "Build giải khống chế", items: ensureSix(["dai-dia-mo-troi", "giay-kien-cuong", "day-chuyen-luc-bao", "truong-bang", "huan-chuong-troy", "giap-ho-menh"], fallbackPool), why: `Thanh tẩy khống chế cứng cho chủ lực và làm chậm diện rộng giữ khoảng cách an toàn.` },
            ],
            runePage: { mainBranch: "Rừng Nguyên Sinh", keystone: "du-hiep", main: ["canh-gac", "bom-mau"], secondary: ["sung-man", "thanh-chau", "mat-ngu"], why: `Du Hiệp và Bơm Máu tối ưu khả năng đảo đường cùng hiệu ứng bảo kê của ${n}.` },
          }
        : {
            builds: [
              { id: "sup-tank", name: "Build đỡ đòn mở giao tranh", items: ensureSix(["dai-dia-than-khien", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "huan-chuong-troy", "giap-ho-menh"], fallbackPool), why: `Tối đa độ cứng cáp tuyến trước và lá chắn đội giúp ${n} tự tin soi bụi, mở combat.` },
              { id: "sup-eye", name: "Build soi tàng hình", items: ensureSix(["dai-dia-ma-nhan", "giay-ho-ve", "ao-choang-than-ra", "giap-thong-kho", "nham-thuan", "giap-ho-menh"], fallbackPool), why: `Phát hiện sớm sát thủ tàng hình và phản sát thương vật lý trước xạ thủ bắn nhanh.` },
            ],
            runePage: { mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["canh-gac", "sinh-ton"], secondary: ["co-thu", "mat-ngu", "bom-mau"], why: `Mộc Giáp giúp ${n} gia tăng giáp/kháng phép khi bảo vệ đồng minh tuyến sau.` },
          },
  };
  void pickValid;
}

function defaultTipsByRole(name, role) {
  switch (role) {
    case "Top":
      return [
        `Giữ tầm nhìn bụi sông quanh phút 1:30 để ${name} tránh bị rừng địch gank sớm.`,
        "Đẩy nhanh đợt lính trước khi đảo xuống đường giữa hỗ trợ tranh chấp mục tiêu.",
        "Ưu tiên giữ lợi thế máu và trao đổi chiêu ngắn theo nhịp hồi chiêu.",
        "Chọn góc bọc sườn hợp lý trong giao tranh tổng thay vì lao thẳng vào vùng khống chế.",
      ];
    case "Jungle":
      return [
        `Ưu tiên lên cấp 4 nhanh nhất để ${name} mở nhịp gank đầu tiên quanh đường Rồng.`,
        "Theo dõi thời gian hồi bùa lợi và vị trí rừng đối phương qua bản đồ nhỏ.",
        "Canh sát thương Trừng Trị chuẩn xác trong mọi pha tranh chấp Rồng và Caesar.",
        "Đợi địch tung bớt khống chế cứng rồi mới lao vào dứt điểm chủ lực tuyến sau.",
      ];
    case "Mid":
      return [
        `Dọn nhanh lính đường giữa để ${name} đảo cánh hỗ trợ kiểm soát bụi sông hai bên.`,
        "Giữ vị trí ở tuyến sau giao tranh, ưu tiên cấu rỉa máu trước khi đồng đội mở combat.",
        "Không đi thẳng qua bụi tối khi chưa thấy vị trí sát thủ hoặc trợ thủ địch.",
        "Lên Sách Truy Hồn sớm nếu đội hình địch sở hữu nhiều tướng hồi phục.",
      ];
    case "ADC":
      return [
        `Tập trung farm an toàn đầu trận để ${name} nhanh chóng đạt mốc trang bị lõi.`,
        "Luôn đứng gần trợ thủ và tường có lối thoát khi giao tranh nổ ra.",
        "Bắn mục tiêu gần nhất trong tầm an toàn thay vì lao lên đuổi sát chủ lực địch.",
        "Chủ động đánh trụ và ăn mục tiêu lớn ngay khi đội vừa thắng giao tranh.",
      ];
    default:
      return [
        `Chủ động soi bụi bằng ${name} trước khi xạ thủ hay pháp sư tiến vào khu vực mục tiêu.`,
        "Đi theo rừng và đường giữa tạo áp lực kiểm soát sông ở giai đoạn đầu trận.",
        "Linh hoạt đổi trang bị Phụ trợ sang Ma Nhãn khi gặp tàng hình hoặc Mở Trói khi nhiều khống chế.",
        "Nhường toàn bộ lính và mạng hạ gục cho chủ lực để tối ưu sức mạnh toàn đội.",
      ];
  }
}

async function main() {
  console.log("1. Đang tải JSON chính thức từ MLuc24/lien-quan-data (đồng bộ từ lienquan.garena.vn)...");
  const [rawHeroes, rawItems, rawBadges] = await Promise.all([
    fetchJson("heroes.json"),
    fetchJson("items.json"),
    fetchJson("badges.json"),
  ]);
  console.log(`   -> ${rawHeroes.length} tướng, ${rawItems.length} trang bị, ${rawBadges.length} thế lực phù hiệu.`);

  // Load existing local champions metadata to preserve curated tiers/builds/tips
  const existingChampsPath = path.join(dataDir, "champions.json");
  const existingChamps = fs.existsSync(existingChampsPath)
    ? JSON.parse(fs.readFileSync(existingChampsPath, "utf8"))
    : [];
  const existingByCompact = new Map();
  const existingByName = new Map();
  for (const c of existingChamps) {
    existingByCompact.set(normalizeSlugCompact(c.id), c);
    existingByName.set(normalizeKey(c.name), c);
  }

  // Queue all image downloads
  const downloadTasks = [];
  const downloadStats = { cached: 0, downloaded: 0, failed: 0, failedList: [] };

  function scheduleDownload(url, destPath, fallbackLabel, fallbackColors) {
    downloadTasks.push(async () => {
      if (!url) {
        makeSvgFallback(destPath.replace(/\.\w+$/, ".svg"), fallbackLabel, fallbackColors?.[0], fallbackColors?.[1]);
        return;
      }
      const res = await downloadFile(url, destPath);
      if (res.status === "cached") downloadStats.cached += 1;
      else if (res.status === "downloaded") downloadStats.downloaded += 1;
      else {
        downloadStats.failed += 1;
        downloadStats.failedList.push(`${path.basename(destPath)} <- ${url} (${res.error})`);
      }
    });
  }

  // ==========================================================
  // 2. XỬ LÝ 112 TRANG BỊ A -> Z
  // ==========================================================
  const itemByNormName = new Map();
  const itemById = new Map();
  const items = rawItems
    .map((raw) => {
      const id = raw.slug || slugify(raw.name);
      const ext = getExtFromUrl(raw.icon, ".png");
      const filename = `${id}${ext}`;
      const localPath = `/aov/items/${filename}`;
      const type = ITEM_GROUP_MAP[raw.group] || "defense";
      const statsArr = Array.isArray(raw.stats) ? raw.stats : [];
      const passivesArr = Array.isArray(raw.passives) ? raw.passives : [];
      const descParts = [...statsArr, ...passivesArr]
        .map((s) => stripHtmlTags(s))
        .filter(Boolean);
      const desc =
        descParts.length > 0
          ? descParts.join(" · ")
          : `${raw.name} (${raw.group} · ${raw.tier}).`;

      scheduleDownload(raw.icon, path.join(itemImgDir, filename), raw.name);

      const itemObj = {
        id,
        name: raw.name.trim(),
        type,
        icon: localPath,
        desc,
        itemTier: raw.tier,
        gold: typeof raw.gold === "number" ? raw.gold : undefined,
        stats: statsArr,
      };
      itemByNormName.set(normalizeKey(raw.name), itemObj);
      itemById.set(id, itemObj);
      return itemObj;
    })
    .sort((a, b) => a.name.localeCompare(b.name, "vi"));

  // ==========================================================
  // 3. XỬ LÝ 31 PHÙ HIỆU & 4 THẾ LỰC (A -> Z)
  // ==========================================================
  const runeBranches = [];
  const runes = [];
  const runeById = new Map();
  const runeByCompact = new Map();

  for (const b of rawBadges) {
    const branchSlug = b.slug || slugify(b.name);
    const branchTitle = BRANCH_TITLE_MAP[branchSlug] || capitalizeFirst(b.name);
    const bgExt = getExtFromUrl(b.background, ".jpg");
    const bgFilename = `${branchSlug}${bgExt}`;
    const bgLocal = `/aov/runes/bg/${bgFilename}`;
    scheduleDownload(b.background, path.join(runeBgDir, bgFilename), branchTitle);

    runeBranches.push({
      id: b.id,
      slug: branchSlug,
      name: branchTitle,
      suitableFor: b.suitableFor || "",
      description: b.description || "",
      color: BRANCH_COLOR_MAP[branchSlug] || "#3DD6F5",
      background: bgLocal,
    });

    for (const grp of b.groups || []) {
      const level = Number(grp.index) || 1;
      for (const sk of grp.skills || []) {
        const normName = normalizeKey(sk.name);
        // Avoid colliding with item "qua-cau-bang-suong"
        let runeId = slugify(sk.name);
        if (runeId === "qua-cau-bang-suong") {
          runeId = "qua-cau-bang-suong-rune";
        }
        const ext = getExtFromUrl(sk.icon, ".png");
        const filename = `${runeId}${ext}`;
        const localIcon = `/aov/runes/${filename}`;
        scheduleDownload(sk.icon, path.join(runeImgDir, filename), sk.name);

        const desc =
          RUNE_DESC_MAP[normName] ||
          stripHtmlTags(sk.description) ||
          `Phù hiệu cấp ${level} thuộc thế lực ${branchTitle}.`;

        const runeObj = {
          id: runeId,
          name: titleCaseRune(sk.name),
          branch: branchTitle,
          tier: level === 3 ? "keystone" : "minor",
          level,
          icon: localIcon,
          desc,
        };
        runes.push(runeObj);
        runeById.set(runeId, runeObj);
        runeByCompact.set(normalizeSlugCompact(runeId), runeObj);
      }
    }
  }

  // Sort runes A -> Z inside runes.json? Keep clean alphabetical order so A-Z works cleanly
  runes.sort((a, b) => a.name.localeCompare(b.name, "vi"));

  function mapRuneId(oldId) {
    if (oldId === "hoi-phuc") return "hap-huyet";
    if (runeById.has(oldId)) return oldId;
    const compact = normalizeSlugCompact(oldId);
    if (runeByCompact.has(compact)) return runeByCompact.get(compact).id;
    return oldId;
  }

  function mapItemId(oldIdOrName) {
    if (itemById.has(oldIdOrName)) return oldIdOrName;
    const byName = itemByNormName.get(normalizeKey(oldIdOrName));
    if (byName) return byName.id;
    // Try common alias
    const norm = normalizeKey(oldIdOrName);
    if (norm === "dai dia hoa than" || norm === "dai dia than khien") return "dai-dia-than-khien";
    if (norm === "thuy trieu than khien" || norm === "dai dia than khien") return "dai-dia-than-khien";
    if (norm === "thuy trieu mo troi") return "dai-dia-mo-troi";
    if (norm === "thuy trieu ma nhan") return "dai-dia-ma-nhan";
    return null;
  }

  const fallbackTemplates = buildFallbackTemplates(itemById);

  // ==========================================================
  // 4. XỬ LÝ 130 TƯỚNG MẶC ĐỊNH A -> Z
  // ==========================================================
  const champions = rawHeroes
    .map((h) => {
      const id = h.slug || slugify(h.name);
      const existing =
        existingByCompact.get(normalizeSlugCompact(id)) ||
        existingByName.get(normalizeKey(h.name));

      const defaultSkin = h.skins?.[0];
      const thumbUrl = defaultSkin?.thumb || h.portrait;
      const splashUrl = defaultSkin?.splash || h.portrait;
      const thumbExt = getExtFromUrl(thumbUrl, ".jpg");
      const splashExt = getExtFromUrl(splashUrl, ".jpg");
      const thumbFile = `${id}${thumbExt}`;
      const splashFile = `${id}${splashExt}`;

      scheduleDownload(thumbUrl, path.join(thumbDir, thumbFile), h.name);
      scheduleDownload(splashUrl, path.join(splashDir, splashFile), h.name);

      const classes = Array.isArray(h.classes) ? h.classes : [];
      const role =
        existing?.role ||
        (h.lane && LANE_TO_ROLE[h.lane]) ||
        CLASS_TO_ROLE[classes[0]] ||
        "Top";
      const tier = existing?.tier || (h.lane ? "A" : "B");
      const meta = existing?.meta ?? tier === "S";
      const tags =
        existing?.tags?.length > 0
          ? existing.tags
          : classes.length > 0
            ? classes
            : ["Đấu sĩ"];

      const isMagic =
        h.damageType === "Phép" ||
        classes.includes("Pháp sư") ||
        (existing?.tags || []).includes("Pháp sư");
      const tpl = fallbackTemplates[role](h.name, isMagic);

      // Prepare builds: prefer Garena official recommended item set #1 if all 6 items resolve cleanly
      const buildList = [];
      const officialSets = Array.isArray(h.build?.itemSets)
        ? h.build.itemSets
        : [];
      if (officialSets.length > 0) {
        const firstSet = officialSets[0];
        if (Array.isArray(firstSet) && firstSet.length === 6) {
          const resolved = firstSet.map((nm) => mapItemId(nm));
          if (resolved.every(Boolean)) {
            const note = shortenNote(h.build?.notes?.[0], 240);
            buildList.push({
              id: `${id}-official`,
              name: "Build chuẩn Học Viện Garena",
              items: resolved,
              why:
                note ||
                `Bộ trang bị gợi ý chính thức cho ${h.name} từ Học Viện Liên Quân Garena, cân bằng giữa sức mạnh cốt lõi và khả năng giao tranh.`,
            });
          }
        }
      }

      // Append existing curated builds or fallback template builds (avoid exact duplicates)
      const existingBuilds = (existing?.builds || []).map((b) => ({
        ...b,
        items: b.items.map((x) => mapItemId(x)).filter(Boolean),
      })).filter((b) => b.items.length === 6);

      const candidateBuilds =
        existingBuilds.length > 0 ? existingBuilds : tpl.builds;

      const sigSet = new Set(buildList.map((b) => b.items.join("|")));
      for (const b of candidateBuilds) {
        const sig = b.items.join("|");
        if (!sigSet.has(sig)) {
          sigSet.add(sig);
          buildList.push({
            id: b.id.startsWith(`${id}-`) ? b.id : `${id}-${b.id}`,
            name: b.name,
            items: b.items,
            why: b.why,
          });
        }
        if (buildList.length >= 3) break;
      }

      // Guarantee >= 2 builds even if official matched curated
      if (buildList.length < 2) {
        for (const b of tpl.builds) {
          const sig = b.items.join("|");
          if (!sigSet.has(sig)) {
            sigSet.add(sig);
            buildList.push({
              id: `${id}-${b.id}`,
              name: b.name,
              items: b.items,
              why: b.why,
            });
          }
          if (buildList.length >= 2) break;
        }
      }

      // Rune page (preserve curated, map hoi-phuc -> hap-huyet)
      const rawRunePage = existing?.runePage || tpl.runePage;
      const runePage = {
        mainBranch: rawRunePage.mainBranch,
        keystone: mapRuneId(rawRunePage.keystone),
        main: rawRunePage.main.map(mapRuneId),
        secondary: rawRunePage.secondary.map(mapRuneId),
        why: rawRunePage.why,
      };

      const tips =
        existing?.tips?.length >= 4
          ? existing.tips
          : defaultTipsByRole(h.name, role);

      const title =
        existing?.title || capitalizeFirst(h.title) || "Chiến Binh Athanor";
      const playstyle =
        existing?.playstyle ||
        shortenNote(h.build?.notes?.[0], 170) ||
        `${tags.join(" · ")} thi đấu tại ${h.lane || role}, tối ưu phối hợp kỹ năng và kiểm soát giao tranh.`;

      return {
        id,
        name: h.name.trim(),
        title,
        role,
        tier,
        thumb: `/aov/heroes/thumb/${thumbFile}`,
        splash: `/aov/heroes/splash/${splashFile}`,
        meta,
        tags,
        playstyle,
        builds: buildList,
        runePage,
        tips,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "vi"));

  console.log(`2. Đang tải ${downloadTasks.length} hình ảnh gốc từ lienquan.garena.vn (concurrency=16)...`);
  await runPool(downloadTasks, 16);
  console.log(
    `   -> Đã tải mới: ${downloadStats.downloaded}, cache sẵn: ${downloadStats.cached}, lỗi: ${downloadStats.failed}`
  );
  if (downloadStats.failedList.length > 0) {
    console.warn("   -> Các file lỗi:", downloadStats.failedList.slice(0, 10));
  }

  // Write JSON files
  fs.writeFileSync(
    path.join(dataDir, "items.json"),
    JSON.stringify(items, null, 2) + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(dataDir, "runes.json"),
    JSON.stringify(runes, null, 2) + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(dataDir, "rune-branches.json"),
    JSON.stringify(runeBranches, null, 2) + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(dataDir, "champions.json"),
    JSON.stringify(champions, null, 2) + "\n",
    "utf8"
  );

  // Strict validation
  const errors = [];
  for (const it of items) {
    const p = path.join(root, "public", it.icon);
    if (!fs.existsSync(p) || fs.statSync(p).size < 100) {
      errors.push(`Missing item img: ${it.icon}`);
    }
  }
  for (const rn of runes) {
    const p = path.join(root, "public", rn.icon);
    if (!fs.existsSync(p) || fs.statSync(p).size < 100) {
      errors.push(`Missing rune img: ${rn.icon}`);
    }
  }
  for (const br of runeBranches) {
    const p = path.join(root, "public", br.background);
    if (!fs.existsSync(p) || fs.statSync(p).size < 100) {
      errors.push(`Missing rune branch bg: ${br.background}`);
    }
  }
  for (const c of champions) {
    const pt = path.join(root, "public", c.thumb);
    const ps = path.join(root, "public", c.splash);
    if (!fs.existsSync(pt) || fs.statSync(pt).size < 100) {
      errors.push(`Missing thumb: ${c.thumb}`);
    }
    if (!fs.existsSync(ps) || fs.statSync(ps).size < 100) {
      errors.push(`Missing splash: ${c.splash}`);
    }
    if (c.builds.length < 2) errors.push(`${c.id} builds < 2`);
    for (const b of c.builds) {
      if (b.items.length !== 6) errors.push(`${c.id}/${b.id} items != 6`);
      for (const iid of b.items) {
        if (!itemById.has(iid)) errors.push(`${c.id}/${b.id} bad item ${iid}`);
      }
    }
    if (!runeById.has(c.runePage.keystone)) {
      errors.push(`${c.id} bad keystone ${c.runePage.keystone}`);
    }
    for (const rid of [...c.runePage.main, ...c.runePage.secondary]) {
      if (!runeById.has(rid)) errors.push(`${c.id} bad rune ${rid}`);
    }
  }

  console.log("\n3. Tổng kết dữ liệu AOV A -> Z:");
  console.log(`   - Tướng mặc định: ${champions.length} (A -> Z)`);
  console.log(`   - Trang bị: ${items.length} (A -> Z)`);
  console.log(`   - Phù hiệu: ${runes.length} (A -> Z) + ${runeBranches.length} ảnh nền thế lực`);
  console.log(`   - Lỗi kiểm tra: ${errors.length}`);
  if (errors.length > 0) {
    console.error(errors.slice(0, 20));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
