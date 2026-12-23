import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");

// ============================================================
// 1. HỆ THỐNG 31 PHÙ HIỆU CHÍNH THỨC LIÊN QUÂN MOBILE (4 THẾ LỰC × 3 CẤP)
// ============================================================
const RUNES = [
  // VỰC HỖN MANG (8)
  { id: "ma-hoa", name: "Ma Hỏa", branch: "Vực Hỗn Mang", tier: "minor", level: 1, icon: "", desc: "Cấp I: Đánh thường và tung chiêu trúng tướng địch gây thêm sát thương thích ứng theo nhịp." },
  { id: "du-anh", name: "Dư Ảnh", branch: "Vực Hỗn Mang", tier: "minor", level: 1, icon: "", desc: "Cấp I: Dùng chiêu lướt tích cộng dồn trong 2 giây (tối đa 3), đòn đánh kế tiếp tiêu hao gây thêm sát thương." },
  { id: "hoi-phuc", name: "Hồi Phục", branch: "Vực Hỗn Mang", tier: "minor", level: 1, icon: "", desc: "Cấp I: Hạ gục hoặc phụ hạ tướng địch giúp hồi lại lượng máu và năng lượng đã mất." },
  { id: "co-thu", name: "Cố Thủ", branch: "Vực Hỗn Mang", tier: "minor", level: 2, icon: "", desc: "Cấp II: Nhận thêm chỉ số kháng hiệu ứng, giảm thời gian chịu khống chế từ đối phương." },
  { id: "cuong-cong", name: "Cường Công", branch: "Vực Hỗn Mang", tier: "minor", level: 2, icon: "", desc: "Cấp II: Gia tăng công vật lý và công phép theo cấp tướng, khuếch đại ngưỡng sát thương giữa trận." },
  { id: "dau-khi", name: "Đấu Khí", branch: "Vực Hỗn Mang", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Tích cộng dồn khi đánh thường hoặc tung chiêu trúng địch; khi đầy tăng tốc đánh, sát thương và hút máu." },
  { id: "ma-chu", name: "Ma Chú", branch: "Vực Hỗn Mang", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Tung chiêu/đánh trúng tích 3 dấu ấn, phát nổ gây sát thương phép/vật lý theo phần trăm máu đã mất." },
  { id: "ma-tinh", name: "Ma Tính", branch: "Vực Hỗn Mang", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Sau khi tung chiêu cuối lập tức giảm mạnh hồi chiêu cơ bản; hạ/phụ hạ kéo dài hiệu lực." },

  // THÁP QUANG MINH (8)
  { id: "tuong-phan", name: "Tương Phản", branch: "Tháp Quang Minh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Tăng sát thương gây ra lên tướng địch nhưng đồng thời nhận thêm một phần nhỏ sát thương." },
  { id: "sung-man", name: "Sung Mãn", branch: "Tháp Quang Minh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Tung chiêu hoặc đánh thường trúng tướng địch giúp hồi lại một phần năng lượng tối đa." },
  { id: "thanh-chau", name: "Thánh Châu", branch: "Tháp Quang Minh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Tự động gia tăng giảm thời gian hồi chiêu tối đa khi trận đấu tiến về giữa và cuối game." },
  { id: "bi-quyet", name: "Bí Quyết", branch: "Tháp Quang Minh", tier: "minor", level: 2, icon: "", desc: "Cấp II: Cộng thêm tỷ lệ chí mạng và gia tăng công phép nhận được từ trang bị." },
  { id: "xuyen-tam", name: "Xuyên Tâm", branch: "Tháp Quang Minh", tier: "minor", level: 2, icon: "", desc: "Cấp II: Cung cấp xuyên giáp và xuyên giáp phép tăng dần theo cấp độ tướng." },
  { id: "than-quang", name: "Thần Quang", branch: "Tháp Quang Minh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Chiêu thức hoặc đòn đánh đầu tiên trúng tướng địch gọi xuống tia sấm gây thêm sát thương phép." },
  { id: "thanh-thuan", name: "Thánh Thuẫn", branch: "Tháp Quang Minh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Khi chịu sát thương lớn trong thời gian ngắn, nhận lớp lá chắn dày và hút máu phép để sinh tồn." },
  { id: "tinh-linh", name: "Tinh Linh", branch: "Tháp Quang Minh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Đòn đánh thường thứ 3 liên tiếp trúng tướng địch triệu hồi tiểu thiên thần hỗ trợ tấn công." },

  // RỪNG NGUYÊN SINH (8)
  { id: "canh-gac", name: "Canh Gác", branch: "Rừng Nguyên Sinh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Tăng cường khả năng kiểm soát tầm nhìn ở sông và giúp hồi phục nhẹ khi đứng trong vùng trụ." },
  { id: "am-kich", name: "Ám Kích", branch: "Rừng Nguyên Sinh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Gia tăng sát thương cho đòn đánh hoặc chiêu đầu tiên khi tấn công từ trong bụi cỏ." },
  { id: "nhay-ben", name: "Nhạy Bén", branch: "Rừng Nguyên Sinh", tier: "minor", level: 1, icon: "", desc: "Cấp I: Tăng tốc độ di chuyển khi đi gần bờ tường hoặc di chuyển qua khu vực rừng và sông." },
  { id: "sinh-ton", name: "Sinh Tồn", branch: "Rừng Nguyên Sinh", tier: "minor", level: 2, icon: "", desc: "Cấp II: Tăng máu tối đa và cộng thêm máu khi hạ gục lính/quái rừng, tối ưu chống chịu kéo dài." },
  { id: "bom-mau", name: "Bơm Máu", branch: "Rừng Nguyên Sinh", tier: "minor", level: 2, icon: "", desc: "Cấp II: Cường hóa hiệu ứng hồi máu và lá chắn tạo ra cho bản thân cùng đồng đội lân cận." },
  { id: "moc-giap", name: "Mộc Giáp", branch: "Rừng Nguyên Sinh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Tích tầng khi đứng gần đồng đội hoặc giao tranh, gia tăng giáp và giáp phép kèm hồi máu." },
  { id: "du-hiep", name: "Du Hiệp", branch: "Rừng Nguyên Sinh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Tối ưu lối đánh đảo cánh (roam), cộng thêm tốc chạy và tài nguyên khi hỗ trợ đồng đội." },
  { id: "troi-buoc", name: "Trói Buộc", branch: "Rừng Nguyên Sinh", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Cường hóa hiệu ứng khống chế cứng trúng địch, gây thêm sát thương phép và làm suy yếu mục tiêu." },

  // THÀNH KHỞI NGUYÊN (7)
  { id: "mat-ngu", name: "Mật Ngữ", branch: "Thành Khởi Nguyên", tier: "minor", level: 1, icon: "", desc: "Cấp I: Giảm thời gian hồi chiêu của các phép bổ trợ (giúp Tốc Biến, Thanh Tẩy, Bộc Phá sẵn sàng sớm hơn)." },
  { id: "qua-cau-bang-suong-rune", name: "Quả Cầu Băng Sương", branch: "Thành Khởi Nguyên", tier: "minor", level: 1, icon: "", desc: "Cấp I: Nhận một lần kích hoạt hóa vàng bất tử miễn sát thương sau phút thứ 4, kèm lá chắn khi kết thúc." },
  { id: "sieu-hoi-mau", name: "Siêu Hồi Máu", branch: "Thành Khởi Nguyên", tier: "minor", level: 1, icon: "", desc: "Cấp I: Nâng cấp phép Hồi Máu mặc định thành Siêu Hồi Máu, hồi tức thì lượng lớn máu và năng lượng." },
  { id: "tho-san", name: "Thợ Săn", branch: "Thành Khởi Nguyên", tier: "minor", level: 2, icon: "", desc: "Cấp II: Hạ hoặc phụ hạ mỗi tướng địch khác nhau cộng vĩnh viễn công vật lý và công phép (tối đa 6 tầng)." },
  { id: "uy-ap", name: "Uy Áp", branch: "Thành Khởi Nguyên", tier: "minor", level: 2, icon: "", desc: "Cấp II: Hỗ trợ kết liễu lính nhanh hơn và thưởng thêm vàng khi tích đủ lượt dọn lính." },
  { id: "luyen-kim", name: "Luyện Kim", branch: "Thành Khởi Nguyên", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Tích cộng dồn theo thời gian; tấn công tướng địch hoặc trụ quy đổi thành vàng giúp lên đồ thần tốc." },
  { id: "chuyen-sinh", name: "Chuyển Sinh", branch: "Thành Khởi Nguyên", tier: "keystone", level: 3, icon: "", desc: "Cấp III: Khi bị hạ gục cho phép hồi sinh ngay tại tế đàn (hồi chiêu tăng dần sau mỗi lần kích hoạt)." },
];

// ============================================================
// 2. HỆ THỐNG 66 TRANG BỊ CẤP 3 CHUẨN LIÊN QUÂN MOBILE (6 NHÓM)
// ============================================================
const ITEMS = [
  // TỐC CHẠY / GIÀY (6)
  { id: "giay-kien-cuong", name: "Giày Kiên Cường", type: "boots", icon: "", desc: "+60 Tốc chạy, +110 Giáp phép, +35% Kháng hiệu ứng. Lựa chọn hàng đầu khi địch nhiều khống chế." },
  { id: "giay-ho-ve", name: "Giày Hộ Vệ", type: "boots", icon: "", desc: "+60 Tốc chạy, +110 Giáp, giảm 15% sát thương đòn đánh thường. Rất mạnh trước xạ thủ và đấu sĩ đánh tay." },
  { id: "giay-phu-thuy", name: "Giày Phù Thủy", type: "boots", icon: "", desc: "+60 Tốc chạy, +75 Xuyên giáp phép. Tối ưu sát thương cấu rỉa đầu và giữa trận cho pháp sư." },
  { id: "giay-du-muc", name: "Giày Du Mục", type: "boots", icon: "", desc: "+60 Tốc chạy, +25% Tốc đánh. Trang bị tốc chạy chuẩn mực cho xạ thủ và sát thủ đánh tay." },
  { id: "giay-thuat-si", name: "Giày Thuật Sĩ", type: "boots", icon: "", desc: "+60 Tốc chạy, +15% Giảm hồi chiêu. Phù hợp pháp sư/trợ thủ cần tung kỹ năng liên tục." },
  { id: "giay-hermes", name: "Giày Hermes", type: "boots", icon: "", desc: "Tăng mạnh tốc chạy ngoài giao tranh, tối ưu di chuyển đảo cánh mở tầm nhìn và đi gank." },

  // ĐI RỪNG (4)
  { id: "kiem-truy-hon", name: "Kiếm Truy Hồn", type: "jungle", icon: "", desc: "Cấp 3 đi rừng: Tăng mạnh công vật lý, giảm hồi chiêu và cộng dồn công vật lý theo quái rừng đã hạ." },
  { id: "cung-bao-to", name: "Cung Bão Tố", type: "jungle", icon: "", desc: "Cấp 3 đi rừng: Tăng tốc đánh và sát thương cộng dồn khi tiêu diệt quái rừng, dành cho xạ thủ đi rừng." },
  { id: "riu-leviathan", name: "Rìu Leviathan", type: "jungle", icon: "", desc: "Cấp 3 đi rừng: Tăng máu tối đa theo cộng dồn quái rừng, giáp và thiêu đốt kẻ địch xung quanh." },
  { id: "guom-loki", name: "Gươm Loki", type: "jungle", icon: "", desc: "Cấp 3 đi rừng: Tăng công phép cộng dồn và cường hóa đòn đánh thường tiếp theo sau khi dùng chiêu." },

  // CÔNG VẬT LÝ (18)
  { id: "nanh-fenrir", name: "Nanh Fenrir", type: "attack", icon: "", desc: "+200 Công vật lý. Nội tại Chinh Phạt: tăng 30% sát thương lên mục tiêu dưới 50% máu." },
  { id: "thanh-kiem", name: "Thánh Kiếm", type: "attack", icon: "", desc: "+90 Công vật lý, +25% Tỷ lệ chí mạng. Nội tại tăng 50% sát thương chí mạng cho xạ thủ/sát thủ." },
  { id: "cung-ta-ma", name: "Cung Tà Ma", type: "attack", icon: "", desc: "Tăng công vật lý, tốc đánh, chí mạng và hút máu. Kích hoạt bùng nổ hút máu giúp lật kèo giao tranh." },
  { id: "thuong-xuyen-pha", name: "Thương Xuyên Phá", type: "attack", icon: "", desc: "+110 Công vật lý. Nội tại Nghiền Ép tăng xuyên giáp cố định theo cấp và tốc chạy ngoài giao tranh." },
  { id: "thuong-longinus", name: "Thương Longinus", type: "attack", icon: "", desc: "+80 Công vật lý, +15% Giảm hồi chiêu, +500 Máu. Nội tại Toái Giáp trừ giáp kẻ địch theo cộng dồn." },
  { id: "kiem-muramasa", name: "Kiếm Muramasa", type: "attack", icon: "", desc: "+75 Công vật lý, +10% Giảm hồi chiêu, +40% Xuyên giáp. Khắc chế trực diện đấu sĩ/đỡ đòn giáp cao." },
  { id: "thuong-khung-kiem", name: "Thương Khung Kiếm", type: "attack", icon: "", desc: "+80 Công vật lý, +15% Giảm hồi chiêu, +500 Máu. Kích hoạt giảm sát thương nhận và miễn làm chậm." },
  { id: "kiem-fafnir", name: "Kiếm Fafnir", type: "attack", icon: "", desc: "+60 Công vật lý, +30% Tốc đánh, +10% Hút máu. Nội tại Hơi Thở Rồng gây sát thương theo % máu hiện tại." },
  { id: "guom-sam-set", name: "Gươm Sấm Sét", type: "attack", icon: "", desc: "+35% Tốc đánh, +20% Tỷ lệ chí mạng, +8% Tốc chạy. Đòn đánh lan tia sét phép hỗ trợ dọn lính và giao tranh." },
  { id: "song-dao-bao-tap", name: "Song Đao Bão Táp", type: "attack", icon: "", desc: "+35% Tốc đánh, +25% Tỷ lệ chí mạng, +7% Tốc chạy. Tăng tốc chạy và tốc đánh mỗi khi đánh trúng địch." },
  { id: "vuot-hung-tan", name: "Vuốt Hung Tàn", type: "attack", icon: "", desc: "+40% Tốc đánh, +20% Tỷ lệ chí mạng. Đòn đánh tích tầng tăng mạnh tốc đánh theo chuỗi liên tiếp." },
  { id: "diet-than-cung", name: "Diệt Thần Cung", type: "attack", icon: "", desc: "+50 Công vật lý, +30% Tốc đánh, +15% Chí mạng. Cung cấp % xuyên giáp (gấp đôi hiệu lực cho tướng đánh xa)." },
  { id: "phuc-hop-kiem", name: "Phức Hợp Kiếm", type: "attack", icon: "", desc: "+70 Công vật lý, +15% Tốc đánh, +10% Giảm hồi chiêu, +600 Máu. Cường hóa đòn đánh sau khi dùng chiêu." },
  { id: "quy-kiem", name: "Quỷ Kiếm", type: "attack", icon: "", desc: "+100 Công vật lý, +25% Hút máu. Duy trì lượng máu ổn định giúp trụ đường và solo bền bỉ." },
  { id: "dao-truy-hon", name: "Đao Truy Hồn", type: "attack", icon: "", desc: "+100 Công vật lý, +15% Tốc đánh, +10% Hút máu. Gây hiệu ứng Trọng Thương giảm hồi máu kẻ địch." },
  { id: "guom-uriel", name: "Gươm Uriel", type: "attack", icon: "", desc: "+100 Công vật lý, +500 Máu. Khi tụt máu thấp tự tạo lá chắn chặn sát thương phép và tăng kháng phép." },
  { id: "liem-doat-menh", name: "Liềm Đoạt Mệnh", type: "attack", icon: "", desc: "+90 Công vật lý, +10% Hút máu. Nội tại Cửu Mệnh giúp sống sót trước đòn chí tử kèm tăng tốc chạy thoát thân." },
  { id: "chuy-bang-suong", name: "Chùy Băng Sương", type: "attack", icon: "", desc: "+75 Công vật lý, +25% Tốc đánh, +600 Máu. Đòn đánh thường và kỹ năng làm chậm tốc chạy kẻ địch." },

  // CÔNG PHÉP (16)
  { id: "vuong-mien-hecate", name: "Vương Miện Hecate", type: "magic", icon: "", desc: "+240 Công phép. Nội tại Ngự Trị khuếch đại thêm 35% tổng công phép, trang bị lõi giữa trận." },
  { id: "truong-bung-no", name: "Trượng Bùng Nổ", type: "magic", icon: "", desc: "+200 Công phép, +5% Tốc chạy. Kỹ năng trúng địch gây nổ sát thương phép lan xung quanh mục tiêu." },
  { id: "mat-na-berith", name: "Mặt Nạ Berith", type: "magic", icon: "", desc: "+120 Công phép, +10% Giảm hồi chiêu, +30 Giáp. Đốt sát thương phép theo % máu hiện tại theo thời gian." },
  { id: "ngoc-dai-phap-su", name: "Ngọc Đại Pháp Sư", type: "magic", icon: "", desc: "+140 Công phép, +10% Giảm hồi chiêu. Tích cộng dồn theo thời gian tăng mạnh máu tối đa và công phép." },
  { id: "truong-hon-mang", name: "Trượng Hỗn Mang", type: "magic", icon: "", desc: "+180 Công phép, +40% Xuyên giáp phép. Khắc chế trực tiếp các đấu sĩ/đỡ đòn lên kháng phép." },
  { id: "sach-truy-hon", name: "Sách Truy Hồn", type: "magic", icon: "", desc: "+200 Công phép, +10% Giảm hồi chiêu, +300 Máu. Áp đặt Trọng Thương giảm khả năng hồi máu địch." },
  { id: "xuyen-tam-lenh", name: "Xuyên Tâm Lệnh", type: "magic", icon: "", desc: "+120 Công phép, +10% Giảm hồi chiêu, +600 Máu. Xuyên giáp phép cố định mạnh đầu và giữa trận." },
  { id: "guom-hien-triet", name: "Gươm Hiền Triết", type: "magic", icon: "", desc: "+140 Công phép, +1000 Máu. Hào quang giảm giáp phép kẻ địch đứng gần, hợp pháp sư càn lướt." },
  { id: "bang-nhan-skadi", name: "Băng Nhẫn Skadi", type: "magic", icon: "", desc: "+160 Công phép, +150 Giáp, +150 Giáp phép. Chuyển hóa lượng máu tối đa thành công phép bổ sung." },
  { id: "thap-tu-kiem", name: "Thập Tự Kiếm", type: "magic", icon: "", desc: "+160 Công phép, +30% Tốc đánh, +5% Tốc chạy. Cường hóa đòn đánh thường kèm sát thương phép." },
  { id: "quyen-truong-rhea", name: "Quyền Trượng Rhea", type: "magic", icon: "", desc: "+140 Công phép, +10% Giảm hồi chiêu, +25% Hút máu phép. Khi tụt máu thấp tạo lớp lá chắn bảo hộ." },
  { id: "truong-bang", name: "Trượng Băng", type: "magic", icon: "", desc: "+140 Công phép, +1100 Máu. Kỹ năng trúng địch làm chậm tốc chạy, tối ưu thả diều và khép góc." },
  { id: "guom-tan-the", name: "Gươm Tận Thế", type: "magic", icon: "", desc: "+200 Công phép, +10% Giảm hồi chiêu. Sau khi tung chiêu cường hóa đòn đánh thường gây sát thương phép lớn." },
  { id: "sach-thanh", name: "Sách Thánh", type: "magic", icon: "", desc: "+400 Công phép, +1400 Máu. Trang bị mang lại lượng công phép lớn nhất Liên Quân ở cuối trận." },
  { id: "qua-cau-bang-suong", name: "Quả Cầu Băng Sương", type: "magic", icon: "", desc: "+220 Công phép. Kích hoạt Ngưng Đọng hóa vàng bất tử 1.5 giây để né dồn sát thương chí tử." },
  { id: "day-chuyen-luc-bao", name: "Dây Chuyền Lục Bảo", type: "magic", icon: "", desc: "+140 Công phép, +20% Giảm hồi chiêu, hồi năng lượng liên tục. Tối ưu cho pháp sư/trợ thủ tốn mana." },

  // PHÒNG THỦ (13)
  { id: "ao-choang-than-ra", name: "Áo Choàng Thần Ra", type: "defense", icon: "", desc: "+220 Giáp, +1100 Máu. Thiêu đốt kẻ địch xung quanh bằng sát thương phép mỗi giây." },
  { id: "khien-huyen-thoai", name: "Khiên Huyền Thoại", type: "defense", icon: "", desc: "+360 Giáp, +20% Giảm hồi chiêu, +400 Năng lượng. Giảm tốc đánh và tốc chạy kẻ địch tấn công." },
  { id: "khien-that-truyen", name: "Khiên Thất Truyền", type: "defense", icon: "", desc: "+275 Giáp, +1200 Máu. Kẻ địch đánh thường vào người sở hữu bị giảm mạnh tốc đánh." },
  { id: "ao-choang-bang-gia", name: "Áo Choàng Băng Giá", type: "defense", icon: "", desc: "+240 Giáp, +10% Giảm hồi chiêu, +900 Máu. Sau khi dùng chiêu, đòn đánh tạo vùng làm chậm diện nhỏ." },
  { id: "nham-thuan", name: "Nham Thuẫn", type: "defense", icon: "", desc: "+150 Giáp, +150 Giáp phép, +1200 Máu. Kích hoạt tạo lớp lá chắn khổng lồ tỷ lệ theo máu tối đa." },
  { id: "phu-chu-truong-sinh", name: "Phù Chú Trường Sinh", type: "defense", icon: "", desc: "+2000 Máu tối đa. Hồi phục cực nhanh % máu tối đa mỗi giây khi rời khỏi giao tranh." },
  { id: "giap-thong-kho", name: "Giáp Thống Khổ", type: "defense", icon: "", desc: "+300 Giáp, +1200 Máu. Phản lại 15% sát thương vật lý nhận vào thành sát thương phép." },
  { id: "hercule-thinh-no", name: "Hercule Thịnh Nộ", type: "defense", icon: "", desc: "+50 Công vật lý, +180 Giáp, +150 Giáp phép. Máu thấp kích hoạt giáp ảo dày kèm hút máu mạnh." },
  { id: "giap-cuong-no", name: "Giáp Cuồng Nộ", type: "defense", icon: "", desc: "+200 Giáp, +1100 Máu. Chịu sát thương tích tầng tăng tốc chạy và sát thương gây ra." },
  { id: "riu-hyoga", name: "Rìu Hyoga", type: "defense", icon: "", desc: "+100 Giáp, +100 Giáp phép, +1200 Máu. Đòn đánh thường làm chậm địch và tăng tốc chạy bản thân." },
  { id: "giap-gaia", name: "Giáp Gaia", type: "defense", icon: "", desc: "+240 Giáp phép, +1200 Máu, +5% Tốc chạy. Chịu sát thương hồi lại lượng máu theo phần trăm." },
  { id: "huan-chuong-troy", name: "Huân Chương Troy", type: "defense", icon: "", desc: "+260 Giáp phép, +10% Giảm hồi chiêu, +1000 Máu. Tạo lá chắn hấp thụ sát thương phép định kỳ." },
  { id: "giap-ho-menh", name: "Giáp Hộ Mệnh", type: "defense", icon: "", desc: "+120 Giáp. Nội tại Phục Sinh hồi sinh tại chỗ sau 2 giây (tối đa 2 lần kích hoạt mỗi trận)." },

  // PHỤ TRỢ / TRỢ THỦ (9)
  { id: "dai-dia-than-khien", name: "Đại Địa Thần Khiên", type: "support", icon: "", desc: "Nhánh Đại Địa (+Máu): Kích hoạt tạo lớp lá chắn bảo vệ toàn bộ đồng đội lân cận." },
  { id: "dai-dia-ma-nhan", name: "Đại Địa Ma Nhãn", type: "support", icon: "", desc: "Nhánh Đại Địa (+Máu): Kích hoạt soi sáng bụi rậm, phát hiện tướng tàng hình và tăng tốc chạy." },
  { id: "dai-dia-mo-troi", name: "Đại Địa Mở Trói", type: "support", icon: "", desc: "Nhánh Đại Địa (+Máu): Kích hoạt hóa giải hiệu ứng khống chế và miễn khống chế ngắn cho đồng đội." },
  { id: "dai-dia-hoi-huyet", name: "Đại Địa Hồi Huyết", type: "support", icon: "", desc: "Nhánh Đại Địa (+Máu): Kích hoạt hồi lượng máu theo thời gian cho bản thân và đồng minh gần bên." },
  { id: "thuy-trieu-than-khien", name: "Thủy Triều Thần Khiên", type: "support", icon: "", desc: "Nhánh Thủy Triều (+Công phép): Tạo lá chắn bảo kê chủ lực, tối ưu cho trợ thủ thiên phép." },
  { id: "thuy-trieu-ma-nhan", name: "Thủy Triều Ma Nhãn", type: "support", icon: "", desc: "Nhánh Thủy Triều (+Công phép): Soi tầm nhìn, phát hiện tàng hình và tăng tốc chạy đồng minh." },
  { id: "thuy-trieu-mo-troi", name: "Thủy Triều Mở Trói", type: "support", icon: "", desc: "Nhánh Thủy Triều (+Công phép): Thanh tẩy hiệu ứng khống chế cứu chủ lực khi bị úp sọt." },
  { id: "liet-hoa-than-khien", name: "Liệt Hỏa Thần Khiên", type: "support", icon: "", desc: "Nhánh Liệt Hỏa (+Công vật lý): Tạo lá chắn cho đội, phù hợp trợ thủ đấu sĩ lao vào mở giao tranh." },
  { id: "liet-hoa-ma-nhan", name: "Liệt Hỏa Ma Nhãn", type: "support", icon: "", desc: "Nhánh Liệt Hỏa (+Công vật lý): Quét tầm nhìn bụi cỏ, phát hiện kẻ địch ẩn thân cho đội hình ép góc." },
];

// ============================================================
// 3. ARCHETYPE BUILD & PHÙ HIỆU CHUẨN LIÊN QUÂN MOBILE
// ============================================================
const ARCHETYPES = {
  assassin_burst_jgl: {
    builds: (n) => [
      { id: "burst", name: "Build sát thương sốc", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "giap-ho-menh"], why: `Tối đa hóa sát thương dồn trong một combo của ${n} nhờ xuyên giáp cố định và nội tại cường hóa đòn đánh từ Phức Hợp Kiếm. Giáp Hộ Mệnh bảo hiểm ở cuối trận.` },
      { id: "pen", name: "Build xuyên giáp late", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "kiem-muramasa", "nanh-fenrir", "liem-doat-menh"], why: `Chuyển hóa sát thương hiệu quả khi đội địch có nhiều đấu sĩ/đỡ đòn giáp dày. Liềm Đoạt Mệnh giúp ${n} lật kèo thoát thân khi lao vào tuyến sau.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"],
      why: `Ma Chú cộng thêm sát thương nổ khi ${n} dồn chuỗi chiêu và đánh thường. Quả Cầu Băng Sương từ Thành Khởi Nguyên giúp né sát thương phản đòn trong pha băng trụ.`
    }),
    tips: (n) => [
      `Ưu tiên lên cấp 4 nhanh nhất để ${n} mở nhịp gank đầu tiên quanh đường Rồng hoặc Mid.`,
      "Tránh lao mặt trực diện vào đỡ đòn địch; luôn chờ khống chế cứng tung ra rồi mới cắt tuyến sau.",
      "Canh chính xác sát thương Trừng Trị khi tranh chấp Rồng Ánh Sáng và Tà Thần Caesar.",
      "Tận dụng bụi ven sông để bắt lẻ chủ lực địch khi họ di chuyển thiếu tầm nhìn.",
    ],
  },
  assassin_crit_jgl: {
    builds: (n) => [
      { id: "crit", name: "Build chí mạng bùng nổ", items: ["kiem-truy-hon", "giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "kiem-muramasa", "liem-doat-menh"], why: `Tối ưu tỷ lệ và sát thương chí mạng để ${n} kết liễu xạ thủ/pháp sư chỉ sau 2-3 đòn đánh cường hóa. Kiếm Muramasa đảm bảo sát thương vẫn đau về cuối game.` },
      { id: "safe", name: "Build an toàn gánh đội", items: ["kiem-truy-hon", "giay-kien-cuong", "thanh-kiem", "phuc-hop-kiem", "cung-ta-ma", "giap-ho-menh"], why: `Tăng độ an toàn khi đối thủ có nhiều khống chế và phản sát thương. Hút máu đột biến từ Cung Tà Ma cùng Giáp Hộ Mệnh giúp ${n} trụ giao tranh lâu hơn.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["tuong-phan", "bi-quyet", "tho-san"],
      why: `Ma Chú kết hợp Bí Quyết gia tăng mạnh ngưỡng sát thương chí mạng giữa trận cho ${n}. Thợ Săn cộng vĩnh viễn công vật lý mỗi khi hạ hoặc phụ hạ tướng khác nhau.`
    }),
    tips: (n) => [
      `Chờ trang bị lõi Thánh Kiếm trước khi ${n} ép giao tranh tổng 5v5 liên tục.`,
      "Tận dụng chiêu tàng hình hoặc lướt để tiếp cận từ góc khuất, tránh đi thẳng qua tầm mắt trợ thủ.",
      "Chủ động nhường bùa cho đường giữa nếu đội cần cấu rỉa, nhưng ưu tiên giữ bùa đỏ để làm chậm.",
      "Sau mỗi đòn chí mạng hãy lùi nhịp ngắn rồi quay lại dứt điểm khi chiêu hồi kịp.",
    ],
  },
  assassin_ap_jgl: {
    builds: (n) => [
      { id: "ap-burst", name: "Build phép dồn sát thương", items: ["guom-loki", "giay-kien-cuong", "guom-tan-the", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], why: `Gươm Loki cùng Gươm Tận Thế tạo chuỗi đòn đánh phép cực đau cho ${n}. Quả Cầu Băng Sương giữ mạng an toàn sau mỗi pha băng vào bắt chủ lực.` },
      { id: "ap-sustain", name: "Build phép hút máu bền bỉ", items: ["guom-loki", "giay-kien-cuong", "thap-tu-kiem", "quyen-truong-rhea", "vuong-mien-hecate", "truong-hon-mang"], why: `Tối ưu tốc độ dọn rừng và khả năng hồi phục khi ${n} phải đối đầu đội hình nhiều đấu sĩ máu dày. Lá chắn từ Quyền Trượng Rhea giúp câu giờ cực tốt.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-tinh", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "sung-man"],
      why: `Ma Tính giảm mạnh hồi chiêu cơ bản ngay khi ${n} kích hoạt chiêu cuối, cho phép xoay combo liên hoàn giữa giao tranh. Quả Cầu Băng Sương tăng độ đột biến khi băng trụ.`
    }),
    tips: (n) => [
      `Tối ưu đòn đánh thường xen kẽ kỹ năng để kích hoạt nội tại Gươm Loki trên ${n}.`,
      "Đừng vội lao vào đầu giao tranh; tận dụng độ cơ động để vòng ra sau lưng xạ thủ địch.",
      "Ở giữa trận tích cực cướp bùa xanh đối phương để duy trì nhịp gank không ngắt quãng.",
      "Khi đối thủ lên Huân Chương Troy, ưu tiên hoàn thiện Trượng Hỗn Mang sớm.",
    ],
  },
  marksman_jgl: {
    builds: (n) => [
      { id: "atk-spd", name: "Build tốc đánh chí mạng", items: ["cung-bao-to", "giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "diet-than-cung", "giap-ho-menh"], why: `Tối đa tốc đánh từ Cung Bão Tố và lượng chí mạng bùng nổ để ${n} đẩy nhanh nhịp ăn Rồng, phá trụ và bắn tan tuyến trước địch.` },
      { id: "safe-jgl", name: "Build thả diều chống sốc", items: ["cung-bao-to", "giay-kien-cuong", "thanh-kiem", "cung-ta-ma", "diet-than-cung", "liem-doat-menh"], why: `An toàn hơn khi đội địch có sát thủ cơ động bám đuổi. Cung Tà Ma và Liềm Đoạt Mệnh giúp ${n} hút máu lật kèo trong những pha 1v1 quyết định.` },
    ],
    runePage: (n) => ({
      mainBranch: "Tháp Quang Minh", keystone: "tinh-linh", main: ["tuong-phan", "xuyen-tam"], secondary: ["du-anh", "tho-san", "mat-ngu"],
      why: `Tinh Linh kết hợp tốc đánh cao của ${n} triệu hồi sát thương liên tục khi giao tranh. Xuyên Tâm giúp bắn rát cả các tướng chống chịu từ giữa trận.`
    }),
    tips: (n) => [
      `Tận dụng lợi thế tay dài của ${n} để thả diều quái rừng hạn chế mất máu sớm.`,
      "Kêu gọi trợ thủ hỗ trợ giữ tầm nhìn khi khởi động Rồng Ánh Sáng phút thứ 2.",
      "Luôn đứng phía sau dàn đỡ đòn khi công trụ, chỉ bắn mục tiêu gần nhất trong tầm an toàn.",
      "Nếu bị sát thủ địch nhắm tới nhiều, ưu tiên lên Giáp Hộ Mệnh hoặc Liềm Đoạt Mệnh ở ô thứ 5.",
    ],
  },
  fighter_jgl: {
    builds: (n) => [
      { id: "bruiser-jgl", name: "Build bán tank càn lướt", items: ["riu-leviathan", "giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "huan-chuong-troy", "giap-ho-menh"], why: `Cân bằng giữa lượng máu dày từ Rìu Leviathan và khả năng trừ giáp/sát thương ổn định để ${n} vừa mở giao tranh vừa đe dọa chủ lực địch.` },
      { id: "dmg-jgl", name: "Build sát thương áp lực", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "thuong-khung-kiem", "giap-ho-menh"], why: `Gia tăng khả năng bắt lẻ và sốc sát thương đầu trận cho ${n}. Thương Khung Kiếm kích hoạt giảm sát thương giúp trụ vững khi lao sâu.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "dau-khi", main: ["du-anh", "cuong-cong"], secondary: ["sinh-ton", "bom-mau", "qua-cau-bang-suong-rune"],
      why: `Đấu Khí phát huy tối đa sức mạnh trong các pha đánh nhau kéo dài của ${n}, bổ sung thêm lượng hút máu và sát thương theo cộng dồn.`
    }),
    tips: (n) => [
      `Khai thác độ cứng cáp đầu trận của ${n} để chủ động ép rừng và tranh chấp bùa lợi.`,
      "Kết hợp đánh thường xen giữa kỹ năng để tối ưu nội tại Phức Hợp Kiếm.",
      "Gank các đường không có phép Tốc Biến nhằm đảm bảo tỷ lệ hạ gục và lăn cầu tuyết.",
      "Ở cuối trận có thể đứng chắn góc trước mặt xạ thủ nếu trợ thủ đội nhà bị tách khỏi giao tranh.",
    ],
  },
  fighter_sustain: {
    builds: (n) => [
      { id: "core", name: "Build đấu sĩ chuẩn", items: ["giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "thuong-khung-kiem", "huan-chuong-troy", "giap-ho-menh"], why: `Bộ đồ chuẩn mực cho ${n} với giảm hồi chiêu cao, trừ giáp liên tục và khả năng giảm sát thương kích hoạt từ Thương Khung Kiếm khi lao vào giao tranh.` },
      { id: "tanky", name: "Build chống chịu càn quét", items: ["giay-ho-ve", "thuong-longinus", "ao-choang-bang-gia", "giap-gaia", "khien-that-truyen", "giap-ho-menh"], why: `Tối ưu khả năng đứng tuyến trước khi đội thiếu đỡ đòn. Áo Choàng Băng Giá cùng Giáp Gaia giúp ${n} giữ chân địch và hồi phục bền bỉ.` },
      { id: "dmg", name: "Build sát thương đè đường", items: ["giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "dao-truy-hon", "giap-ho-menh"], why: `Phù hợp khi ${n} thắng kèo sớm và muốn ép chết chủ lực địch bằng sát thương dồn. Đao Truy Hồn kìm hãm mạnh các đấu sĩ hồi máu.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "dau-khi", main: ["du-anh", "cuong-cong"], secondary: ["sinh-ton", "bom-mau", "qua-cau-bang-suong-rune"],
      why: `Đấu Khí biến ${n} thành quái vật trong giao tranh kéo dài nhờ hiệu ứng hút máu và tăng sát thương liên tục. Bơm Máu củng cố khả năng trụ đường.`
    }),
    tips: (n) => [
      `Giữ tầm nhìn bụi sông quanh phút 1:30 để ${n} tránh bị rừng địch gank sớm.`,
      "Trao đổi chiêu ngắn theo nhịp hồi chiêu và tận dụng khả năng hồi phục để ép máu dần.",
      "Đẩy nhanh đợt lính đường Tà Thần trước khi di chuyển xuống đường giữa hỗ trợ Rồng.",
      "Trong giao tranh tổng hãy cắt ngang góc hẹp, nhắm thẳng vào xạ thủ hoặc pháp sư địch.",
    ],
  },
  fighter_assassin: {
    builds: (n) => [
      { id: "burst", name: "Build sát thương bắt lẻ", items: ["giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "huan-chuong-troy", "giap-ho-menh"], why: `Phát huy sức mạnh ám sát tầm trung và sốc sát thương nhanh của ${n}. Huân Chương Troy ngăn bị sốc ngược bởi pháp sư địch khi rình bụi.` },
      { id: "bruiser", name: "Build bán tank giao tranh", items: ["giay-kien-cuong", "thuong-longinus", "ao-choang-bang-gia", "thuong-khung-kiem", "giap-gaia", "giap-ho-menh"], why: `Đảm bảo ${n} sống sót lâu hơn khi phải tự mở giao tranh hoặc đối đầu đội hình nhiều khống chế cứng và sát thương duy trì.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "mat-ngu", "tuong-phan"],
      why: `Ma Chú khuếch đại combo dồn sát thương của ${n} ngay từ đầu trận. Mật Ngữ giảm hồi Tốc Biến để tạo những pha mở góc bất ngờ.`
    }),
    tips: (n) => [
      `Tận dụng lợi thế đầu và giữa trận của ${n} để đè đường và xâm lăng tài nguyên rừng địch.`,
      "Luôn đứng rình trong bụi sườn thay vì lộ mặt trước khi giao tranh tổng nổ ra.",
      "Giữ lại một chiêu lướt để thoát ra hoặc né khống chế quan trọng sau khi dứt điểm chủ lực.",
      "Nếu đối phương quá cứng cáp, cân nhắc thay Thương Xuyên Phá bằng Kiếm Muramasa.",
    ],
  },
  fighter_splitpush: {
    builds: (n) => [
      { id: "duel", name: "Build tốc đánh tay đôi", items: ["giay-kien-cuong", "kiem-fafnir", "ao-choang-bang-gia", "giap-gaia", "huan-chuong-troy", "giap-ho-menh"], why: `Giúp ${n} tay đôi bất bại ở đường cánh nhờ sát thương theo phần trăm máu của Kiếm Fafnir và khả năng làm chậm/chống chịu toàn diện.` },
      { id: "anti-tank", name: "Build xuyên giáp đẩy lẻ", items: ["giay-ho-ve", "thuong-longinus", "kiem-fafnir", "khien-that-truyen", "dao-truy-hon", "giap-ho-menh"], why: `Tối ưu khả năng phá trụ và kìm hãm hồi phục khi ${n} phải đối mặt đấu sĩ trâu bò như Florentino, Veres hay Taara.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "dau-khi", main: ["ma-hoa", "cuong-cong"], secondary: ["sinh-ton", "nhay-ben", "uy-ap"],
      why: `Đấu Khí tăng sức mạnh solo liên tục cho ${n}, còn Uy Áp đẩy nhanh lượng vàng từ việc dọn lính cánh.`
    }),
    tips: (n) => [
      `Đẩy cao lính ở đường ngược với mục tiêu lớn để ${n} ép địch phải cử 2 người xuống chặn.`,
      "Luôn quan sát bản đồ nhỏ; rút lui ngay khi thấy 3 tướng địch biến mất khỏi tầm nhìn.",
      "Trong giao tranh tổng hãy ưu tiên khóa chặt sát thủ hoặc đấu sĩ chủ lực bên đối phương.",
      "Tận dụng thời gian đối thủ bận tranh chấp Rồng để bóc sạch trụ ngoài.",
    ],
  },
  fighter_tank: {
    builds: (n) => [
      { id: "tank", name: "Build đỡ đòn chuẩn", items: ["giay-kien-cuong", "ao-choang-than-ra", "giap-gaia", "khien-that-truyen", "huan-chuong-troy", "giap-ho-menh"], why: `Biến ${n} thành bức tường tuyến trước cực kỳ khó xuyên phá, vừa thiêu đốt sát thương liên tục vừa bảo vệ chủ lực phía sau.` },
      { id: "bruiser", name: "Build đấu sĩ cấu rỉa", items: ["giay-ho-ve", "thuong-longinus", "ao-choang-bang-gia", "giap-thong-kho", "giap-gaia", "nham-thuan"], why: `Gia tăng áp lực khó chịu lên tuyến sau địch và phản sát thương vật lý mạnh khi đối đầu đội hình nhiều xạ thủ.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["canh-gac", "sinh-ton"], secondary: ["bom-mau", "co-thu", "mat-ngu"],
      why: `Mộc Giáp kết hợp Sinh Tồn tối đa hóa khả năng chịu đòn khi ${n} đứng giữa đội hình đối phương mở giao tranh.`
    }),
    tips: (n) => [
      `Chủ động đẩy lính và di chuyển soi bụi cho rừng/pháp sư mỗi khi ${n} rảnh đường.`,
      "Không nhất thiết phải solo hạ gục đối thủ; nhiệm vụ chính là câu sát thương và giữ khống chế.",
      "Cân nhắc lên Giáp Thống Khổ sớm nếu xạ thủ địch tăng tiến sức mạnh nhanh.",
      "Canh thời điểm bật Nham Thuẫn hoặc chiêu cuối lúc sát thương dồn của địch cao nhất.",
    ],
  },
  fighter_ap: {
    builds: (n) => [
      { id: "ap-tank", name: "Build phép chống chịu", items: ["giay-kien-cuong", "mat-na-berith", "giap-gaia", "bang-nhan-skadi", "huan-chuong-troy", "giap-ho-menh"], why: `Cân bằng hoàn hảo giữa sát thương đốt máu theo % từ Mặt Nạ Berith và độ cứng cáp để ${n} bám trụ giữa giao tranh.` },
      { id: "ap-antiheal", name: "Build khắc chế hồi máu", items: ["giay-ho-ve", "mat-na-berith", "sach-truy-hon", "ao-choang-than-ra", "giap-gaia", "nham-thuan"], why: `Khi địch có đội hình hồi phục mạnh và sát thương tay dày, bộ trang bị giúp ${n} vừa giảm hồi máu vừa gây đốt sát thương diện rộng.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["nhay-ben", "sinh-ton"], secondary: ["cuong-cong", "du-anh", "bom-mau"],
      why: `Tối ưu khả năng càn lướt và hồi phục bền bỉ cho ${n}, giúp giữ lợi thế trong mọi pha trao đổi chiêu dài hơi.`
    }),
    tips: (n) => [
      `Giữ khoảng cách vừa tầm kỹ năng đốt/hút máu để ${n} bào mòn dần các đấu sĩ tay ngắn.`,
      "Tận dụng bụi cỏ tạo bất ngờ và ép đối thủ phải chạy qua vùng khống chế.",
      "Lên Sách Truy Hồn sớm nếu gặp Florentino, Veres, Helen hoặc Lữ Bố.",
      "Đừng ngại dùng bản thân để chắn góc và câu chiêu cuối của đối phương.",
    ],
  },
  mage_burst: {
    builds: (n) => [
      { id: "burst", name: "Build dồn sát thương", items: ["giay-phu-thuy", "truong-bung-no", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong", "sach-thanh"], why: `Tối ưu công phép và xuyên giáp phép để ${n} rút máu chủ lực địch cực nhanh chỉ với một nhịp tung chiêu. Quả Cầu Băng Sương giữ mạng an toàn.` },
      { id: "antiheal", name: "Build khắc chế hồi máu", items: ["giay-thuat-si", "mat-na-berith", "sach-truy-hon", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], why: `Bổ sung khả năng giảm hồi phục và đốt sát thương % máu khi đội hình địch có nhiều tướng hồi máu hoặc đấu sĩ giáp dày.` },
    ],
    runePage: (n) => ({
      mainBranch: "Tháp Quang Minh", keystone: "than-quang", main: ["sung-man", "xuyen-tam"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"],
      why: `Thần Quang gia tăng sát thương cấu rỉa từ xa cho ${n}, trong khi Sung Mãn giải quyết tốt bài toán năng lượng ở giai đoạn đầu.`
    }),
    tips: (n) => [
      `Dọn nhanh đợt lính giữa để ${n} có nhịp đảo sang hai cánh kiểm soát sông cùng rừng.`,
      "Giữ vị trí ở tuyến sau giao tranh, ưu tiên cấu rỉa máu trước khi đồng đội mở combat.",
      "Không đi thẳng qua bụi sông tối khi chưa thấy vị trí sát thủ hoặc trợ thủ địch.",
      "Lên Sách Truy Hồn sớm nếu đội địch sở hữu Helen, Veres hoặc nhiều tướng hút máu.",
    ],
  },
  mage_roam: {
    builds: (n) => [
      { id: "roam", name: "Build cơ động bắt lẻ", items: ["giay-kien-cuong", "xuyen-tam-lenh", "vuong-mien-hecate", "truong-hon-mang", "quyen-truong-rhea", "qua-cau-bang-suong"], why: `Đẩy mạnh sức sát thương giữa trận với xuyên giáp phép cố định, giúp ${n} tạo đột biến khi đảo cánh và băng trụ.` },
      { id: "poke", name: "Build cấu rỉa xuyên giáp", items: ["giay-phu-thuy", "truong-bung-no", "vuong-mien-hecate", "truong-hon-mang", "sach-thanh", "qua-cau-bang-suong"], why: `Tối đa lượng công phép thô để ${n} dọn lính nhanh và sốc sát thương bất kỳ mục tiêu máu giấy nào trong tầm.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "mat-ngu", "sung-man"],
      why: `Ma Chú kết hợp độ cơ động của ${n} dễ dàng tích 3 dấu ấn và kết liễu chủ lực địch. Mật Ngữ giúp Tốc Biến sẵn sàng sớm hơn.`
    }),
    tips: (n) => [
      `Sau khi dọn lính, ${n} nên di chuyển ngay cùng trợ thủ để bắt lẻ rừng hoặc xạ thủ địch.`,
      "Chủ động rình bụi khi Rồng/Caesar chuẩn bị xuất hiện để tạo pha sốc sát thương mở lợi thế.",
      "Luôn để ý lượng nội năng/mana trước khi lao vào thực hiện chuỗi combo.",
      "Dùng Quả Cầu Băng Sương đúng lúc để câu chiêu cuối địch rồi đồng đội phản công.",
    ],
  },
  mage_sustain: {
    builds: (n) => [
      { id: "sustain", name: "Build hút máu giao tranh", items: ["giay-kien-cuong", "day-chuyen-luc-bao", "quyen-truong-rhea", "mat-na-berith", "bang-nhan-skadi", "truong-hon-mang"], why: `Cung cấp hồi chiêu tối đa, năng lượng bền bỉ và lượng giáp/hút máu phép lớn để ${n} quẩy giữa đội hình địch không sợ bốc hơi.` },
      { id: "anti", name: "Build khắc chế hồi phục", items: ["giay-kien-cuong", "mat-na-berith", "sach-truy-hon", "quyen-truong-rhea", "guom-hien-triet", "qua-cau-bang-suong"], why: `Lựa chọn hoàn hảo khi đối đầu đội hình nhiều đỡ đòn và hồi máu. Gươm Hiền Triết giảm giáp phép diện rộng tăng sát thương cả đội.` },
    ],
    runePage: (n) => ({
      mainBranch: "Tháp Quang Minh", keystone: "thanh-thuan", main: ["sung-man", "xuyen-tam"], secondary: ["qua-cau-bang-suong-rune", "sinh-ton", "co-thu"],
      why: `Thánh Thuẫn tạo lớp lá chắn cứu mạng kết hợp hút máu phép cực hợp với chất tướng càn lướt bền bỉ như ${n}.`
    }),
    tips: (n) => [
      `Chờ kẻ địch tung bớt khống chế cứng rồi mới để ${n} tiến vào trung tâm giao tranh.`,
      "Xin bùa xanh từ rừng ở giữa trận để duy trì khả năng xả chiêu liên tục.",
      "Cân nhắc lên Sách Truy Hồn sớm nếu đội địch hồi phục quá mạnh.",
      "Giữ góc di chuyển lắt léo quanh chiêu cuối để vừa né kỹ năng định hướng vừa tối ưu sát thương.",
    ],
  },
  mage_control: {
    builds: (n) => [
      { id: "cdr", name: "Build khống chế hồi chiêu", items: ["giay-thuat-si", "day-chuyen-luc-bao", "mat-na-berith", "truong-bang", "sach-truy-hon", "qua-cau-bang-suong"], why: `Tối ưu giảm hồi chiêu và hiệu ứng làm chậm từ Trượng Băng giúp ${n} kiểm soát giao tranh liên tục, ép đội hình địch luôn rơi vào bất lợi.` },
      { id: "dmg", name: "Build phép sát thương", items: ["giay-phu-thuy", "truong-bung-no", "vuong-mien-hecate", "truong-hon-mang", "truong-bang", "sach-thanh"], why: `Tăng khả năng tự gánh sát thương khi đội nhà thiếu lực cấu rỉa từ xa mà vẫn giữ hiệu ứng làm chậm khó chịu.` },
    ],
    runePage: (n) => ({
      mainBranch: "Tháp Quang Minh", keystone: "than-quang", main: ["sung-man", "thanh-chau"], secondary: ["mat-ngu", "bom-mau", "canh-gac"],
      why: `Thần Quang bổ sung sát thương cấu rỉa đầu trận cho ${n}, còn Thánh Châu và Mật Ngữ tối ưu tần suất tung khống chế lẫn Tốc Biến.`
    }),
    tips: (n) => [
      `Đi cùng rừng và trợ thủ để biến khống chế của ${n} thành mạng hạ gục chắc chắn.`,
      "Không xả hết chiêu khống chế vào đỡ đòn nếu sát thủ địch chưa lộ diện.",
      "Dùng Trượng Băng khép góc rút lui của đối phương quanh khu vực Rồng và trụ giữa.",
      "Giữ khoảng cách an toàn phía sau tuyến trước, ưu tiên bảo vệ bản thân trước khi đuổi mạng.",
    ],
  },
  adc_crit: {
    builds: (n) => [
      { id: "core-crit", name: "Build chí mạng chuẩn", items: ["giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "diet-than-cung", "cung-ta-ma", "giap-ho-menh"], why: `Tối đa hóa sát thương duy trì ở giữa và cuối trận cho ${n}. Diệt Thần Cung bóc giáp tuyến trước cực nhanh, Cung Tà Ma tạo khả năng hút máu lật kèo.` },
      { id: "safe-crit", name: "Build tốc đánh an toàn", items: ["giay-kien-cuong", "vuot-hung-tan", "thanh-kiem", "diet-than-cung", "kiem-fafnir", "liem-doat-menh"], why: `Thích hợp khi đối thủ có nhiều sát thủ và khống chế. Kiếm Fafnir bào máu đấu sĩ hiệu quả trong khi Liềm Đoạt Mệnh giữ mạng sống sót.` },
    ],
    runePage: (n) => ({
      mainBranch: "Thành Khởi Nguyên", keystone: "luyen-kim", main: ["qua-cau-bang-suong-rune", "tho-san"], secondary: ["tuong-phan", "bi-quyet", "du-anh"],
      why: `Luyện Kim giúp ${n} tăng tốc độ kiếm vàng đạt ngưỡng 3 món chí mạng sớm hơn đối thủ. Quả Cầu Băng Sương là bảo hiểm cực giá trị cuối trận.`
    }),
    tips: (n) => [
      `Tập trung farm an toàn đầu trận để ${n} nhanh chóng đạt mốc trang bị Thánh Kiếm + Diệt Thần Cung.`,
      "Luôn đứng gần trợ thủ và tường có lối thoát khi giao tranh nổ ra.",
      "Bắn mục tiêu gần nhất an toàn thay vì lao lên đuổi sát xạ thủ địch.",
      "Chủ động đánh trụ và ăn mục tiêu lớn ngay khi đội vừa thắng giao tranh.",
    ],
  },
  adc_true_dmg: {
    builds: (n) => [
      { id: "true-dmg", name: "Build sát thương chuẩn", items: ["giay-du-muc", "vuot-hung-tan", "song-dao-bao-tap", "thanh-kiem", "ao-choang-bang-gia", "giap-ho-menh"], why: `Chạm ngưỡng tốc đánh cao nhất nhanh chóng để ${n} xả tối đa sát thương chuẩn. Áo Choàng Băng Giá và Giáp Hộ Mệnh bảo vệ khi lao vào giao tranh.` },
      { id: "safe", name: "Build an toàn chống sốc", items: ["giay-kien-cuong", "song-dao-bao-tap", "vuot-hung-tan", "huan-chuong-troy", "cung-ta-ma", "liem-doat-menh"], why: `Phù hợp trước đội hình nhiều khống chế hoặc dồn sát thương phép mạnh, giúp ${n} vẫn gây áp lực nhưng rất khó bị sốc chết.` },
    ],
    runePage: (n) => ({
      mainBranch: "Thành Khởi Nguyên", keystone: "luyen-kim", main: ["mat-ngu", "uy-ap"], secondary: ["tuong-phan", "xuyen-tam", "sinh-ton"],
      why: `Luyện Kim đẩy nhanh nhịp lên đồ tốc đánh/chí mạng cho ${n}, còn Mật Ngữ giúp phép bổ trợ Tốc Biến hồi kịp những pha giao tranh quan trọng.`
    }),
    tips: (n) => [
      `Tích đủ nội tại sát thương chuẩn lên tuyến trước trước khi ${n} tung chiêu dọn giao tranh.`,
      "Đợi kỹ năng khống chế cứng của đối thủ tung ra rồi mới lướt vào trung tâm.",
      "Ưu tiên giữ chiêu di chuyển để thả diều và né kỹ năng định hướng.",
      "Tận dụng lợi thế phá tank cực mạnh để ép mục tiêu lớn khi địch cố thủ.",
    ],
  },
  adc_poke: {
    builds: (n) => [
      { id: "pen-poke", name: "Build xuyên giáp cấu rỉa", items: ["giay-du-muc", "thuong-longinus", "kiem-muramasa", "nanh-fenrir", "kiem-fafnir", "giap-ho-menh"], why: `Tối ưu sát thương kỹ năng tầm xa và khả năng bóc tách giáp giúp ${n} rút hơn nửa máu chủ lực địch ngay trước giao tranh tổng.` },
      { id: "hybrid", name: "Build đánh tay cơ động", items: ["giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "diet-than-cung", "cung-ta-ma", "liem-doat-menh"], why: `Phát huy khả năng vừa tung chiêu vừa bắn tay ổn định khi kẻ địch áp sát nhanh và trận đấu kéo dài.` },
    ],
    runePage: (n) => ({
      mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["ma-hoa", "cuong-cong"], secondary: ["tuong-phan", "xuyen-tam", "mat-ngu"],
      why: `Ma Chú cộng thêm sát thương nổ cực đau cho nhịp cấu rỉa tầm xa của ${n}. Xuyên Tâm giúp lượng xuyên giáp áp đảo ngay từ giữa trận.`
    }),
    tips: (n) => [
      `Tập trung cấu rỉa chủ lực máu giấy trước khi giao tranh nổ ra để ${n} tạo lợi thế người.`,
      "Giữ góc đứng an toàn có tầm nhìn bụi cỏ, tránh để sát thủ tiếp cận bất ngờ.",
      "Đừng quên xen kẽ đòn đánh thường giữa các nhịp chiêu để tối ưu sát thương DPS.",
      "Chủ động ép trụ sớm nhờ áp lực máu vượt trội ở đường Rồng.",
    ],
  },
  adc_magic: {
    builds: (n) => [
      { id: "ap-adc", name: "Build phép tốc đánh", items: ["giay-du-muc", "thap-tu-kiem", "guom-tan-the", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], why: `Chuyển hóa hoàn hảo sát thương phép lên đòn đánh thường của ${n}, khiến tướng địch khó chọn giáp vật lý hay kháng phép.` },
      { id: "crit-adc", name: "Build vật lý linh hoạt", items: ["giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "diet-than-cung", "cung-ta-ma", "giap-ho-menh"], why: `Phù hợp khi đội nhà đã có quá nhiều sát thương phép ở đường giữa hoặc đi rừng, đảm bảo cân bằng nguồn sát thương.` },
    ],
    runePage: (n) => ({
      mainBranch: "Tháp Quang Minh", keystone: "tinh-linh", main: ["tuong-phan", "xuyen-tam"], secondary: ["ma-hoa", "cuong-cong", "qua-cau-bang-suong-rune"],
      why: `Tinh Linh kết hợp tốc đánh giúp ${n} đè đường cực gắt ngay từ cấp đầu, còn Xuyên Tâm tối ưu cả sát thương vật lý lẫn phép.`
    }),
    tips: (n) => [
      `Khai thác sát thương hỗn hợp đầu trận của ${n} để ép xạ thủ địch tụt lính.`,
      "Chọn linh hoạt build phép hoặc vật lý tùy theo lượng sát thương của đường giữa.",
      "Luôn giữ khoảng cách an toàn phía sau tuyến trước trong các pha giao tranh tổng.",
      "Chủ động di chuyển phá trụ đường Rồng thật sớm để kiểm soát thế trận.",
    ],
  },
  sup_enchanter: {
    builds: (n) => [
      { id: "peel", name: "Build bảo kê toàn diện", items: ["thuy-trieu-than-khien", "giay-thuat-si", "mat-na-berith", "sach-truy-hon", "huan-chuong-troy", "giap-ho-menh"], why: `Cung cấp giảm hồi chiêu cao, lá chắn bảo kê từ Thủy Triều Thần Khiên và hiệu ứng giảm hồi máu để ${n} hỗ trợ cả đội toàn diện.` },
      { id: "cleanse", name: "Build giải khống chế", items: ["thuy-trieu-mo-troi", "giay-kien-cuong", "day-chuyen-luc-bao", "truong-bang", "huan-chuong-troy", "giap-ho-menh"], why: `Ưu tiên khi đối phương có nhiều chiêu khống chế cứng hoặc bắt lẻ nguy hiểm. Thủy Triều Mở Trói cứu chủ lực tức thì.` },
      { id: "vision", name: "Build soi tàng hình tanky", items: ["dai-dia-ma-nhan", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "nham-thuan", "giap-ho-menh"], why: `Khắc chế sát thủ tàng hình như Quillen, Kaine, Ngộ Không, đồng thời tăng độ cứng cáp khi đội hình thiếu tuyến trước.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "du-hiep", main: ["canh-gac", "bom-mau"], secondary: ["sung-man", "thanh-chau", "mat-ngu"],
      why: `Du Hiệp cùng Bơm Máu tối ưu khả năng đảo đường và cường hóa lá chắn/hồi máu của ${n}. Thánh Châu và Mật Ngữ rút ngắn hồi chiêu và phụ trợ.`
    }),
    tips: (n) => [
      `Giữ kỹ năng bảo kê quan trọng của ${n} để cắt đứt sát thủ địch vừa lao vào xạ thủ.`,
      "Đừng đứng cố định đường Rồng; hỗ trợ rừng và đường giữa kiểm soát bụi sông đầu trận.",
      "Đổi linh hoạt phụ trợ sang Ma Nhãn khi gặp tướng tàng hình hoặc Mở Trói khi nhiều khống chế.",
      "Luôn đứng hơi lùi sau tuyến trước và soi bụi bằng kỹ năng trước khi tiến vào.",
    ],
  },
  sup_tank: {
    builds: (n) => [
      { id: "vanguard", name: "Build đỡ đòn mở giao tranh", items: ["dai-dia-than-khien", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "huan-chuong-troy", "giap-ho-menh"], why: `Tối đa lượng máu, giáp và lá chắn đội từ Đại Địa Thần Khiên để ${n} tự tin soi bụi, mở góc và chịu sát thương cho toàn đội.` },
      { id: "anti-ctrl", name: "Build giải khống chế cứng", items: ["dai-dia-mo-troi", "giay-ho-ve", "ao-choang-than-ra", "giap-thong-kho", "nham-thuan", "giap-ho-menh"], why: `Phù hợp trước đội hình nhiều xạ thủ và khống chế cứng. Giáp Thống Khổ phản sát thương vật lý cực mạnh trong giao tranh tổng.` },
      { id: "eye", name: "Build mắt soi tàng hình", items: ["dai-dia-ma-nhan", "giay-kien-cuong", "khien-huyen-thoai", "phu-chu-truong-sinh", "giap-gaia", "giap-ho-menh"], why: `Phát hiện sớm các sát thủ ẩn thân rình rập tuyến sau và duy trì khả năng hồi phục ngoài giao tranh cực nhanh.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["canh-gac", "sinh-ton"], secondary: ["co-thu", "mat-ngu", "bom-mau"],
      why: `Mộc Giáp tăng giáp/kháng phép theo đồng minh đứng cạnh giúp ${n} cực trâu bò ở tuyến trước. Mật Ngữ tối ưu các pha Tốc Biến mở combat.`
    }),
    tips: (n) => [
      `Soi bụi bằng thân hình cứng cáp của ${n} trước khi xạ thủ hay pháp sư tiến vào hang mục tiêu.`,
      "Đi theo rừng và pháp sư từ phút đầu để kiểm soát tầm nhìn và bùa lợi.",
      "Đọc vị trí sát thủ địch; đôi khi giữ khống chế bảo kê xạ thủ giá trị hơn lao lên mở.",
      "Nhường toàn bộ lính và mạng hạ gục cho chủ lực để tối ưu kinh tế toàn đội.",
    ],
  },
  sup_roam_tank: {
    builds: (n) => [
      { id: "roam-tank", name: "Build đảo cánh bắt lẻ", items: ["dai-dia-ma-nhan", "giay-hermes", "khien-huyen-thoai", "giap-gaia", "nham-thuan", "giap-ho-menh"], why: `Giày Hermes kết hợp Đại Địa Ma Nhãn giúp ${n} đảo đường thần tốc, quét sạch tầm nhìn và tạo sức ép tâm lý lên toàn bản đồ.` },
      { id: "shield", name: "Build bảo kê tổng hợp", items: ["dai-dia-than-khien", "giay-kien-cuong", "khien-that-truyen", "huan-chuong-troy", "giap-thong-kho", "giap-ho-menh"], why: `Cân bằng chống chịu vật lý và phép thuật, giữ vững tuyến trước trong các pha tranh chấp Tà Thần Caesar.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "troi-buoc", main: ["nhay-ben", "sinh-ton"], secondary: ["mat-ngu", "co-thu", "canh-gac"],
      why: `Trói Buộc cường hóa hiệu ứng khống chế đặc trưng của ${n}, còn Nhạy Bén tăng tốc độ di chuyển xuyên rừng và bờ sông.`
    }),
    tips: (n) => [
      `Tận dụng tốc độ đảo cánh của ${n} để tạo lợi thế hơn người ở đường giữa và đường Rồng.`,
      "Gây áp lực tâm lý bằng cách liên tục biến mất khỏi tầm nhìn địch quanh bụi sông.",
      "Phối hợp Tốc Biến với kỹ năng khống chế để bắt chết chủ lực đứng lỗi vị trí.",
      "Ưu tiên trang bị giảm hồi chiêu và kháng hiệu ứng để tung chiêu mở giao tranh nhiều lần.",
    ],
  },
  sup_mage: {
    builds: (n) => [
      { id: "ap-sup", name: "Build trợ thủ cấu rỉa phép", items: ["thuy-trieu-than-khien", "giay-thuat-si", "mat-na-berith", "sach-truy-hon", "truong-bang", "qua-cau-bang-suong"], why: `Gia tăng áp lực cấu rỉa từ xa cho ${n} và giảm hồi máu diện rộng mà vẫn bảo đảm lớp lá chắn bảo kê từ Thủy Triều Thần Khiên.` },
      { id: "tank-sup", name: "Build bán tank an toàn", items: ["dai-dia-mo-troi", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "huan-chuong-troy", "giap-ho-menh"], why: `Dành cho trận đấu đội nhà cần ${n} chịu đòn tuyến trước cứng cáp thay vì thêm sát thương phép.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "troi-buoc", main: ["canh-gac", "bom-mau"], secondary: ["sung-man", "mat-ngu", "thanh-chau"],
      why: `Trói Buộc tăng uy lực mỗi khi ${n} tung trúng hiệu ứng khống chế. Sung Mãn và Thánh Châu giúp duy trì năng lượng và hồi chiêu ổn định.`
    }),
    tips: (n) => [
      `Cấu rỉa máu kẻ địch ở đầu trận bằng ${n} để tạo khoảng trống farm thoải mái cho xạ thủ.`,
      "Luôn kiểm tra bụi cỏ bằng kỹ năng tầm xa trước khi cả đội di chuyển.",
      "Chuyển sang đồ chống chịu nếu đội địch có sát thủ ám sát quá mạnh.",
      "Giữ khống chế quan trọng để ngăn đối phương áp sát tuyến sau.",
    ],
  },
  sup_fighter: {
    builds: (n) => [
      { id: "atk-sup", name: "Build trợ thủ đấu sĩ", items: ["liet-hoa-than-khien", "giay-kien-cuong", "thuong-longinus", "ao-choang-bang-gia", "huan-chuong-troy", "giap-ho-menh"], why: `Liệt Hỏa Thần Khiên kết hợp Thương Longinus giúp ${n} vừa che chắn đồng đội vừa gây áp lực sát thương vật lý lên tuyến sau địch.` },
      { id: "pure-tank", name: "Build đỡ đòn mở góc", items: ["liet-hoa-ma-nhan", "giay-ho-ve", "khien-that-truyen", "giap-gaia", "nham-thuan", "giap-ho-menh"], why: `Tối ưu khả năng soi mắt chống tàng hình và chống chịu trực diện khi đội hình cần người mở combat cứng cáp.` },
    ],
    runePage: (n) => ({
      mainBranch: "Rừng Nguyên Sinh", keystone: "moc-giap", main: ["canh-gac", "sinh-ton"], secondary: ["du-anh", "cuong-cong", "mat-ngu"],
      why: `Mộc Giáp bảo đảm sức chống chịu khi ${n} xông lên mở giao tranh, còn Dư Ảnh và Cường Công duy trì áp lực sát thương đầu trận.`
    }),
    tips: (n) => [
      `Khai thác sát thương đầu trận vượt trội của ${n} để ép rừng và tranh chấp mục tiêu sớm.`,
      "Phối hợp chặt chẽ cùng rừng để gank tạo lợi thế số lượng quanh đường Rồng.",
      "Giữa trận lùi nhẹ về sau chuyển sang vai trò bảo kê chủ lực khi xạ thủ đủ đồ.",
      "Canh thời điểm bật lá chắn phụ trợ đúng lúc địch xả combo diện rộng.",
    ],
  },
};

// ============================================================
// 4. DANH SÁCH 118 TƯỚNG CHÍNH THỨC LIÊN QUÂN MOBILE (KHÔNG TRÙNG ID)
// ============================================================
const ROSTER = [
  // === TOP / ĐƯỜNG TÀ THẦN (30 tướng) ===
  ["florentino", "Florentino", "Kiếm Sĩ Hào Hoa", "Top", "S", true, ["Đấu sĩ", "Sát thủ"], "fighter_sustain", "Đấu sĩ đi đường trên kỹ năng cao, đè đường 1v1 và khuấy đảo giao tranh nhờ chuỗi nhặt hoa."],
  ["yena", "Yena", "Nguyệt Thần", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Đấu sĩ hai dạng vũ khí linh hoạt, miễn khống chế và giảm sát thương tốt khi mở góc giao tranh."],
  ["ryoma", "Ryoma", "Thợ Săn Tiền Thưởng", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Cấu rỉa tầm trung xuất sắc đầu trận, làm chủ đường và bắt lẻ chủ lực ở bụi cỏ."],
  ["omen", "Omen", "Ám Quỷ Đao", "Top", "A", true, ["Đấu sĩ", "Đỡ đòn"], "fighter_splitpush", "Vua đẩy lẻ và khóa cứng một mục tiêu bằng chiêu cuối Sát Vực, cực khó bị gank lẻ."],
  ["biron", "Biron", "Quyền Thủ Vũ Trụ", "Top", "S", true, ["Đấu sĩ"], "fighter_sustain", "Đấu sĩ bùng nổ đầu và giữa trận với thanh năng lượng cường hóa chiêu, hồi phục và lá chắn dày."],
  ["charlotte", "Charlotte", "Nữ Kiếm Sĩ Gió", "Top", "S", true, ["Đấu sĩ"], "fighter_sustain", "Khắc chế tướng tốc đánh bằng nội tại giảm tốc đánh và chuỗi chiêu 3 tầng cực kỳ dẻo dai."],
  ["qi", "Qi", "Bánh Bao Quyền Pháp", "Top", "A", true, ["Đấu sĩ"], "fighter_sustain", "Ép góc địa hình cực mạnh bằng chiêu cuối Đẩy Lùi vào tường, hồi phục và sát thương tay đôi rất tốt."],
  ["veres", "Veres", "Quỷ Xích", "Top", "A", true, ["Đấu sĩ"], "fighter_sustain", "Càng đánh càng khỏe trong giao tranh đông người nhờ nội tại Huyết Xích hồi máu và miễn khống chế."],
  ["richter", "Richter", "Thợ Săn Ác Quỷ", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Biến hóa theo địa hình bụi/sông/đường, kiểm soát tầm nhìn và ám sát tuyến sau cực bén."],
  ["zuka", "Zuka", "Đại Sư Gấu Mèo", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Độ cơ động cực cao với 3 kỹ năng lướt, sốc sát thương chủ lực địch trong một nhịp chớp nhoáng."],
  ["airi", "Airi", "Ninja Rồng", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Sát thương chuẩn liên hoàn cuối trận với khả năng lướt đa hướng và chiêu cuối giảm sát thương."],
  ["yan", "Yan", "Thiên Tướng Cầm Bút", "Top", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_sustain", "Đột biến mạnh sau cấp 8 và 12, biến hóa chiêu thức cường hóa hồi máu và miễn khống chế."],
  ["lu-bo", "Lữ Bố", "Chiến Thần Vô Song", "Top", "B", false, ["Đấu sĩ"], "fighter_sustain", "Vua hồi phục trong trạng thái Chiến Thần, áp lực đẩy đường và solo tay đôi rất bền bỉ."],
  ["maloch", "Maloch", "Ma Vương Quản Ngục", "Top", "A", true, ["Đấu sĩ", "Đỡ đòn"], "fighter_tank", "Sát thương chuẩn diện rộng cực đau bằng Quỷ Kiếm và chiêu cuối Luyện Ngục mở giao tranh khủng."],
  ["allain", "Allain", "Kiếm Sĩ Hắc Ám", "Top", "B", false, ["Đấu sĩ"], "fighter_splitpush", "Tích song kiếm gây sát thương chuẩn/vật lý/phép hỗn hợp, bám dính mục tiêu mạnh với chiêu cuối."],
  ["kil-groth", "Kil'Groth", "Đồ Tể Đại Dương", "Top", "B", false, ["Đấu sĩ"], "fighter_splitpush", "Đẩy lẻ không ngừng nghỉ nhờ tốc đánh cao, hút máu mạnh và miễn khống chế 4 giây."],
  ["errol", "Errol", "Đồ Tể Cuồng Loạn", "Top", "B", false, ["Đấu sĩ"], "fighter_sustain", "Càng đánh càng hút máu điên cuồng, đột biến né sát thương và lao xuống diện rộng từ chiêu cuối."],
  ["volkath", "Volkath", "Chúa Tể Hắc Ám", "Top", "B", false, ["Đấu sĩ", "Sát thủ"], "fighter_assassin", "Miễn tử trong thời gian cưỡi ngựa Ma Quân, chuyên lao thẳng phá vỡ đội hình xạ thủ địch."],
  ["tachi", "Tachi", "Lãng Khách Rồng Đen", "Top", "A", true, ["Đấu sĩ", "Đỡ đòn"], "fighter_sustain", "Mở khóa phong ấn gây sát thương chuẩn và tạo lá chắn dày, rất lì lợm ở đường Tà Thần."],
  ["bijan", "Bijan", "Kỵ Sĩ Sa Mạc", "Top", "A", true, ["Đấu sĩ", "Đỡ đòn"], "fighter_tank", "Di chuyển toàn bản đồ bằng chiến thú Sa Mạc, chở đồng đội tạo những pha bắt lẻ bất ngờ."],
  ["skud", "Skud", "Cỗ Máy Hủy Diệt", "Top", "A", true, ["Đỡ đòn", "Đấu sĩ"], "fighter_tank", "Lượng máu khổng lồ và cú đấm nội tại cực đau, chống chịu tuyến trước lẫn đẩy trụ rất tốt."],
  ["superman", "Superman", "Người Đàn Ông Thép", "Top", "A", true, ["Đấu sĩ", "Đỡ đòn"], "fighter_tank", "Cơ động đảo cánh liên tục, đẩy lùi và xé nát đội hình địch bằng trạng thái phi hành."],
  ["arthur", "Arthur", "Hoàng Tử Bão Táp", "Top", "B", false, ["Đấu sĩ", "Đỡ đòn"], "fighter_tank", "Dễ làm quen, câm lặng và hất tung chắc chắn, phù hợp mở giao tranh và đè đường an toàn."],
  ["astrid", "Astrid", "Nữ Bá Tước", "Top", "B", false, ["Đấu sĩ"], "fighter_sustain", "Miễn thương hoàn toàn khi gồng chiêu cuối Cự Kiếm, tạo đột biến lật kèo giao tranh."],
  ["amily", "Amily", "Đặc Vụ Báo Thù", "Top", "B", false, ["Đấu sĩ"], "fighter_sustain", "Cộng thêm 50% sát thương khi trúng đơn mục tiêu, cực khỏe trong các kèo solo tay đôi."],
  ["wonder-woman", "Wonder Woman", "Chiến Binh Amazon", "Top", "B", false, ["Đấu sĩ", "Đỡ đòn"], "fighter_tank", "Dây thừng khống chế kéo mục tiêu và lá chắn diện rộng bảo vệ đồng đội trong combat."],
  ["roxie", "Roxie", "Cô Bé Chăn Cừu", "Top", "C", false, ["Đỡ đòn", "Pháp sư"], "fighter_ap", "Rải vệt lửa đốt máu đối thủ truy đuổi, kéo chết một chủ lực về bằng chiêu cuối Keo Lửa."],
  ["marja", "Marja", "Oán Hồn Phục Thù", "Top", "B", false, ["Pháp sư", "Đấu sĩ"], "fighter_ap", "Không tốn năng lượng, cấu rỉa hồi máu liên tục và bất tử rút lui bằng trạng thái Hồn Ma."],
  ["dextra", "Dextra", "Quỷ Cưa", "Top", "C", false, ["Đấu sĩ"], "fighter_sustain", "Biến mọi sát thương nhận vào thành máu hồi phục khi bật chiêu cuối Hiến Tế."],
  ["arduin", "Arduin", "Chiến Binh Bất Khuất", "Top", "B", false, ["Đỡ đòn", "Đấu sĩ"], "fighter_tank", "Hồi máu cực lì khi máu thấp, khống chế diện rộng và mở giao tranh chắc chắn bằng chiêu cuối."],
  ["taara", "Taara", "Búa Cuồng Bạo", "Top", "B", false, ["Đỡ đòn", "Đấu sĩ"], "fighter_tank", "Đỡ đòn hồi phục khủng khiếp ở cuối trận, ép góc tuyến sau địch rất khó chịu."],
  ["max", "Max", "Thần Đồng Cơ Giới", "Top", "C", false, ["Đỡ đòn", "Đấu sĩ"], "fighter_tank", "Chiêu cuối soi sáng toàn bản đồ và bay thẳng vào xạ thủ địch, phá hồi máu tự nhiên."],

  // === JUNGLE / ĐI RỪNG (23 tướng) ===
  ["murad", "Murad", "Lãng Khách Thời Không", "Jungle", "S", true, ["Sát thủ"], "assassin_burst_jgl", "Sát thủ cấu rỉa và dồn sát thương từ xa bằng Ảo Ảnh Trảm, độ an toàn cao nếu tích nội tại trên quái."],
  ["kriknak", "Kriknak", "Bọ Quái Vật", "Jungle", "S", true, ["Sát thủ"], "assassin_burst_jgl", "Sát thủ đi rừng sốc sát thương đơn mục tiêu cực nhanh, làm chủ nhịp độ đầu và giữa trận."],
  ["aoi", "Aoi", "Long Tộc Du Hiệp", "Jungle", "S", true, ["Sát thủ"], "assassin_burst_jgl", "Đu dây vượt địa hình linh hoạt bậc nhất, lao vào bắt xạ thủ và rút ra không thể ngăn cản."],
  ["keera", "Keera", "Sát Thủ Ma Ảnh", "Jungle", "S", true, ["Sát thủ", "Pháp sư"], "assassin_ap_jgl", "Sát thủ phép đi xuyên tường bằng chiêu cuối, dồn sát thương cực mạnh từ giữa trận."],
  ["paine", "Paine", "Ác Mộng Khúc Nhạc", "Jungle", "S", true, ["Sát thủ", "Pháp sư"], "assassin_ap_jgl", "Câm lặng và áp sát tầm siêu xa bằng chiêu cuối, ác mộng của mọi xạ thủ và pháp sư."],
  ["nakroth", "Nakroth", "Lưỡi Đao Phán Quyết", "Jungle", "A", true, ["Sát thủ"], "assassin_burst_jgl", "Sát thủ cơ động bậc nhất, chuyên cướp rừng, tách đẩy đường và đảo cánh liên tục."],
  ["butterfly", "Butterfly", "Nữ Sát Thủ", "Jungle", "A", true, ["Sát thủ"], "assassin_burst_jgl", "Sát thủ dọn giao tranh cực mạnh nhờ cơ chế làm mới hồi chiêu khi tham gia hạ gục."],
  ["billow", "Billow", "Huyết Lang Đi Rừng", "Jungle", "S", true, ["Sát thủ", "Đấu sĩ"], "assassin_burst_jgl", "Áp sát càn quét cực nhanh với khả năng miễn nhiễm và hất tung xé nát đội hình địch."],
  ["kaine", "Kaine", "Bóng Đêm Dơi Quỷ", "Jungle", "A", true, ["Sát thủ"], "assassin_burst_jgl", "Tàng hình chủ động rình rập bắt lẻ chủ lực địch, gây áp lực tâm lý mạnh toàn bản đồ."],
  ["ngo-khong", "Ngộ Không", "Tề Thiên Đại Thánh", "Jungle", "A", true, ["Sát thủ"], "assassin_crit_jgl", "Ông vua chí mạng cuối trận, tàng hình áp sát đập bốc hơi chủ lực địch trong chớp mắt."],
  ["enzo", "Enzo", "Án Phán Quyết", "Jungle", "A", true, ["Sát thủ"], "assassin_crit_jgl", "Quăng xích hất tung kẻ địch về phía đồng đội và dồn sát thương cực đau ở tầm trung."],
  ["sinestrea", "Sinestrea", "Huyết Ảnh", "Jungle", "B", false, ["Sát thủ"], "assassin_crit_jgl", "Tàng hình đứng yên và hoán đổi lượng máu bất ngờ bằng chiêu cuối Huyết Sát."],
  ["quillen", "Quillen", "Ám Sát Chi Vương", "Jungle", "C", false, ["Sát thủ"], "assassin_crit_jgl", "Chí mạng 100% khi đánh sau lưng mục tiêu, tàng hình rình rập bắt lẻ tuyến sau."],
  ["zephys", "Zephys", "Lãnh Chúa Bất Tử", "Jungle", "A", true, ["Đấu sĩ", "Sát thủ"], "fighter_jgl", "Sát thủ đấu sĩ cực lì nhờ nội tại giảm sát thương khi máu thấp, rất ổn định ở mọi mức rank."],
  ["rourke", "Rourke", "Lính Đánh Thuê", "Jungle", "B", false, ["Đấu sĩ", "Xạ thủ"], "fighter_jgl", "Miễn khống chế và tạo lá chắn dày khi bật chiêu cuối, bắn cực rát ở cự ly cận chiến."],
  ["trieu-van", "Triệu Vân", "Kỵ Sĩ Rồng", "Jungle", "B", false, ["Đấu sĩ"], "fighter_jgl", "Gây sát thương chuẩn liên hoàn sau chiêu cuối, giải khống chế và chạy cực nhanh."],
  ["zill", "Zill", "Ma Phong Ba", "Jungle", "B", false, ["Sát thủ", "Pháp sư"], "assassin_ap_jgl", "Không thể bị chọn làm mục tiêu khi xả chiêu cuối Phong Ba, dồn sát thương phép rất gắt."],
  ["d-arcy", "D'Arcy", "Pháp Sư Thời Không", "Jungle", "C", false, ["Pháp sư"], "assassin_ap_jgl", "Khóa không gian kéo địch về vị trí ban đầu, dồn sát thương phép diện rộng đột biến."],
  ["eland-orr", "Eland'orr", "Tinh Linh Mộng Mơ", "Jungle", "A", true, ["Xạ thủ"], "marksman_jgl", "Xạ thủ đi rừng cơ động biến ảo nhờ dấu ấn Bươm Bướm, cực mạnh về thả diều."],
  ["fennik", "Fennik", "Cáo Siêu Thanh", "Jungle", "A", true, ["Xạ thủ"], "marksman_jgl", "Tốc độ ăn mục tiêu lớn và phá trụ số một Liên Quân nhờ chiêu 1 Kíp Nổ."],
  ["lindis", "Lindis", "Bình Minh Tận Thế", "Jungle", "B", false, ["Xạ thủ"], "marksman_jgl", "Soi tầm nhìn bụi rậm cực tốt, tăng tốc chạy trong bụi giúp kiểm soát bản đồ mượt mà."],
  ["slimz", "Slimz", "Thỏ Tài Phiệt", "Jungle", "A", true, ["Xạ thủ"], "marksman_jgl", "Cú phóng lao choáng xa tạo đột biến và nguồn sát thương % máu cực khủng cuối trận."],
  ["bright", "Bright", "Ánh Sáng Tinh Tú", "Jungle", "A", true, ["Xạ thủ", "Sát thủ"], "marksman_jgl", "Vừa đánh xa vừa cận chiến linh hoạt, miễn tử ngắn hạn trong chiêu cuối giúp lật kèo 1v3."],

  // === MID / ĐƯỜNG GIỮA (24 tướng) ===
  ["krixi", "Krixi", "Tinh Linh Thiên Nhiên", "Mid", "S", true, ["Pháp sư"], "mage_burst", "Pháp sư dễ tiếp cận nhưng cực kỳ hiệu quả, dọn lính nhanh, khống chế diện rộng và dồn sát thương mạnh."],
  ["tulen", "Tulen", "Hoàng Tử Lôi Quang", "Mid", "S", true, ["Pháp sư", "Sát thủ"], "mage_roam", "Pháp sư sát thủ cơ động, tích nội tại Lôi Điểu đè đường giữa và kết liễu mục tiêu thấp máu."],
  ["yue", "Yue", "Ngọc Kiếm Công Chúa", "Mid", "S", true, ["Pháp sư"], "mage_burst", "Cấu rỉa tầm siêu xa bằng chiêu thức cắt chéo, rút bay máu chủ lực địch ngay từ giữa trận."],
  ["iggy", "Iggy", "Bá Tước Hỏa Ngục", "Mid", "S", true, ["Pháp sư"], "mage_burst", "Cấu rỉa liên tục không tốn năng lượng, chiêu cuối pháo lửa diện rộng tầm siêu xa."],
  ["zata", "Zata", "Thiên Dực Sứ", "Mid", "A", true, ["Pháp sư", "Sát thủ"], "mage_roam", "Không thể bị chọn làm mục tiêu khi bay đủ 5 nhịp chiêu cuối, chuyên băng trụ sốc xạ thủ."],
  ["lauriel", "Lauriel", "Đại Thiên Sứ", "Mid", "A", true, ["Pháp sư"], "mage_sustain", "Chuyên trị đội hình đấu sĩ/đỡ đòn bằng sát thương chuẩn liên tục và né chiêu trong Phán Xét."],
  ["raz", "Raz", "Quyền Vương", "Mid", "A", true, ["Pháp sư", "Sát thủ"], "mage_roam", "Cấu rỉa tầm xa với Cú Đấm Chân Không và đá combo sốc sát thương cực nhanh từ bụi cỏ."],
  ["liliana", "Liliana", "Cửu Vỹ Hồ Ly", "Mid", "A", true, ["Pháp sư", "Sát thủ"], "mage_roam", "Đa năng giữa dạng người cấu rỉa tầm xa và dạng cáo cơ động kết liễu cuối trận."],
  ["lorion", "Lorion", "Hắc Ám Pháp Vương", "Mid", "A", true, ["Pháp sư"], "mage_sustain", "Khống chế diện rộng và hồi phục tốt nhờ Quả Cầu Hắc Ám, rất mạnh trong giao tranh tổng."],
  ["dieu-thuyen", "Điêu Thuyền", "Tuyệt Sắc Giai Nhân", "Mid", "A", true, ["Pháp sư"], "mage_control", "Lớp giáp băng nội tại bảo vệ bản thân, đóng băng cứng và chiêu cuối bão tuyết diện rộng."],
  ["natalya", "Natalya", "Quỷ Nhãn Ma Đế", "Mid", "B", false, ["Pháp sư"], "mage_burst", "Dọn lính nhanh số 1 đầu game và dồn sát thương phép cực lớn bằng tia sáng tử thần."],
  ["veera", "Veera", "Nữ Hoàng Bóng Đêm", "Mid", "B", false, ["Pháp sư"], "mage_burst", "Bắt lẻ không trượt phát nào bằng Hôn Gió, nỗi ám ảnh của sát thủ thiếu kháng phép."],
  ["aleister", "Aleister", "Ác Thần Lừa Lọc", "Mid", "A", true, ["Pháp sư"], "mage_control", "Khắc tinh tuyệt đối của tướng cơ động nhờ chiêu cuối Ngục Tù Vĩnh Hằng không thể giải."],
  ["ilumia", "Ilumia", "Nữ Thần Ánh Sáng", "Mid", "B", false, ["Pháp sư"], "mage_control", "Soi tầm nhìn và làm choáng toàn bản đồ bằng chiêu cuối Thần Trận hỗ trợ giao tranh từ xa."],
  ["dirak", "Dirak", "Pháp Sư Tinh Hệ", "Mid", "B", false, ["Pháp sư"], "mage_control", "Chặn toàn bộ đạn đạo tầm xa bằng Lô Cốt Tử Quang, bảo kê trụ nhà cực kỳ vững chắc."],
  ["kahlii", "Kahlii", "Nữ Thần Sông Hằng", "Mid", "C", false, ["Pháp sư"], "mage_burst", "Thủ trụ và cấu rỉa tầm xa siêu khó chịu bằng mưa kiếm từ Binh Đoàn Linh Hồn."],
  ["ignis", "Ignis", "Hỏa Thuật Sư", "Mid", "B", false, ["Pháp sư"], "mage_sustain", "Xả chiêu liên hoàn và làm choáng liên tục khi kích nổ dấu ấn Hỏa Hồn."],
  ["jinna", "Jinna", "Thiền Sư Bất Tử", "Mid", "C", false, ["Pháp sư"], "mage_sustain", "Lao thẳng giữa đội hình địch xả chiêu cuối Kết Giới Xá Lợi với lượng miễn thương cao."],
  ["mganga", "Mganga", "Độc Sư", "Mid", "C", false, ["Pháp sư"], "mage_sustain", "Vừa đốt độc vừa hồi máu cho đồng đội, cực mạnh trong các pha giao tranh kéo dài."],
  ["azzen-ka", "Azzen'Ka", "U Hồn Sa Mạc", "Mid", "C", false, ["Pháp sư"], "mage_control", "Hóa đá diện rộng làm rối loạn đội hình đối phương khi giao tranh trong địa hình hẹp."],
  ["ishar", "Ishar", "Cô Bé Phù Thủy", "Mid", "C", false, ["Pháp sư"], "mage_control", "Cùng thú cưng Tí Nị đẩy đường nhanh, kiểm soát bụi và nhốt địch trong lồng."],
  ["bonnie", "Bonnie", "Cô Bé Bộc Phá", "Mid", "A", true, ["Pháp sư"], "mage_control", "Khống chế trói chân cực khó chịu và gom mục tiêu bằng chiêu cuối Thỏ Bộc Phá."],
  ["the-flash", "The Flash", "Tia Chớp", "Mid", "C", false, ["Pháp sư", "Sát thủ"], "mage_roam", "Cấu rỉa chớp nhoáng lướt vào rồi quay về chỗ cũ an toàn, khó bị bắt lẻ."],
  ["heino", "Heino", "Chủ Nhân Số Mệnh", "Mid", "S", true, ["Pháp sư", "Đấu sĩ"], "mage_roam", "Pháp sư linh hoạt chuyển đổi cận chiến/đánh xa, có thể quay ngược thời gian hồi máu và phục hồi trụ."],

  // === ADC / XẠ THỦ (16 tướng) ===
  ["hayate", "Hayate", "Bóng Ma Thủ Lĩnh", "ADC", "S", true, ["Xạ thủ", "Sát thủ"], "adc_true_dmg", "Xạ thủ cơ động cao gây sát thương chuẩn diện rộng, khắc chế mạnh các đội hình nhiều đỡ đòn."],
  ["violet", "Violet", "Tay Súng Cừ Khôi", "ADC", "S", true, ["Xạ thủ"], "adc_crit", "Sát thương tầm xa đột biến với Đạn Xuyên Thấu, mạnh dần và rất nguy hiểm khi đủ đồ chí mạng."],
  ["stuart", "Stuart", "Chúa Hề Tàn Độc", "ADC", "S", true, ["Xạ thủ"], "adc_poke", "Miễn nhiễm sát thương vật lý khi bật chiêu 2, dồn sát thương đầu-giữa trận cực kỳ bá đạo."],
  ["valhein", "Valhein", "Thợ Săn Ác Quỷ", "ADC", "A", true, ["Xạ thủ"], "adc_magic", "Xạ thủ đè đường cực mạnh giai đoạn đầu nhờ tốc đánh nhanh và khả năng làm choáng ổn định."],
  ["capheny", "Capheny", "Xạ Thủ Cơ Giới", "ADC", "A", true, ["Xạ thủ"], "adc_crit", "Vừa di chuyển vừa bắn mượt mà với đại liên và đổi sang đại bác chí mạng tầm xa."],
  ["laville", "Laville", "Tay Súng Ánh Sáng", "ADC", "A", true, ["Xạ thủ"], "adc_crit", "Bắn 3 mục tiêu cùng lúc cực khỏe cuối trận, có lá chắn chặn chiêu và đạn choáng toàn bản đồ."],
  ["teeri", "Teeri", "Vũ Công Luân Đao", "ADC", "A", true, ["Xạ thủ"], "adc_crit", "Phi tiêu xuyên thấu nhiều mục tiêu liên tục và chiêu cuối cắt toàn bản đồ cực đau."],
  ["erin", "Erin", "Công Chúa Tiên Diệp", "ADC", "A", true, ["Xạ thủ", "Pháp sư"], "adc_magic", "Xạ thủ sát thương phép linh hoạt vừa bắn vừa di chuyển, khắc chế các đỡ đòn thiếu kháng phép."],
  ["elsu", "Elsu", "Vệ Binh Thảo Nguyên", "ADC", "B", false, ["Xạ thủ", "Sát thủ"], "adc_poke", "Xạ thủ bắn tỉa tầm siêu xa kết hợp tầm nhìn từ Ưng Trạm, ép máu chủ lực trước giao tranh."],
  ["tel-annas", "Tel'Annas", "Nữ Vương Tinh Linh", "ADC", "B", false, ["Xạ thủ"], "adc_crit", "Tầm bắn xa vượt trội khi kích hoạt Ưng Nhãn, sát thương hỗn hợp rất mạnh cuối game."],
  ["thorne", "Thorne", "Chàng Trai Ma Đạn", "ADC", "B", false, ["Xạ thủ"], "adc_crit", "Phối hợp 3 loại đạn linh hoạt (tím sát thương chuẩn, vàng làm choáng, xanh bắn lan) theo tình huống."],
  ["celica", "Celica", "Pháo Thủ Tinh Nghịch", "ADC", "B", false, ["Xạ thủ"], "adc_crit", "Đóng cọc pháo tầm siêu xa thủ trụ và ép công trình cực kỳ khó chịu cuối trận."],
  ["wisp", "Wisp", "Cô Bé Pháo Kích", "ADC", "C", false, ["Xạ thủ"], "adc_crit", "Pháo kích diện rộng gây chí mạng cực mạnh trong giao tranh hang Rồng và đường hẹp."],
  ["moren", "Moren", "Lão Kĩ Sư", "ADC", "C", false, ["Xạ thủ"], "adc_crit", "Càng bắn càng tăng giáp/kháng phép và hút máu, siêu xạ thủ khó giết ở cuối trận."],
  ["yorn", "Yorn", "Mũi Tên Mặt Trời", "ADC", "C", false, ["Xạ thủ"], "adc_true_dmg", "Chủ lực cuối trận có sát thương chuẩn cực khủng khi đứng bắn yên, đòi hỏi bảo kê chặt."],
  ["bolt-baron", "Bolt Baron", "Lãnh Chúa Sấm Sét", "ADC", "A", true, ["Đấu sĩ", "Pháp sư"], "mage_sustain", "Càn lướt linh hoạt với nội tại tia sét và sát thương duy trì mạnh trong giao tranh tổng."],

  // === SUPPORT / TRỢ THỦ (23 tướng) ===
  ["annette", "Annette", "Làn Gió Hồi Sinh", "Support", "S", true, ["Trợ thủ", "Pháp sư"], "sup_enchanter", "Trợ thủ bảo kê toàn diện, cắt giao tranh bằng Mắt Bão và hồi phục bền bỉ cho tuyến sau."],
  ["aya", "Aya", "Ca Sĩ Tinh Linh", "Support", "S", true, ["Trợ thủ"], "sup_enchanter", "Nhập vào chủ lực tạo lớp lá chắn khổng lồ và biến đối thủ thành thú bông vô hại."],
  ["dolia", "Dolia", "Nàng Tiên Cá", "Support", "S", true, ["Trợ thủ"], "sup_enchanter", "Hồi phục liên tục và làm mới ngay chiêu cuối cho đồng đội, tạo chuỗi combo không tưởng."],
  ["ming", "Ming", "Thần Toán Mệnh", "Support", "A", true, ["Trợ thủ"], "sup_enchanter", "Kết nối sợi dây tăng mạnh sát thương hoặc giáp/kháng phép cho chủ lực gánh đội."],
  ["helen", "Helen", "Tinh Linh Rừng Sâu", "Support", "A", true, ["Trợ thủ"], "sup_enchanter", "Hồi máu liên tục bậc nhất Liên Quân, biến đồng đội thành những cỗ máy không thể hạ gục."],
  ["rouie", "Rouie", "Thần Sứ Ánh Sáng", "Support", "A", true, ["Trợ thủ"], "sup_enchanter", "Đưa cả đội về tế đàn hồi máu tức thì rồi quay lại giao tranh bằng Thần Môn."],
  ["zip", "Zip", "Quái Vật Ham Ăn", "Support", "S", true, ["Trợ thủ", "Đỡ đòn"], "sup_tank", "Nuốt trọn đồng đội giải cứu mọi tình huống nguy hiểm và lăn càn quét ép góc cực dị."],
  ["krizzix", "Krizzix", "Tắc Kè Hoa", "Support", "A", true, ["Trợ thủ", "Đỡ đòn"], "sup_roam_tank", "Tàng hình toàn đội mở những pha úp sọt bất ngờ không thể phòng bị ở giữa trận."],
  ["baldum", "Baldum", "Nhân Mã Sơn Thần", "Support", "S", true, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Cực trâu trước sát thương vật lý, hất tung và giam địa lao cắt đứt đội hình địch."],
  ["thane", "Thane", "Vị Vua Bảo Hộ", "Support", "A", true, ["Trợ thủ", "Đỡ đòn"], "sup_tank", "Đỡ đòn cổ điển cực trâu bò, đẩy lùi và hất tung mở giao tranh hoặc bảo kê chắc chắn."],
  ["lumburr", "Lumburr", "Người Đá Khổng Lồ", "Support", "A", true, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Chiêu cuối Long Trời Lở Đất hất tung diện rộng và nội tại cộng giáp cho đồng đội đứng gần."],
  ["y-bneth", "Y'bneth", "Thần Rừng", "Support", "A", true, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Vỗ tay gom kẻ địch lại một điểm và mở vùng hồi máu/làm chậm khổng lồ bằng chiêu cuối."],
  ["arum", "Arum", "Nữ Thần Mãnh Thú", "Support", "A", true, ["Trợ thủ", "Đỡ đòn"], "sup_tank", "Khắc tinh của sát thủ lao vào nhờ chiêu cuối Thú Khốn không thể giải khống chế."],
  ["toro", "Toro", "Ngưu Ma Vương", "Support", "A", true, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Miễn khống chế liên tục khi dùng chiêu, bức tường sống chắn đạn cực lì lợm."],
  ["mina", "Mina", "Nữ Hoàng Lưỡi Hái", "Support", "A", true, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Khắc chế cực mạnh xạ thủ tốc đánh bằng nội tại xoay lưỡi hái sát thương chuẩn và khiêu khích."],
  ["cresht", "Cresht", "Chiến Binh Thủy Tề", "Support", "B", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Hóa Thủy Thần nhận lớp giáp ảo khổng lồ và hất văng đội hình địch dẹp đường cho chủ lực."],
  ["teemee", "TeeMee", "Cặp Đôi Siêu Quậy", "Support", "B", false, ["Trợ thủ", "Đỡ đòn"], "sup_tank", "Cộng thêm vàng cho đồng đội đứng gần và hồi sinh 2 người cùng lúc bằng chiêu cuối."],
  ["xeniel", "Xeniel", "Thiên Sứ Hộ Mệnh", "Support", "B", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Bay đến đồng minh bất kỳ trên bản đồ để hồi máu, tạo giáp và miễn thương diện rộng."],
  ["chaugnar", "Chaugnar", "Sứ Giả Hư Không", "Support", "B", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Khắc tinh của mọi đội hình nhiều khống chế nhờ chiêu cuối giải hiệu ứng cho cả đội."],
  ["alice", "Alice", "Tiểu Tiên Nữ", "Support", "B", false, ["Trợ thủ"], "sup_enchanter", "Khống chế diện rộng và câm lặng khó chịu với Dòng Chảy Thời Không, tăng tốc cho cả đội."],
  ["sephera", "Sephera", "Thủy Thần", "Support", "B", false, ["Trợ thủ", "Pháp sư"], "sup_mage", "Cấu rỉa máu, hồi phục nhẹ và né sát thương hoàn toàn trong khoảnh khắc của chiêu cuối."],
  ["gildur", "Gildur", "Vua Hoàng Kim", "Support", "B", false, ["Pháp sư", "Đỡ đòn"], "sup_mage", "Bắn vàng làm choáng tầm xa cực rát và giữ chân cả đội địch trong chiêu cuối Vương Quốc Vàng."],
  ["grakk", "Grakk", "Kẻ Nuốt Chửng", "Support", "C", false, ["Trợ thủ", "Đỡ đòn"], "sup_roam_tank", "Mở giao tranh đột biến bằng cú kéo Xích Ma Quái, gây áp lực tâm lý mạnh đầu trận."],
  ["omega", "Omega", "Cỗ Máy Khai Khoáng", "Support", "B", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Chuyên trị phá công trình bằng bộ chiêu làm choáng trụ và mở giao tranh cực nhanh."],
  ["wiro", "Wiro", "Chiến Thần Hỗn Độn", "Support", "C", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Nội tại bất tử hồi sinh khi được đồng đội dẫm dấu ấn, mở giao tranh cực kỳ lì lợm."],
  ["ata", "Ata", "Thuyền Trưởng Khổng Lồ", "Support", "B", false, ["Đỡ đòn", "Trợ thủ"], "sup_tank", "Chặn lối rút lui của kẻ địch bằng con tàu ma và hồi phục mạnh từ thanh máu xám."],
];

// ============================================================
// 5. GHI ĐÈ BUILD/PHÙ HIỆU/MẸO RIÊNG CHO CÁC TƯỚNG TIÊU BIỂU
// ============================================================
const OVERRIDES = {
  murad: {
    builds: [
      { id: "murad-damage", name: "Build sát thương", items: ["kiem-truy-hon", "giay-du-muc", "thuong-longinus", "kiem-muramasa", "nanh-fenrir", "giap-ho-menh"], why: "Tối ưu lượng xuyên giáp và sát thương bùng nổ cho mỗi lần lướt vào tung Ảo Ảnh Trảm. Giáp Hộ Mệnh cuối trận giúp Murad tự tin băng trụ." },
      { id: "murad-bruiser", name: "Build bán chống chịu", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "ao-choang-bang-gia", "kiem-muramasa", "liem-doat-menh"], why: "Phù hợp khi đối thủ có nhiều khống chế cứng hoặc sát thủ bám đuổi mạnh. Áo Choàng Băng Giá cùng Liềm Đoạt Mệnh giúp quay về bóng an toàn." },
      { id: "murad-early", name: "Build áp lực sớm", items: ["kiem-truy-hon", "giay-du-muc", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "giap-ho-menh"], why: "Đẩy nhanh nhịp ép rừng và bắt lẻ xạ thủ/pháp sư giữa trận nhờ xuyên giáp cố định từ Thương Xuyên Phá." },
    ],
    runePage: { mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"], why: "Ma Chú kích nổ thêm sát thương chuẩn nhịp khi Murad lướt chiêu 1 và thả Ảo Ảnh Trảm. Quả Cầu Băng Sương cứu mạng khi bị phục kích ở bóng." },
    tips: [
      "Luôn để lại 1 bãi quái rừng hoặc lính gần giao tranh để tích nội tại trước khi lao vào.",
      "Đặt bóng chiêu 1 ở bụi cỏ an toàn để đối thủ không thể đoán vị trí quay về.",
      "Sử dụng chiêu 2 đúng lúc để né hiệu ứng khống chế và trừ giáp mục tiêu trước chiêu cuối.",
      "Tận dụng thời điểm đối thủ gom nhóm giữ trụ để cấu rỉa liên tục bằng Ảo Ảnh Trảm.",
    ],
  },
  florentino: {
    builds: [
      { id: "florentino-core", name: "Build đấu sĩ chuẩn", items: ["giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "thuong-khung-kiem", "huan-chuong-troy", "giap-ho-menh"], why: "Cân bằng giữa sát thương chuẩn từ chuỗi nhặt hoa và độ bền bỉ để sống sót giữa đội hình địch. Thương Khung Kiếm giúp miễn khống chế nhẹ khi lao vào." },
      { id: "florentino-damage", name: "Build sát thương", items: ["giay-kien-cuong", "thuong-xuyen-pha", "phuc-hop-kiem", "nanh-fenrir", "liem-doat-menh", "giap-ho-menh"], why: "Dùng khi bạn tự tin làm chủ kỹ năng nhặt hoa và muốn áp đảo đường trên ngay từ phút đầu. Nanh Fenrir biến mỗi combo thành án tử." },
      { id: "florentino-tank", name: "Build chống chịu", items: ["giay-ho-ve", "thuong-longinus", "ao-choang-bang-gia", "giap-gaia", "khien-that-truyen", "giap-ho-menh"], why: "Hiệu quả trước đội hình địch nhiều xạ thủ và sát thương duy trì. Đủ khả năng câu thời gian tuyến trước trong khi vẫn đe dọa chủ lực." },
    ],
    runePage: { mainBranch: "Vực Hỗn Mang", keystone: "dau-khi", main: ["du-anh", "cuong-cong"], secondary: ["sinh-ton", "bom-mau", "qua-cau-bang-suong-rune"], why: "Đấu Khí và Bơm Máu tối ưu khả năng hồi phục điên cuồng trong các pha 1v2 khi Florentino nhặt hoa liên hoàn." },
    tips: [
      "Chọn mục tiêu tối ưu cho chiêu cuối để giảm sát thương từ những tướng địch còn lại.",
      "Tập trung di chuyển đón hoa theo hình vòng cung thay vì chạy thẳng dễ bị định hướng chiêu.",
      "Giữ chiêu 1 trúng mục tiêu đơn để tạo áp lực ngay từ cấp 2 ở đường Tà Thần.",
      "Ở giao tranh tổng hãy cắt ngang góc hẹp, tránh lao thẳng vào vùng khống chế cứng.",
    ],
  },
  hayate: {
    builds: [
      { id: "hayate-core", name: "Build sát thương chuẩn", items: ["giay-du-muc", "vuot-hung-tan", "song-dao-bao-tap", "thanh-kiem", "ao-choang-bang-gia", "giap-ho-menh"], why: "Nhanh chóng chạm mốc 150% tốc đánh để phóng tối đa phi tiêu chiêu 1 và chiêu cuối. Áo Choàng Băng Giá giữ an toàn khi xoay chiêu." },
      { id: "hayate-safe", name: "Build an toàn chống sốc", items: ["giay-kien-cuong", "song-dao-bao-tap", "vuot-hung-tan", "huan-chuong-troy", "cung-ta-ma", "liem-doat-menh"], why: "Lựa chọn lý tưởng khi đối phương có sát thủ dồn sát thương phép hoặc khống chế dày đặc. Cung Tà Ma tạo hút máu đột biến." },
    ],
    runePage: { mainBranch: "Thành Khởi Nguyên", keystone: "luyen-kim", main: ["mat-ngu", "tho-san"], secondary: ["tuong-phan", "xuyen-tam", "du-anh"], why: "Luyện Kim đẩy nhanh tốc độ lên trang bị tốc đánh lõi. Mật Ngữ rút ngắn hồi Thanh Tẩy hoặc Tốc Biến để xoay chiêu cuối mượt mà." },
    tips: [
      "Luôn tích đủ nội tại sát thương chuẩn lên tuyến trước trước khi dùng chiêu 1 cấu rỉa.",
      "Đợi các kỹ năng khống chế cứng của đối thủ đã tung ra mới lướt chiêu cuối vào giữa đội hình.",
      "Tận dụng nội tại phát hiện kẻ địch trong bụi cỏ xung quanh để tránh bị úp sọt.",
      "Ưu tiên giữ chiêu 2 để né chiêu định hướng và thả diều thay vì lướt lên quá sâu.",
    ],
  },
  krixi: {
    builds: [
      { id: "krixi-burst", name: "Build sát thương", items: ["giay-phu-thuy", "truong-bung-no", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong", "sach-thanh"], why: "Combo cấu rỉa tầm xa cực đau nhờ Trượng Bùng Nổ và Vương Miện Hecate. Quả Cầu Băng Sương giữ mạng khi Krixi bật chiêu cuối lao vào." },
      { id: "krixi-antiheal", name: "Build khắc chế hồi máu", items: ["giay-kien-cuong", "mat-na-berith", "sach-truy-hon", "vuong-mien-hecate", "truong-hon-mang", "qua-cau-bang-suong"], why: "Đáp ứng nhanh khi đội hình địch có nhiều tướng hồi phục như Helen, Veres hay Florentino. Mặt Nạ Berith cộng thêm giáp và đốt máu." },
    ],
    runePage: { mainBranch: "Tháp Quang Minh", keystone: "than-quang", main: ["sung-man", "xuyen-tam"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "mat-ngu"], why: "Thần Quang gia tăng lượng sát thương cấu rỉa từ chiêu 1 và dễ kích hoạt khi hất tung trúng nhiều mục tiêu. Mật Ngữ hỗ trợ combo Tốc Biến + chiêu 2." },
    tips: [
      "Dọn nhanh đợt lính giữa bằng chiêu 1 rồi đảo ngay ra sông kiểm soát tầm nhìn.",
      "Giữ chiêu 2 để bảo kê bản thân hoặc bắt chết sát thủ địch vừa lao vào.",
      "Kết hợp Tốc Biến + chiêu 2 + chiêu cuối khi địch đứng cụm ở bụi mục tiêu.",
      "Không nên đi lẻ qua sông khi chưa thấy vị trí rừng đối phương trên bản đồ nhỏ.",
    ],
  },
  annette: {
    builds: [
      { id: "annette-support", name: "Build bảo kê chuẩn", items: ["thuy-trieu-than-khien", "giay-thuat-si", "mat-na-berith", "sach-truy-hon", "huan-chuong-troy", "giap-ho-menh"], why: "Cung cấp khả năng hồi chiêu tối đa, cấu rỉa máu và giảm hồi phục cho đội. Huân Chương Troy giúp Annette an toàn khi đi soi bụi." },
      { id: "annette-tank", name: "Build chống chịu", items: ["dai-dia-mo-troi", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "nham-thuan", "giap-ho-menh"], why: "Dành cho trận đấu đội hình thiếu chống chịu và địch nhiều khống chế. Đại Địa Mở Trói giúp giải hiệu ứng tức thì cho xạ thủ." },
    ],
    runePage: { mainBranch: "Rừng Nguyên Sinh", keystone: "du-hiep", main: ["canh-gac", "bom-mau"], secondary: ["sung-man", "thanh-chau", "mat-ngu"], why: "Cường hóa hồi máu/lá chắn cùng khả năng giảm hồi chiêu nhanh giúp Annette tung chiêu bảo kê liên tục trong giao tranh dài." },
    tips: [
      "Canh chiêu 2 ném chuẩn để kéo và làm choáng hai kẻ địch cạnh nhau ở đường.",
      "Giữ chiêu cuối Mắt Bão để đẩy văng sát thủ địch đang lao vào xạ thủ đội nhà.",
      "Dùng chiêu 1 soi bụi từ xa trước khi đồng đội tiến vào khu vực Rồng hay Caesar.",
      "Đứng hơi lùi về sau tuyến trước để liên tục tích cộng dồn hồi máu cho chủ lực.",
    ],
  },
  aoi: {
    builds: [
      { id: "aoi-burst", name: "Build sát thương xuyên giáp", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "phuc-hop-kiem", "nanh-fenrir", "giap-ho-menh"], why: "Tận dụng lượng xuyên giáp và nội tại Phức Hợp Kiếm sau mỗi lần đu dây bổ xuống. Giáp Hộ Mệnh giúp Aoi tự tin lao vào bắt xạ thủ cuối game." },
      { id: "aoi-tank", name: "Build bán tank cơ động", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-longinus", "thuong-khung-kiem", "huan-chuong-troy", "liem-doat-menh"], why: "Tăng độ an toàn khi đội địch sở hữu Aleister, Arum hoặc nhiều sát thương phép dồn thẳng vào điểm đáp." },
    ],
    runePage: { mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["qua-cau-bang-suong-rune", "tho-san", "tuong-phan"], why: "Ma Chú kích nổ thêm sát thương chuẩn nhịp mỗi lần Aoi đáp dây và tung chiêu cuối rút lui." },
    tips: [
      "Luôn tận dụng các bức tường quanh sông để bay xa và gây bất ngờ từ góc khuất.",
      "Giữ lại chiêu cuối Long Diệt để vừa kết liễu mục tiêu vừa bay ngược ra an toàn.",
      "Tập trung ép rừng đối phương ngay khi Aoi đạt cấp 4 để lăn cầu tuyết sớm.",
      "Tránh đu dây thẳng vào vùng có Aleister hoặc Arum khi họ còn giữ chiêu cuối.",
    ],
  },
  dolia: {
    builds: [
      { id: "dolia-core", name: "Build bảo kê hồi chiêu", items: ["thuy-trieu-than-khien", "giay-thuat-si", "day-chuyen-luc-bao", "mat-na-berith", "sach-truy-hon", "giap-ho-menh"], why: "Tối đa giảm hồi chiêu và hồi năng lượng để Dolia liên tục tạo vùng nước hồi máu và làm mới chiêu cuối cho đồng đội." },
      { id: "dolia-cleanse", name: "Build giải khống chế tanky", items: ["dai-dia-mo-troi", "giay-kien-cuong", "khien-that-truyen", "giap-gaia", "huan-chuong-troy", "giap-ho-menh"], why: "An toàn hơn trước các sát thủ dồn sát thương, đảm bảo Dolia luôn sống đủ lâu để kích hoạt chiêu cuối đúng thời điểm." },
    ],
    runePage: { mainBranch: "Rừng Nguyên Sinh", keystone: "du-hiep", main: ["canh-gac", "bom-mau"], secondary: ["sung-man", "thanh-chau", "mat-ngu"], why: "Cường hóa tối đa khả năng hồi phục và giảm hồi chiêu giúp Dolia đồng hành hiệu quả cùng các tướng có chiêu cuối mạnh." },
    tips: [
      "Kết nối chiêu cuối ưu tiên cho đồng đội sở hữu chiêu cuối tạo đột biến (Heino, Maloch, Zata, Krixi).",
      "Đứng trong vũng nước chiêu 2 để tối ưu hồi phục cho cả bản thân lẫn xạ thủ.",
      "Phối hợp chiêu 1 trong giao tranh để tạo sóng đẩy lùi cắt nhịp lao vào của địch.",
      "Chú ý giao tiếp sớm trước khi bật Thiên Thanh để đồng đội sẵn sàng xả double ulti.",
    ],
  },
  "ngo-khong": {
    builds: [
      { id: "wk-core", name: "Build chí mạng one-shot", items: ["kiem-truy-hon", "giay-du-muc", "thanh-kiem", "song-dao-bao-tap", "kiem-muramasa", "liem-doat-menh"], why: "Chí mạng bùng nổ giúp Ngộ Không đập bốc hơi chủ lực địch trong 2 gậy. Liềm Đoạt Mệnh giữ mạng để rút lui hoặc đập thêm cú kết liễu." },
      { id: "wk-early", name: "Build gank sớm xuyên giáp", items: ["kiem-truy-hon", "giay-kien-cuong", "thuong-xuyen-pha", "thanh-kiem", "phuc-hop-kiem", "giap-ho-menh"], why: "Tăng độ ổn định ở giai đoạn đầu-giữa trận khi Ngộ Không chưa đủ nhiều đồ chí mạng." },
    ],
    runePage: { mainBranch: "Vực Hỗn Mang", keystone: "ma-chu", main: ["du-anh", "cuong-cong"], secondary: ["bi-quyet", "tuong-phan", "tho-san"], why: "Bí Quyết cộng thêm tỷ lệ chí mạng cực quý giá ngay từ cấp độ thấp giúp Ngộ Không có những pha chí mạng sớm bất ngờ." },
    tips: [
      "Đầu trận tập trung farm lên Thánh Kiếm và Song Đao Bão Táp thay vì lao vào giao tranh quá sớm.",
      "Kích hoạt chiêu 1/2 ẩn thân trước khi tiếp cận để né tầm nhìn và kỹ năng định hướng.",
      "Xen kẽ đòn đánh thường sau mỗi chiêu để tối ưu nội tại đập gậy xuyên giáp.",
      "Tránh đánh trực diện vào tướng có mắt soi tàng hình hoặc khi địch đã kích hoạt Ma Nhãn.",
    ],
  },
};

// ============================================================
// 6. TẠO DỮ LIỆU ĐẦU RA & KIỂM TRA TOÀN VẸN
// ============================================================
const itemSet = new Set(ITEMS.map((i) => i.id));
const runeSet = new Set(RUNES.map((r) => r.id));
const runeMap = new Map(RUNES.map((r) => [r.id, r]));

if (itemSet.size !== ITEMS.length) throw new Error("Duplicate item ID detected!");
if (runeSet.size !== RUNES.length) throw new Error("Duplicate rune ID detected!");

const seenChampIds = new Set();
const champions = ROSTER.map(
  ([id, name, title, role, tier, meta, tags, archetypeKey, playstyle]) => {
    if (seenChampIds.has(id)) throw new Error(`Duplicate champion ID: ${id}`);
    seenChampIds.add(id);

    const arch = ARCHETYPES[archetypeKey];
    if (!arch) throw new Error(`Unknown archetype: ${archetypeKey}`);

    const override = OVERRIDES[id];
    const builds = override?.builds ?? arch.builds(name);
    const runePage = override?.runePage ?? arch.runePage(name);
    const tips = override?.tips ?? arch.tips(name);

    // Validate builds
    if (builds.length < 2) throw new Error(`${id} must have >= 2 builds`);
    for (const b of builds) {
      if (b.items.length !== 6) {
        throw new Error(`${id}/${b.id} has ${b.items.length} items (expected 6)`);
      }
      for (const itemId of b.items) {
        if (!itemSet.has(itemId)) {
          throw new Error(`${id}/${b.id} references unknown item: ${itemId}`);
        }
      }
    }

    // Validate runePage
    const ks = runeMap.get(runePage.keystone);
    if (!ks || ks.tier !== "keystone") {
      throw new Error(`${id} has invalid keystone: ${runePage.keystone}`);
    }
    if (ks.branch !== runePage.mainBranch) {
      throw new Error(`${id} keystone ${ks.id} branch mismatch (${ks.branch} != ${runePage.mainBranch})`);
    }
    for (const rId of runePage.main) {
      const r = runeMap.get(rId);
      if (!r || r.tier !== "minor" || r.branch !== runePage.mainBranch) {
        throw new Error(`${id} has invalid main minor rune: ${rId}`);
      }
    }
    if (runePage.secondary.length !== 3) {
      throw new Error(`${id} secondary runes must be length 3`);
    }
    for (const rId of runePage.secondary) {
      const r = runeMap.get(rId);
      if (!r || r.tier !== "minor") {
        throw new Error(`${id} has invalid secondary rune: ${rId}`);
      }
    }

    return {
      id,
      name,
      title,
      role,
      tier,
      thumb: `/champions/thumb/${id}.svg`,
      splash: `/champions/splash/${id}.svg`,
      meta,
      tags,
      playstyle,
      builds,
      runePage,
      tips,
    };
  }
);

fs.writeFileSync(path.join(dataDir, "runes.json"), JSON.stringify(RUNES, null, 2) + "\n", "utf8");
fs.writeFileSync(path.join(dataDir, "items.json"), JSON.stringify(ITEMS, null, 2) + "\n", "utf8");
fs.writeFileSync(path.join(dataDir, "champions.json"), JSON.stringify(champions, null, 2) + "\n", "utf8");

console.log(`Built AOV dataset successfully:`);
console.log(`- Runes: ${RUNES.length} (4 branches)`);
console.log(`- Items: ${ITEMS.length} (6 groups)`);
console.log(`- Champions: ${champions.length} (100% with >=2 builds, valid runePage, 4 tips)`);
for (const role of ["Top", "Jungle", "Mid", "ADC", "Support"]) {
  console.log(`  Role ${role}: ${champions.filter((c) => c.role === role).length}`);
}
for (const tier of ["S", "A", "B", "C"]) {
  console.log(`  Tier ${tier}: ${champions.filter((c) => c.tier === tier).length}`);
}
