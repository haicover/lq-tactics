import type { Role, RolePlaystyleData } from "@/types";

export const ROLE_PLAYSTYLES: Record<Role, RolePlaystyleData> = {
  Top: {
    role: "Top",
    heroChampionId: "florentino",
    title: "Đường Tà Thần (Solo Lane)",
    description:
      "Chủ lực đánh cánh, kiểm soát áp lực đường độc lập và mở góc bọc sườn trong giao tranh tổng. Cần cân bằng giữa khả năng tay đôi, đẩy lẻ và đọc bản đồ.",
    missions: [
      "Giữ thế lính ổn định, trao đổi chiêu khôn ngoan để đè đường hoặc hạn chế bị thọt.",
      "Tạo áp lực ở cánh Tà Thần Caesar, kéo sự chú ý của rừng địch khỏi khu vực Rồng.",
      "Dọn lính nhanh rồi đảo vào sông hỗ trợ kiểm soát mục tiêu lớn ở giữa trận.",
      "Chọn góc vào giao tranh hợp lý: hoặc cắt thẳng xạ thủ địch, hoặc mở lớp lá chắn cho đội.",
    ],
    trends: [
      {
        name: "Lane Bully 1v1",
        description:
          "Tướng áp đảo từ cấp 1-4, liên tục ép máu và cướp tài nguyên rừng đối phương để tạo chênh lệch vàng sớm.",
        championIds: ["florentino", "biron", "charlotte"],
      },
      {
        name: "Teamfight Disruptor",
        description:
          "Mạnh ở các pha tranh chấp 5v5 nhờ chiêu thức miễn khống chế, giảm sát thương và khả năng lao thẳng vào tuyến sau.",
        championIds: ["yena", "qi", "veres"],
      },
      {
        name: "Split Push Anchor",
        description:
          "Tạo áp lực đẩy lẻ không thể ngăn cản ở cánh ngược với mục tiêu lớn, buộc địch phải cử 2 người xuống phòng thủ.",
        championIds: ["omen", "airi", "kilgroth"],
      },
    ],
    macroTips: [
      {
        title: "Canh nhịp phút 1:30 ở bụi sông",
        content:
          "Đây là mốc rừng địch thường hoàn thành vòng rừng đầu và ghé thăm đường đơn. Hãy lùi nhẹ hoặc kiểm tra bụi sông nếu chưa thấy tướng rừng đối phương trên bản đồ.",
      },
      {
        title: "Đóng băng lính khi đã có lợi thế",
        content:
          "Nếu thắng kèo trao đổi máu, đừng đẩy lính sát trụ địch một cách vô thức. Hãy giữ đợt lính gần trụ nhà để buộc đối thủ phải tiến lên chịu rủi ro bị gank.",
      },
      {
        title: "Đổi tài nguyên thay vì cố giữ trụ vỡ",
        content:
          "Khi đối phương dồn 3-4 người lên lấy trụ đường trên, hãy báo đồng đội lập tức ăn Rồng hoặc phá trụ đường dưới để cân bằng kinh tế.",
      },
      {
        title: "Giữ sóng lính trước khi vào Tà Thần",
        content:
          "Trước khi tập trung tranh chấp Tà Thần Caesar, hãy đẩy lính cánh vượt qua sông để dù thắng hay thua giao tranh, đội vẫn giữ được áp lực đẩy trụ.",
      },
      {
        title: "Cắt góc từ bụi sườn thay vì lao mặt",
        content:
          "Đấu sĩ đường trên phát huy hiệu quả nhất khi xuất hiện ở sườn hoặc sau lưng đội hình địch, nơi xạ thủ và pháp sư không kịp phản ứng.",
      },
      {
        title: "Lên đồ linh hoạt theo kèo đối đầu",
        content:
          "Trước đấu sĩ hồi máu nên cân nhắc Đao Truy Hồn sớm; gặp xạ thủ áp đảo ở cánh hãy đổi sang Giày Hộ Vệ và giáp vật lý kịp thời.",
      },
    ],
    featured: ["florentino", "biron", "charlotte", "yena", "ryoma", "qi", "veres", "omen"],
  },
  Jungle: {
    role: "Jungle",
    heroChampionId: "murad",
    title: "Đi Rừng (Jungle)",
    description:
      "Người cầm nhịp toàn bản đồ, kết nối các đường và định đoạt mục tiêu lớn bằng Trừng Trị. Quyết định của rừng quyết định lợi thế đầu và giữa trận.",
    missions: [
      "Tối ưu đường dọn quái đầu trận để đạt cấp độ 4 nhanh nhất có thể.",
      "Đọc hướng di chuyển rừng địch để phản gank hoặc cướp bùa lợi bên cánh đối diện.",
      "Mở nhịp tấn công quanh đường Rồng, tạo tiền đề ăn Rồng Ánh Sáng đầu tiên.",
      "Canh sát thương Trừng Trị chuẩn xác trong mọi pha tranh chấp Rồng và Caesar.",
    ],
    trends: [
      {
        name: "Early Game King",
        description:
          "Cực khỏe từ cấp 4 đến phút 10, liên tục tạo áp lực bắt lẻ và lăn cầu tuyết bằng lợi thế vàng vượt trội.",
        championIds: ["kriknak", "nakroth"],
      },
      {
        name: "Poke & Safe Reset",
        description:
          "Vào ra giao tranh an toàn, cấu rỉa liên tục bằng chiêu thức bất tử hoặc làm mới hồi chiêu sau khi hạ gục.",
        championIds: ["murad", "butterfly"],
      },
      {
        name: "Counter Jungle Tempo",
        description:
          "Dùng độ cơ động để xâm lăng phần rừng đối diện, đẩy trụ cánh và khiến rừng địch không có khoảng trống farm.",
        championIds: ["nakroth", "quillen"],
      },
    ],
    macroTips: [
      {
        title: "Lựa chọn hướng bắt đầu vòng rừng",
        content:
          "Khởi đầu ở bùa đối diện với đường bạn muốn gank ở cấp 4. Ví dụ muốn gank đường Rồng sớm hãy ăn bùa ở phía đường Tà Thần trước.",
      },
      {
        title: "Nhìn bản đồ nhỏ trước khi dùng Trừng Trị",
        content:
          "Không vội xả Trừng Trị khi đang farm bãi quái bình thường nếu sắp có giao tranh Rồng trong 20 giây tới.",
      },
      {
        title: "Tận dụng lợi thế người khi ăn mục tiêu",
        content:
          "Chỉ khởi động Rồng hoặc Caesar khi vừa hạ gục rừng địch hoặc thấy chủ lực đối phương đang ở quá xa khu vực hang.",
      },
      {
        title: "Nhường tài nguyên hợp lý sau phút 12",
        content:
          "Ở cuối trận, hãy nhường bãi quái nhỏ và lính cho xạ thủ hoàn thiện đồ chí mạng; sát thủ nên ưu tiên giữ bùa xanh và bắt lẻ.",
      },
      {
        title: "Không cố gank một đường đã thua quá sâu",
        content:
          "Hãy đầu tư thời gian vào đường có tỷ lệ thắng cao hơn để nuôi một chủ lực gánh đội thay vì bị phản gank ở cánh đang yếu.",
      },
      {
        title: "Ghi nhớ thời gian hồi bùa lợi",
        content:
          "Bùa xanh và bùa đỏ hồi lại sau 90 giây. Có mặt đúng lúc trước khi bùa xuất hiện giúp bạn kiểm soát nhịp độ vượt trội.",
      },
    ],
    featured: ["murad", "kriknak", "aoi", "keera", "paine", "nakroth", "butterfly", "billow"],
  },
  Mid: {
    role: "Mid",
    heroChampionId: "krixi",
    title: "Đường Giữa (Mid Lane)",
    description:
      "Trục xoay chiến thuật của cả đội, vừa đảm bảo lượng sát thương phép và khống chế, vừa mở tầm nhìn đảo sang hai cánh hỗ trợ giao tranh.",
    missions: [
      "Dọn lính nhanh ở đầu trận để giành quyền kiểm soát bụi sông hai bên.",
      "Đảo cánh hỗ trợ rừng tranh chấp bùa lợi và ép trụ ở đường Rồng hoặc Top.",
      "Cung cấp nguồn sát thương phép ổn định, cấu rỉa máu trước khi giao tranh nổ ra.",
      "Giữ vị trí tuyến sau an toàn để tung đủ lượng khống chế then chốt.",
    ],
    trends: [
      {
        name: "Roaming Mage",
        description:
          "Dọn đợt lính chỉ trong vài giây rồi di chuyển liên tục cùng trợ thủ và rừng tạo lợi thế số lượng ở cánh.",
        championIds: ["krixi", "tulen"],
      },
      {
        name: "Burst One-shot",
        description:
          "Sát thương bùng nổ từ bụi cỏ, có khả năng kết liễu chủ lực địch trong chưa đầy một giây với một chuỗi combo.",
        championIds: ["raz", "tulen"],
      },
      {
        name: "Poke & Sustain Fight",
        description:
          "Mạnh ở các pha giao tranh kéo dài nhờ cấu rỉa tầm xa liên tục hoặc sát thương chuẩn xé tan dàn đỡ đòn.",
        championIds: ["lauriel", "liliana"],
      },
    ],
    macroTips: [
      {
        title: "Không bao giờ đi đường thẳng qua sông tối",
        content:
          "Khi đảo xuống đường dưới, hãy vòng phía sau rừng đội nhà nếu chưa thấy trợ thủ hoặc sát thủ đối phương trên bản đồ.",
      },
      {
        title: "Luôn giữ nhịp dọn lính ngang bằng",
        content:
          "Dùng kỹ năng dọn nhanh lính trước khi chạy gank để không bị mất trụ giữa — trụ quan trọng nhất mở rộng quyền kiểm soát bản đồ.",
      },
      {
        title: "Sách Truy Hồn là chìa khóa đúng lúc",
        content:
          "Đừng đợi tới món đồ thứ 5 mới lên giảm hồi máu khi đối thủ có đội hình hồi phục mạnh. Có thể lên món cấp 2 sớm sau giày.",
      },
      {
        title: "Phối hợp với trợ thủ giữ bụi Mid",
        content:
          "Trợ thủ soi hai bên bụi đường giữa giúp pháp sư yên tâm dâng cao cấu rỉa và bắt nhịp đảo cánh trước đối thủ.",
      },
      {
        title: "Giữ khống chế để chặn sát thủ",
        content:
          "Trong giao tranh cuối trận, đừng dùng hết chiêu khống chế lên đỡ đòn tuyến trước nếu sát thủ địch chưa lộ diện.",
      },
      {
        title: "Tối ưu bùa xanh trong giai đoạn giữa trận",
        content:
          "Nếu rừng là tướng không phụ thuộc năng lượng, hãy trao đổi để nhận bùa xanh giúp giảm hồi chiêu và cấu rỉa liên tục.",
      },
    ],
    featured: ["krixi", "tulen", "yue", "iggy", "zata", "lauriel", "raz", "liliana"],
  },
  ADC: {
    role: "ADC",
    heroChampionId: "hayate",
    title: "Xạ Thủ (Dragon Lane)",
    description:
      "Nguồn sát thương duy trì lớn nhất để hạ gục tướng chống chịu, phá trụ và ăn mục tiêu lớn. Kiên nhẫn và giữ vị trí quyết định sức mạnh về cuối trận.",
    missions: [
      "Tập trung farm chuẩn chỉ để đạt mốc 2-3 trang bị lõi sớm nhất có thể.",
      "Phối hợp trợ thủ giữ thế an toàn, hạn chế chết lẻ ở giai đoạn đầu trận.",
      "Duy trì sát thương liên tục lên mục tiêu lớn như Rồng, Caesar và các trụ ngoài.",
      "Giữ vị trí sau tuyến trước khi giao tranh nổ ra, bắn mục tiêu gần nhất an toàn.",
    ],
    trends: [
      {
        name: "Mobility Carry",
        description:
          "Khả năng tự bảo kê và lướt né chiêu tốt, ít phụ thuộc hoàn toàn vào trợ thủ và gây sát thương chuẩn diện rộng.",
        championIds: ["hayate", "violet"],
      },
      {
        name: "Early Lane Tempo",
        description:
          "Gây áp lực trao đổi chiêu ngay từ cấp 1, đẩy trụ dưới nhanh để đảo sang đường giữa lăn cầu tuyết.",
        championIds: ["valhein", "elsu"],
      },
      {
        name: "Late Game Hyper Carry",
        description:
          "Cần thời gian tích đồ và được bảo kê chặt, nhưng khi đạt ngưỡng trang bị có thể quét sạch cả đội hình địch.",
        championIds: ["yorn", "violet"],
      },
    ],
    macroTips: [
      {
        title: "Bắn mục tiêu gần nhất trong tầm an toàn",
        content:
          "Đừng mạo hiểm lao lên giữa đội hình địch chỉ để bắn xạ thủ đối phương. Hạ gục tuyến trước nhanh chóng sẽ giúp cả đội áp đảo.",
      },
      {
        title: "Không di chuyển farm cánh một mình cuối trận",
        content:
          "Sau phút 12, một pha bị bắt lẻ của xạ thủ có thể khiến đội mất ngay Tà Thần Caesar hoặc cả nhà chính.",
      },
      {
        title: "Tận dụng trang bị phòng thủ ở ô cuối",
        content:
          "Giáp Hộ Mệnh hoặc Liềm Đoạt Mệnh thường giá trị hơn một món sát thương dư thừa nếu địch luôn nhắm vào bạn đầu tiên.",
      },
      {
        title: "Giữ nhịp di chuyển thả diều giữa các đòn đánh",
        content:
          "Sau mỗi phát bắn, lùi hoặc bước sang ngang để giảm khả năng dính chiêu định hướng và giữ khoảng cách tối đa.",
      },
      {
        title: "Lùi lại ngay khi trợ thủ rời đi kiểm tra tầm nhìn",
        content:
          "Tránh đứng cao trên đường rồng khi không có người che chắn, đặc biệt khi rừng địch mất tích khỏi bản đồ.",
      },
      {
        title: "Chủ động đánh trụ khi vừa thắng giao tranh",
        content:
          "Sức phá trụ của xạ thủ là chìa khóa chuyển hóa lợi thế hạ gục thành chiến thắng thực tế thay vì chỉ săn mạng.",
      },
    ],
    featured: ["hayate", "violet", "stuart", "valhein", "capheny", "laville", "teeri", "elsu"],
  },
  Support: {
    role: "Support",
    heroChampionId: "annette",
    title: "Trợ Thủ (Support)",
    description:
      "Đôi mắt và lá chắn của toàn đội. Trợ thủ kiểm soát tầm nhìn, điều phối mở giao tranh và giữ an toàn tuyệt đối cho chủ lực tuyến sau.",
    missions: [
      "Mở tầm nhìn các bụi sông then chốt để đồng đội di chuyển và ăn mục tiêu an toàn.",
      "Hỗ trợ đường giữa dọn lính nhanh rồi đi cùng rừng gây sức ép đầu trận.",
      "Sử dụng khống chế đúng thời điểm: mở giao tranh bắt chủ lực hoặc bảo kê xạ thủ.",
      "Sử dụng trang bị kích hoạt trợ thủ chuẩn xác trong các pha tranh chấp quyết định.",
    ],
    trends: [
      {
        name: "Peel & Enchanter",
        description:
          "Hồi phục, tạo lá chắn và đẩy lùi sát thủ đối phương, tối đa hóa độ an toàn cho các xạ thủ cuối trận.",
        championIds: ["annette", "alice"],
      },
      {
        name: "Frontline Vanguard",
        description:
          "Chống chịu trực diện, soi bụi không sợ bị bắt và mở góc khống chế ép đội hình địch phải tan vỡ.",
        championIds: ["thane", "arum"],
      },
      {
        name: "Pick-off Catcher",
        description:
          "Gây áp lực tâm lý mạnh nhờ kỹ năng kéo hoặc khóa cứng mục tiêu đơn để tạo lợi thế 5v4 trước giao tranh.",
        championIds: ["grakk", "arum"],
      },
    ],
    macroTips: [
      {
        title: "Soi bụi bằng thân hoặc kỹ năng trước khi tiến",
        content:
          "Không để xạ thủ hay pháp sư đi đầu vào khu vực rừng tối. Hãy đứng chắn phía trước để nhận sát thương hoặc dùng chiêu thăm dò.",
      },
      {
        title: "Không đứng cố định một đường cả trận",
        content:
          "Hãy hỗ trợ rừng kiểm soát bùa và đảo cùng đường giữa khi xạ thủ đã đẩy lính vào an toàn dưới trụ.",
      },
      {
        title: "Chọn đúng trang bị kích hoạt trợ thủ",
        content:
          "Giải khống chế khi địch có khống chế cứng dày đặc; mắt soi tàng hình khi gặp Quillen hay sát thủ ẩn thân; tăng tốc khi đội cần mở giao tranh.",
      },
      {
        title: "Đọc ý đồ của sát thủ địch",
        content:
          "Trong giao tranh, hãy tự hỏi sát thủ địch sẽ lao vào từ góc nào và giữ sẵn kỹ năng khống chế để đón đầu.",
      },
      {
        title: "Ưu tiên nhường mạng và lính cho chủ lực",
        content:
          "Đảm bảo các đòn kết liễu mục tiêu rơi vào xạ thủ, rừng hoặc pháp sư để tối ưu sức mạnh toàn đội.",
      },
      {
        title: "Sẵn sàng hy sinh chiến thuật đúng lúc",
        content:
          "Nếu bị vây ở góc xấu, đổi mạng trợ thủ để câu thời gian cho xạ thủ rút về hoặc đồng đội ăn xong Caesar là hoàn toàn xứng đáng.",
      },
    ],
    featured: ["annette", "aya", "dolia", "zip", "baldum", "thane", "ming", "helen"],
  },
};
