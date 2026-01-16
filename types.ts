export type QuestionType = 'MCQ' | 'ESSAY';

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[]; // Only for MCQ
  correctOptionIndex?: number; // Only for MCQ (0-3)
  suggestedAnswer?: string; // Only for Essay
  explanation: string;
}

export interface Lesson {
  id: number;
  title: string;
  questions: Question[];
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  durationMinutes?: number;
  questions: Question[];
}

// --- HELPER FUNCTIONS ---

const m = (id: number, text: string, options: string[], correctOptionIndex: number, explanation: string): Question => ({
  id, type: 'MCQ', text, options, correctOptionIndex, explanation
});

const e = (id: number, text: string, suggestedAnswer: string, explanation: string): Question => ({
  id, type: 'ESSAY', text, suggestedAnswer, explanation
});

// --- EXAM DATA ---

// 1. ĐỀ KIỂM TRA GIỮA KỲ 1
const EXAM_MID_1_QUESTIONS: Question[] = [
  m(101, "Khoa học tự nhiên không bao gồm lĩnh vực nào sau đây?", ["Vật lý học", "Hóa học và Sinh học", "Khoa học Trái Đất và thiên văn học", "Lịch sử loài người"], 3, "Lịch sử loài người thuộc lĩnh vực Khoa học Xã hội."),
  m(102, "Sự sôi là:", ["Sự chuyển thể từ thể lỏng sang thể khí diễn ra trong lòng hoặc bề mặt chất lỏng", "Sự chuyển thể từ thể lỏng sang thể khí", "Sự chuyển thể từ thể khí sang thể lỏng", "Sự chuyển thể từ thể lỏng sang thể rắn"], 0, "Sự sôi xảy ra ở cả trong lòng và trên mặt thoáng của chất lỏng."),
  m(103, "Khi quan sát tế bào thực vật ta nên chọn loại kính nào?", ["Kính có độ", "Kính lúp", "Kính hiển vi", "Kính hiển vi hoặc kính lúp đều được"], 2, "Tế bào thực vật rất nhỏ, cần kính hiển vi để quan sát."),
  m(104, "Trong Hệ đơn vị đo lường hợp pháp của nước ta, đơn vị độ dài là:", ["mét (m)", "kilômét (km)", "đềximét (dm)", "xentimét (cm)"], 0, "Mét (m) là đơn vị đo độ dài cơ bản trong hệ SI và hợp pháp của VN."),
  m(105, "Trong không khí oxygen chiếm thành phần về thể tích là:", ["21%", "79%", "35%", "0%"], 0, "Oxygen chiếm khoảng 21% thể tích không khí."),
  m(106, "Dụng cụ dùng để đo nhiệt độ là:", ["cân đồng hồ", "nhiệt kế", "cân điện tử", "đồng hồ bấm giây"], 1, "Nhiệt kế dùng để đo nhiệt độ."),
  m(107, "Quá trình chuyển từ thể rắn sang thể lỏng của chất là:", ["Sự nóng chảy", "Sự đông đặc", "Sự bay hơi", "Sự ngưng tụ"], 0, "Rắn -> Lỏng là sự nóng chảy."),
  m(108, "Vật thể nào sau đây được xem là nguyên liệu?", ["Gạch xây dựng", "Đất sét", "Xi măng", "Ngói"], 1, "Đất sét là nguyên liệu thô để sản xuất gạch, ngói."),
  m(109, "[Hình ảnh biển báo hình tam giác có hình giọt chất lỏng nhỏ xuống bàn tay/bề mặt] Biển báo này cảnh báo:", ["Chất dễ cháy", "Chất gây nổ", "Chất ăn mòn", "Phải đeo gang tay thường xuyên"], 2, "Biển báo cảnh báo chất ăn mòn."),
  m(110, "Trong các nhóm sau nhóm nào gồm toàn vật sống:", ["Con gà, con chó, cây nhãn", "Chiếc lá, cây mồng tơi, hòn đá", "Chiếc bút, chiếc lá, viên phấn", "Chiếc bút, con vịt, con chó"], 0, "Gà, chó, cây nhãn đều có khả năng trao đổi chất và sinh trưởng."),
  m(111, "Vật thể nhân tạo là:", ["Cây lúa", "Cái cầu", "Mặt trời", "Con sóc"], 1, "Cái cầu do con người tạo ra."),
  m(112, "Việc làm nào sau đây được cho là không an toàn trong phòng thực hành?", ["Đeo gang tay khi lấy hóa chất", "Tự ý làm các thí nghiệm", "Sử dụng kính bảo vệ mắt khi làm thí nghiệm", "Rửa tay trước khi ra khỏi phòng thực hành."], 1, "Tự ý làm thí nghiệm có thể gây nguy hiểm."),
  
  // Tự luận Mid 1
  e(113, "Em hãy nêu các bước đo chiều dài?", "B1: Ước lượng độ dài cần đo.\nB2: Lựa chọn dụng cụ đo phù hợp.\nB3: Đặt thước đo đúng cách, vạch số 0 ngang với một đầu của vật.\nB4: Đặt mắt nhìn vuông góc với thước.\nB5: Đọc và ghi kết quả.", "Quy trình 5 bước."),
  e(114, "Một người bắt đầu lên xe buýt lúc 12 giờ 15 phút và kết thúc hành trình lúc 15 giờ 45 phút. Hỏi người đó đã đi xe hết thời gian là bao nhiêu phút?", "Thời gian đi: 15h45 - 12h15 = 3 giờ 30 phút.\nĐổi: 3 giờ = 180 phút.\nTổng: 180 + 30 = 210 phút.", "Tính toán thời gian."),
  e(115, "Về an toàn gas: a) Nên làm gì sau khi dùng bếp? b) Tại sao để bình gas nơi thoáng? c) Xử lý khi gas rò rỉ cháy? d) Ngửi thấy mùi gas khi về nhà làm gì?", "a) Khóa van an toàn.\nb) Để khí gas rò rỉ (nếu có) bay đi, tránh tích tụ gây nổ.\nc) Bình tĩnh, tránh xa ngọn lửa, khóa van gas (nếu được), dùng chăn ướt dập lửa.\nd) Mở cửa cho thoáng, không bật công tắc điện/lửa, khóa van gas, báo người lớn.", "An toàn cháy nổ."),
  e(116, "Kể tên một số chất ở thể rắn, thể lỏng, thể khí?", "Thể rắn: Muối, đường, đá vôi...\nThể lỏng: Cồn, nước, xăng...\nThể khí: Oxygen, Nitrogen, Carbon dioxide...", "Các thể của chất."),
  e(117, "Tại sao xoong, nồi thường được làm bằng kim loại còn bát đĩa được làm bằng sứ?", "- Xoong nồi làm bằng kim loại để dẫn nhiệt tốt, nấu chín thức ăn nhanh.\n- Bát đĩa làm bằng sứ để cách nhiệt, giữ thức ăn nóng lâu và không làm bỏng tay.", "Tính chất vật liệu."),
  e(118, "Trình bày một số biện pháp bảo vệ môi trường không khí?", "- Quản lý rác thải, không đốt rác bừa bãi.\n- Trồng nhiều cây xanh.\n- Tiết kiệm điện năng.\n- Sử dụng năng lượng sạch/thân thiện môi trường.", "Bảo vệ môi trường.")
];

// 2. ĐỀ KIỂM TRA CUỐI KỲ 1
const EXAM_END_1_QUESTIONS: Question[] = [
  m(201, "Hoạt động nào sau đây không được xem là nghiên cứu khoa học tự nhiên?", ["Nghiên cứu hệ thống quạt nước cho đầm nuôi tôm.", "Nghiên cứu trang phục của các nước.", "Nghiên cứu xử lí rác thải bảo vệ môi trường.", "Nghiên cứu cách khắc chữ lên thủy tinh."], 1, "Nghiên cứu trang phục thuộc lĩnh vực văn hóa - xã hội."),
  m(202, "Để đảm bảo an toàn trong phòng thực hành cần thực hiện nguyên tắc nào dưới đây?", ["Làm thí nghiệm theo sự hướng dẫn của bàn bè trong lớp.", "Có thể nhận biết hóa chất bằng cách ngửi hóa chất.", "Mang đồ ăn vào phòng thực hành.", "Đọc kĩ nội quy và thực hiện theo nội quy phòng thực hành."], 3, "Tuân thủ nội quy là nguyên tắc số 1."),
  m(203, "Đối tượng nghiên cứu nào sau đây không thuộc lĩnh vực Khoa học tự nhiên?", ["Nghiên cứu về tâm sinh lí về lứa tuổi học sinh.", "Nghiên cứu lai tạo giống cây trồng.", "Nghiên cứu hành tinh sao Hỏa trong hệ Mặt Trời.", "Nghiên cứu quá trình tạo thạch nhũ trong hang động."], 0, "Tâm sinh lí lứa tuổi học sinh thuộc tâm lý học/giáo dục."),
  m(204, "Dãy gồm các vật sống là", ["cây nho, cây cầu, đường mía.", "con chó, cây bàng, con cá.", "cây cối, đồi núi, con chim.", "muối ăn, đường thốt nốt, cây cam."], 1, "Chó, bàng, cá là vật sống."),
  m(205, "Trong các đặc điểm sau đây, đặc điểm nào không phải là của sự bay hơi?", ["Xảy ra ở bất kì nhiệt độ nào của chất lỏng.", "Xảy ra trên mặt thoáng của chất lỏng.", "Không nhìn thấy được.", "Xảy ra ở một nhiệt độ xác định của chất lỏng."], 3, "Bay hơi xảy ra ở mọi nhiệt độ. Sôi mới xảy ra ở nhiệt độ xác định."),
  m(206, "Vật liệu nào sau đây được làm lốp xe, đệm?", ["Nhựa.", "Thủy tinh.", "Cao su.", "Kim loại."], 2, "Cao su có tính đàn hồi."),
  m(207, "Loại nhiên liệu nào sau đây có năng suất tỏa nhiệt cao, dễ cháy hoàn toàn?", ["Nhiên liệu khí.", "Nhiên liệu lỏng.", "Nhiên liệu rắn.", "Nhiên liệu hóa thạch."], 0, "Nhiên liệu khí."),
  m(208, "Hỗn hợp nào sau đây là dung dịch chỉ chứa một chất tan?", ["Nước mắm.", "Sữa.", "Nước chanh đường.", "Nước đường."], 3, "Nước đường (Đường + Nước)."),
  m(209, "Trường hợp nào sau đây là chất tinh khiết?", ["Nước khoáng.", "Nước biển.", "Sodium chloride.", "Gỗ."], 2, "Sodium chloride (Muối ăn tinh khiết)."),
  m(210, "Hỗn hợp nào dưới đây có thể tách riêng các chất khi cho hỗn hợp vào nước, sau đó khuấy kĩ và lọc?", ["Bột đá vôi và muối ăn.", "Bột than và sắt.", "Đường và muối.", "Giấm và rượu."], 0, "Muối tan, đá vôi không tan -> Lọc được đá vôi."),
  m(211, "Đơn vị cấu tạo nên cơ thể sống gọi là gì?", ["Mô.", "Tế bào.", "Biểu bì.", "Bào quan."], 1, "Tế bào."),
  m(212, "Thành tế bào ở thực vật có vai trò gì?", ["Tham gia trao đổi chất với môi trường.", "Là nơi diễn ra các hoạt động sống của tế bào.", "Quy định hình dạng và bảo vệ tế bào.", "Tham gia cấu tạo hệ thống nội màng."], 2, "Thành tế bào làm khung cứng bảo vệ."),
  m(213, "Nhận định nào đúng khi nói về hình dạng và kích thước tế bào?", ["Các loại tế bào đều có chung hình dạng và kích thước.", "Các loại tế bào thường có hình dạng khác nhau nhưng kích thước giống nhau.", "Các loại tế bào khác nhau thường có hình dạng và kích thước khác nhau.", "Các loại tế bào chỉ khác nhau về kích thước, chúng giống nhau về hình dạng."], 2, "Tế bào đa dạng về hình dạng và kích thước."),
  m(214, "Tế bào được coi là đơn vị cơ bản của sự sống vì", ["Nó có thể thực hiện đầy đủ các quá trình sống cơ bản.", "Nó có đầy đủ hết các loại bào quan cần thiết.", "Nó có nhiều hình dạng khác nhau để thích nghi với các chức năng khác nhau.", "Nó có nhiều kích thước khác nhau để đảm nhiệm các vai trò khác nhau."], 0, "Thực hiện được: Trao đổi chất, sinh trưởng, sinh sản, cảm ứng."),
  m(215, "Thành phần nào giúp lục lạp có khả năng quang hợp?", ["Carotenoid.", "Xanthopyll.", "Phycobilin.", "Diệp lục."], 3, "Diệp lục hấp thụ ánh sáng."),
  m(216, "Thành phần nào dưới đây không thuộc thành phần cấu tạo chính của tế bào?", ["Màng tế bào.", "Tế bào chất.", "Thành tế bào.", "Nhân/vùng nhân."], 2, "Thành tế bào không phải là thành phần chính chung (động vật không có)."),
  m(217, "Vật nào dưới đây là vật sống?", ["Con chó.", "Con dao.", "Cây chổi.", "Cây bút."], 0, "Con chó."),
  m(218, "Cơ thể nào sau đây là cơ thể đơn bào?", ["Con chó.", "Trùng biến hình.", "Con ốc sên.", "Con cua."], 1, "Trùng biến hình."),
  m(219, "Dạ dày được cấu tạo từ các cấp độ tổ chức nhỏ hơn nào?", ["Mô và hệ cơ quan.", "Tế bào và cơ quan.", "Tế bào và mô.", "Cơ quan và hệ cơ quan."], 2, "Dạ dày (Cơ quan) được tạo từ Mô, Mô từ Tế bào. (Đáp án C đúng theo thang điểm)."),
  m(220, "Quan sát hình bên (mô biểu bì lá), hãy cho biết mối quan hệ từ tế bào đến mô được thể hiện như thế nào?", ["Mô là tập hợp gồm nhiều tế bào, hay nói cách khác, nhiều tế bào cấu tạo nên mô.", "Các mô cùng thực hiện một hoạt động sống nhất định tạo thành hệ cơ quan", "Nhiều mô cùng phối hợp hoạt động để thực hiện một quá trình sống nào đó của cơ thể gọi là hệ cơ quan.", "B và C đúng."], 0, "Mô là tập hợp tế bào."),

  // Tự luận End 1
  e(221, "Em hãy nêu dụng cụ thường dùng để đo chiều dài, khối lượng, thời gian?", "Chiều dài: Thước (thước kẻ, thước dây...). Khối lượng: Cân. Thời gian: Đồng hồ.", "Dụng cụ đo."),
  e(222, "Đá vôi có tính chất vật lí, tính chất hoá học như thế nào?", "Vật lí: Cứng vừa phải, màu trắng/xám, không tan trong nước.\nHóa học: Bị nhiệt phân hủy (tạo vôi sống + CO2), tác dụng với axit sủi bọt khí.", "Tính chất."),
  e(223, "Cọ xát một hòn đá vôi vào một hòn đá cuội, quan sát chỗ cọ xát trên 2 hòn đá. Em có nhận xét gì về tính cứng của đá vôi so với đá cuội?", "Đá vôi bị trầy xước/vỡ (để lại bột trắng) nhiều hơn. -> Đá cuội cứng hơn đá vôi.", "So sánh độ cứng."),
  e(224, "Phân biệt hỗn hợp đồng nhất, hỗn hợp không đồng nhất. Cho ví dụ.", "Đồng nhất: Không có ranh giới giữa các thành phần (Nước muối). Không đồng nhất: Có ranh giới (Dầu ăn và nước).", "Phân loại hỗn hợp."),
  e(225, "Quan sát hình vẽ (Tế bào Động vật & Thực vật): a) Chú thích. b) So sánh?", "a) 1. Thành TB, 2. Màng nhân, 3. Nhân, 4. Không bào, 5. Chất TB, 6. Màng TB, 7. Lục lạp.\nb) Thực vật có: Thành TB, Lục lạp (Động vật không có). Không bào thực vật lớn, động vật nhỏ/không có.", "Cấu tạo tế bào."),
  e(226, "Xác định tên các loại mô và tên các cơ quan hình thành từ mô đó (Hình 1: Mô cơ, Hình 2: Mô liên kết)?", "Hình 1: Mô cơ -> Dạ dày.\nHình 2: Mô liên kết -> Xương.", "Mô và Cơ quan.")
];

// 3. ĐỀ KIỂM TRA GIỮA KỲ 2
const EXAM_MID_2_QUESTIONS: Question[] = [
  m(301, "Trường hợp nào sau đây liên quan đến lực không tiếp xúc:", ["Vận động viên đang nâng tạ", "Giọt mưa đang rơi", "Nhân viên đang đẩy thùng hàng", "Bạn An đang đóng đinh vào tường"], 1, "Giọt mưa rơi do trọng lực (lực hút Trái Đất - không tiếp xúc)."),
  m(302, "Theo em, dạng năng lượng nào không phải năng lượng tái tạo?", ["Năng lượng khí đốt", "Năng lượng thủy triều", "Năng lượng gió", "Năng lượng mặt trời"], 0, "Khí đốt là nhiên liệu hóa thạch, không tái tạo."),
  m(303, "Đơn vị của năng lượng trong hệ SI là", ["Niu– ton (N)", "độ C", "Jun (J)", "kilogam (kg)"], 2, "Jun (J)."),
  m(304, "Loại thức ăn nào sau đây chứa nhiều chất đạm?", ["Rau xanh", "Gạo", "Thịt", "Ngô"], 2, "Thịt giàu protein (đạm)."),
  m(305, "Nhóm thực vật nào có hạt, không có hoa?", ["Hạt trần", "Hạt kín", "Rêu", "Dương xỉ"], 0, "Hạt trần (như Thông)."),
  m(306, "Nhóm nào sau đây gồm các động vật thuộc ngành Động vật có xương sống?", ["Giun đất, châu chấu, rắn...", "Mèo rừng, ngựa, voi, trâu, mực", "Tôm, Ốc sên, nhện...", "Cá chép, lươn, rùa, khỉ, chim sâu"], 3, "Cá, Bò sát, Thú, Chim đều có xương sống."),
  
  // Tự luận Mid 2
  e(307, "Một vật có khối lượng là 430g, vậy trọng lượng của vật là bao nhiêu?", "Đổi m = 430g = 0,43kg.\nP = 10.m = 10 . 0,43 = 4,3 N.", "Công thức P=10m."),
  e(308, "Nêu các tiêu chí để phân loại năng lượng?", "- Theo nguồn tạo ra năng lượng.\n- Theo nguồn gốc vật chất.\n- Theo mức độ ô nhiễm môi trường.", "Phân loại."),
  e(309, "a. Kể tên một số dạng năng lượng? b. Lấy 1 ví dụ?", "a. Động năng, thế năng, nhiệt năng, điện năng, quang năng, hóa năng...\nb. Ví dụ: Người đang chạy có động năng.", "Dạng năng lượng."),
  e(310, "Lương thực: a. Kể tên 4 loại. b. Tính chất/ứng dụng. c. Việc làm vệ sinh ATTP. d. Tại sao có hạn sử dụng?", "a. Gạo, Ngô, Khoai, Sắn.\nb. Gạo (nấu cơm), Ngô (luộc, chăn nuôi), Khoai/Sắn (luộc, chế biến bột).\nc. Rửa sạch, ăn chín uống sôi, bảo quản kỹ.\nd. Thực phẩm dễ bị vi sinh vật phân hủy/oxi hóa gây hỏng, cần hạn dùng để đảm bảo an toàn.", "Lương thực thực phẩm."),
  e(311, "a. So sánh Rêu và Dương xỉ? b. Vì sao cần trồng cây gây rừng?", "a. Giống: Sống nơi ẩm, sinh sản bằng bào tử. Khác: Rêu chưa có rễ/mạch dẫn chính thức. Dương xỉ đã có rễ/thân/lá thật và mạch dẫn.\nb. Điều hòa khí hậu, giữ đất, chống xói mòn, cung cấp oxy, nơi ở sinh vật...", "Thực vật."),
  e(312, "a. Kể tên ngành ĐV không xương sống và đại diện? b. Biện pháp phòng giun sán?", "a. Ruột khoang (Sứa), Giun (Giun đất), Thân mềm (Ốc), Chân khớp (Ong).\nb. Ăn chín uống sôi, rửa tay, vệ sinh môi trường, tẩy giun định kỳ.", "Động vật.")
];

// 4. ĐỀ KIỂM TRA CUỐI KỲ 2
const EXAM_END_2_QUESTIONS: Question[] = [
  m(401, "Loại nấm nào dưới đây không phải đại diện của nấm đảm?", ["Nấm hương", "Nấm cốc", "Nấm độc đỏ", "Nấm sò"], 1, "Nấm cốc thuộc nấm túi."),
  m(402, "Loại nấm nào được sử dụng để sản xuất penicillin?", ["Nấm men", "Nấm cốc", "Nấm mốc", "Nấm sò"], 2, "Nấm mốc (Penicillium)."),
  // Q3 missing in source, skipped or implied.
  m(404, "Khi trồng nấm rơm, người ta thường chọn vị trí có điều kiện như thế nào?", ["Nơi quang đãng...", "Nơi ẩm ướt...", "Nơi khô ráo...", "Nơi thoáng mát, tránh ánh sáng trực tiếp"], 3, "Nấm rơm ưa ẩm và thoáng mát, tránh nắng trực tiếp."),
  m(405, "Đại diện nào dưới đây không thuộc ngành Thực vật?", ["Rêu tường", "Dương xỉ", "Tảo lục", "Rong đuôi chó"], 0, "Đáp án theo đề là A (Rêu tường) nhưng thực tế Tảo lục thường được tách riêng. Tuy nhiên theo đáp án đề thi cung cấp: 5A. (Lưu ý: Có thể đề thi cũ xếp Tảo vào thực vật và Rêu tường là đáp án nhiễu? Theo đáp án đính kèm là A)."),
  m(406, "Đâu là những vai trò của thực vật trong đời sống?", ["(1), (3), (5)", "(2), (3), (5)", "(2), (4), (6)", "(1), (4), (6)"], 0, "Đáp án A: Cung cấp thức ăn/nơi ở, Cung cấp nguyên liệu, Làm cảnh. (Đáp án đề: 6A)."),
  m(407, "Loại thực vật nào dưới đây có chứa chất độc gây hại đến sức khỏe của con người?", ["Cây trúc đào", "Cây tam thất", "Cây gọng vó", "Cây giảo cổ lam"], 0, "Cây trúc đào chứa độc tố."),
  m(408, "Em hãy chọn các hình ảnh dưới đây đâu là nhóm thực vật có hệ mạch dẫn, sinh sản bằng bào tử, thường sống ở nơi đất ẩm.", ["Cây cam", "Cây rêu sao", "Cây thông", "Cây dương xỉ"], 3, "Dương xỉ (có mạch, bằng bào tử)."),
  m(409, "Động vật không xương sống bao gồm?", ["Cá, lưỡng cư...", "Ruột khoang, giun, thân mềm, chân khớp", "Bò sát...", "Thú..."], 1, "Nhóm không xương sống."),
  m(410, "Đặc điểm cơ thể chia 3 phần, cơ thể phân đốt, đối xứng hai bên, bộ xương ngoài bằng chitin là của nhóm ngành nào?", ["Chân khớp", "Giun đốt", "Lưỡng cư", "Cá"], 0, "Đặc điểm Chân khớp."),
  m(411, "Gọi tên loại động vật không xương sống: [Hình ảnh Bọ cạp]", ["Bọ cạp", "Ếch đồng", "Ếch cây", "Thằn lằn"], 0, "Bọ cạp thuộc chân khớp (không xương sống)."),
  m(412, "Loài động vật nào chuyên đục rỗng các đồ dùng bằng gỗ trong gia đình?", ["Mối", "Rận", "Ốc sên", "Bọ chét"], 0, "Con Mối."),
  m(413, "Vai trò nào dưới đây không phải của đa dạng sinh học đối với tự nhiên?", ["Điều hòa khí hậu", "Bảo vệ nguồn nước", "Cung cấp nguồn dược liệu", "Duy trì sự ổn định hệ sinh thái"], 2, "Cung cấp dược liệu là vai trò đối với con người, không phải tự nhiên."),
  m(414, "Những vai trò nào là vai trò của đa dạng sinh học đối với con người?", ["(1), (2), (3)", "(2), (3), (5)", "(1),(3), (4)", "(2), (4), (5)"], 1, "Đáp án B: (2) Nguồn tài nguyên, (3) Tham quan giải trí, (5) Hình thành loài mới phục vụ nhu cầu. (Theo đáp án đề: 14B)."),
  m(415, "Hành động nào dưới đây là hành động bảo vệ đa dạng sinh học?", ["Khai thác tối đa...", "Đánh bắt cá bằng lưới mắt nhỏ", "Săn bắt động vật quý hiếm", "Bảo tồn động vật hoang dã"], 3, "Bảo tồn."),
  m(416, "Những hành động nào gây suy giảm sự đa dạng sinh học?", ["(4), (5), (6)", "(2), (3), (5)", "(1), (4), (6)", "(1), (2), (3)"], 2, "Đáp án C: (1) Khai thác gỗ, (4) Du canh du cư, (6) Xây dựng KCN nặng."),
  m(417, "Treo vật vào đầu dưới của một lò xo, lò xo dãn ra. Khi đó:", ["Lò xo tác dụng... đẩy", "Vật tác dụng vào lò xo một lực kéo", "Lò xo... nén", "Vật... nén"], 1, "Vật nặng kéo lò xo xuống."),
  m(418, "Khi hai viên bi sắt va chạm, lực do viên bi 1 tác dụng lên viên bi 2……", ["chỉ làm biến đổi chuyển động", "chỉ làm biến dạng", "vừa biến đổi chuyển động, vừa biến dạng", "không biến đổi..."], 0, "Đáp án theo đề là A (Chỉ làm biến đổi chuyển động). (Thực tế có thể cả 2, nhưng theo đáp án key 18A)."),
  m(419, "Vật sau đó chuyển động chậm dần vì có:", ["Lực ma sát", "Lực đẩy", "Lực hấp dẫn", "Trọng lực"], 0, "Ma sát làm cản trở chuyển động."),
  m(420, "Lực nào sau đây là lực không tiếp xúc?", ["Lực chân đá bóng", "Lực gió...", "Lực tay mở cửa", "Lực Trái Đất tác dụng lên cái cốc"], 3, "Trọng lực (Lực Trái Đất) là lực không tiếp xúc."),
  m(421, "Lực giúp tay ta cầm nắm được các vật mà vật không rơi khỏi tay là:", ["Lực ma sát trượt", "Lực ma sát nghỉ", "Lực kéo", "Lực đẩy"], 3, "Đáp án theo đề: D. Lực đẩy (?!). (Lưu ý: Đáp án đề ghi 21D. Về mặt vật lý, cầm nắm là ma sát nghỉ. Tuy nhiên sẽ giữ nguyên theo yêu cầu 'Chính xác file đính kèm')."),
  m(422, "Ở vĩ cầm (đàn violon), khi cọ xát cần kéo trên dây đàn thì giữa chúng xuất hiện lực ma sát:", ["Lực ma sát trượt", "Lực ma sát nghỉ", "Lực cản", "Lực kéo"], 0, "Cần kéo trượt trên dây -> Ma sát trượt."),
  m(423, "Lực ma sát trượt xuất hiện trong trường hợp nào sau đây", ["Viên bi...", "Cốc nước...", "Lốp xe lăn...", "Ma sát giữa má phanh với vành bánh xe"], 3, "Má phanh trượt trên vành xe để hãm lại."),
  m(424, "Tại sao cần thay lốp xe khi mòn?", ["Giảm ma sát...", "Giảm ma sát dễ trượt...", "Cho mới", "Tất cả"], 3, "Tất cả các ý (đáp án D)."),

  // Tự luận End 2
  e(425, "Đặc điểm cây hạt kín và môi trường sống?", "Hạt kín: Nhóm thực vật tiến hóa nhất, rễ/thân/lá đa dạng, có hoa, hạt nằm trong quả. Môi trường sống đa dạng (nước, cạn). VD: Cam, bưởi...", "Thực vật."),
  e(426, "Nêu 2 lợi ích của động vật trong đời sống?", "- Cung cấp thực phẩm (thịt, trứng, sữa).\n- Cung cấp sức kéo (trâu, bò).\n- Làm cảnh, tiêu diệt sâu bọ hại...", "Vai trò động vật."),
  e(427, "Biểu diễn lực: Kéo vật phương nằm ngang, chiều từ phải sang trái, độ lớn 300N (tỉ xích 1cm=100N).", "[Học sinh vẽ hình: Mũi tên gốc tại vật, hướng sang trái, độ dài 3cm].", "Biểu diễn lực."),
  e(428, "Trên hũ điều tươi có ghi 'khối lượng tịnh 130 g'. Tính trọng lượng của điều trong hũ?", "Đổi m = 130g = 0,13 kg.\nTrọng lượng P = 10.m = 10 . 0,13 = 1,3 N.", "Tính trọng lượng.")
];

const LESSON_1_TO_11: Lesson[] = [
  {
    id: 1,
    title: "BÀI 1: GIỚI THIỆU VỀ KHOA HỌC TỰ NHIÊN",
    questions: [
      m(101, "Khoa học tự nhiên nghiên cứu về lĩnh vực nào dưới đây?", ["Các hiện tượng tự nhiên.", "Các tính chất của tự nhiên.", "Các quy luật tự nhiên.", "Tất cả các ý trên."], 3, "Khoa học tự nhiên là nhánh khoa học nghiên cứu các hiện tượng, tính chất và quy luật của thế giới tự nhiên."),
      m(102, "Khoa học tự nhiên không bao gồm lĩnh vực nào sau đây?", ["Vật lí học.", "Khoa học Trái Đất.", "Thiên văn học.", "Tâm lí học."], 3, "Tâm lí học thuộc khoa học xã hội."),
      m(103, "Đối tượng nghiên cứu nào sau đây không thuộc lĩnh vực khoa học tự nhiên?", ["Nghiên cứu về tâm sinh lí của lứa tuổi học sinh.", "Nghiên cứu lai tạo giống cây trồng cho năng suất cao.", "Nghiên cứu hành tinh sao Hỏa trong Hệ Mặt Trời.", "Nghiên cứu quá trình tạo thạch nhũ trong hang động."], 0, "Tâm sinh lí lứa tuổi học sinh là đối tượng của tâm lí học và giáo dục học."),
      m(104, "Vật nào sau đây là vật không sống?", ["Quả táo ở trên cây.", "Con gà.", "Vi khuẩn.", "Than củi."], 3, "Than củi không có khả năng trao đổi chất, lớn lên hay sinh sản."),
      m(105, "Vật nào sau đây là vật sống?", ["Con Robot.", "Con gà.", "Lọ Hoa.", "Trái Đất."], 1, "Con gà có khả năng trao đổi chất, lớn lên và sinh sản."),
      e(106, "Một lần, bạn An lấy một ít xi măng trộn với cát rồi tự xây một mô hình ngôi nhà nhỏ. Việc làm của An có phải là nghiên cứu khoa học không?", "Không. Đây chỉ là hoạt động vui chơi, mô phỏng, không phải là hoạt động tìm tòi, khám phá tri thức mới.", "Nghiên cứu khoa học đòi hỏi tính mới và khám phá quy luật.")
    ]
  },
  {
    id: 2,
    title: "BÀI 2: AN TOÀN TRONG PHÒNG THỰC HÀNH",
    questions: [
      m(201, "Biển báo hình tam giác viền đen, nền vàng, biểu tượng chất lỏng đổ lên tay có ý nghĩa gì?", ["Phải đeo găng tay.", "Chất ăn mòn.", "Chất độc.", "Nhiệt độ cao."], 1, "Cảnh báo chất ăn mòn."),
      m(202, "Để đảm bảo an toàn trong phòng thực hành cần thực hiện nguyên tắc nào?", ["Làm theo bạn bè.", "Ngửi hóa chất.", "Mang đồ ăn vào.", "Đọc kĩ nội quy và làm theo hướng dẫn."], 3, "Tuân thủ quy định là bắt buộc."),
      m(203, "Hành động nào KHÔNG đúng quy tắc an toàn?", ["Đeo găng tay.", "Không ăn uống.", "Để hóa chất lộn xộn sau khi làm.", "Làm theo hướng dẫn giáo viên."], 2, "Phải sắp xếp gọn gàng và xử lý chất thải đúng quy định."),
      m(204, "Biển báo hình tròn viền đỏ, gạch chéo đè lên ngọn lửa có ý nghĩa gì?", ["Cấm uống nước.", "Cấm lửa.", "Chất độc.", "Chất ăn mòn."], 1, "Biển báo cấm lửa."),
      m(205, "Làm vỡ nhiệt kế thủy ngân cần làm gì?", ["Dùng chổi quét.", "Mở cửa, đeo bảo hộ, dùng bột lưu huỳnh/băng dính thu gom.", "Dùng tay nhặt.", "Gọi cấp cứu."], 1, "Thủy ngân độc, cần thu gom cẩn thận bằng hóa chất hoặc dụng cụ."),
      e(206, "Tại sao sau khi làm thí nghiệm xong cần phải rửa sạch tay bằng xà phòng?", "Để loại bỏ hóa chất và vi khuẩn có thể bám trên tay, đảm bảo an toàn sức khỏe.", "Vệ sinh cá nhân.")
    ]
  },
  {
    id: 3,
    title: "BÀI 3: SỬ DỤNG KÍNH LÚP",
    questions: [
      m(301, "Sử dụng kính lúp có thể phóng to ảnh ở mức:", ["3 đến 20 lần.", "5 đến 100 lần.", "1 đến 1000 lần.", "3 đến 300 lần."], 0, "Độ phóng đại thông thường của kính lúp."),
      m(302, "Muốn nhìn rõ dấu vân tay thì ta nên sử dụng kính gì?", ["Kính cận.", "Kính hiển vi.", "Kính lúp.", "Kính thiên văn."], 2, "Vật thể nhỏ nhưng không quá bé."),
      m(303, "Trên kính lúp ghi 5x nghĩa là gì?", ["Số bội giác (độ phóng đại) là 5 lần.", "Đường kính 5cm.", "Giá tiền.", "Tiêu cự 5cm."], 0, "x chỉ số lần phóng đại."),
      m(304, "Cách bảo quản kính lúp đúng?", ["Không lau chùi.", "Dùng nước sạch/khăn mềm lau, tránh vật nhám.", "Để đâu cũng được.", "Ngâm nước nóng."], 1, "Bảo vệ mặt kính tránh xước."),
      e(305, "Kính lúp dùng để quan sát những vật như thế nào?", "Dùng để quan sát các vật nhỏ, chi tiết nhỏ mà mắt thường khó quan sát rõ (như gân lá, côn trùng, chi tiết đồng hồ).", "Ứng dụng kính lúp.")
    ]
  },
  {
    id: 4,
    title: "BÀI 4: SỬ DỤNG KÍNH HIỂN VI QUANG HỌC",
    questions: [
      m(401, "Hệ thống giá đỡ của kính hiển vi bao gồm:", ["Thị kính, vật kính.", "Đèn, gương.", "Ốc to, ốc nhỏ.", "Chân kính, thân kính, bàn kính."], 3, "Bộ phận cơ học nâng đỡ."),
      m(402, "Kính hiển vi quang học phóng to ảnh khoảng:", ["3-20 lần.", "40-3000 lần.", "10-1000 lần.", "5-2000 lần."], 1, "Độ phóng đại lớn hơn kính lúp nhiều."),
      m(403, "Bước đầu tiên khi sử dụng kính hiển vi là gì?", ["Đặt tiêu bản.", "Chọn vật kính thích hợp.", "Nhìn vào thị kính.", "Vặn ốc to."], 1, "Cần chọn vật kính trước (thường là x10)."),
      m(404, "Muốn điều chỉnh ảnh rõ nét hơn sau khi đã thấy hình ảnh mờ, ta dùng:", ["Ốc to (sơ cấp).", "Ốc nhỏ (vi cấp).", "Gương.", "Di chuyển tiêu bản."], 1, "Ốc vi cấp để chỉnh tinh."),
      e(405, "Nêu ý nghĩa của việc sử dụng kính hiển vi quang học.", "Giúp quan sát được các vật thể có kích thước vi mô (tế bào, vi khuẩn) mà mắt thường và kính lúp không thấy được.", "Vai trò kính hiển vi.")
    ]
  },
  {
    id: 5,
    title: "BÀI 5: ĐO CHIỀU DÀI",
    questions: [
      m(501, "Đơn vị đo độ dài hợp pháp ở nước ta là:", ["mét (m).", "cm.", "mm.", "dm."], 0, "Mét là đơn vị chuẩn SI."),
      m(502, "Giới hạn đo (GHĐ) của thước là:", ["Độ dài lớn nhất ghi trên thước.", "Độ dài giữa 2 vạch chia.", "Số nhỏ nhất.", "Chiều dài thước."], 0, "Định nghĩa GHĐ."),
      m(503, "Để đo số đo cơ thể may quần áo, dùng thước nào?", ["Thước thẳng.", "Thước dây.", "Thước cuộn.", "Thước kẹp."], 1, "Thước dây mềm dễ uốn."),
      m(504, "Khi đọc kết quả đo, đặt mắt như thế nào?", ["Nhìn xiên phải.", "Nhìn xiên trái.", "Nhìn vuông góc với cạnh thước tại đầu kia của vật.", "Tùy ý."], 2, "Tránh sai số do góc nhìn."),
      m(505, "Kết quả đo là 24,0 cm. ĐCNN của thước có thể là:", ["1 cm.", "0,5 cm (hoặc 1mm/2mm).", "5 cm.", "10 cm."], 1, "Phần thập phân .0 gợi ý ĐCNN nhỏ hơn 1cm, thường là 1mm."),
      e(506, "Tại sao cần ước lượng chiều dài trước khi đo?", "Để chọn thước có GHĐ và ĐCNN phù hợp, giúp thao tác dễ dàng và kết quả chính xác hơn.", "Kỹ năng đo lường.")
    ]
  },
  {
    id: 6,
    title: "BÀI 6: ĐO KHỐI LƯỢNG",
    questions: [
      m(601, "Đơn vị đo khối lượng hợp pháp là:", ["Tấn.", "Gam.", "Kilogam (kg).", "Miligam."], 2, "Kilogam là đơn vị cơ bản."),
      m(602, "Dụng cụ đo khối lượng là:", ["Thước.", "Cân.", "Bình chia độ.", "Lực kế."], 1, "Cân dùng đo khối lượng."),
      m(603, "Số 500g trên vỏ hộp bánh chỉ:", ["Thể tích.", "Khối lượng tịnh.", "Trọng lượng.", "Kích thước."], 1, "Lượng chất bên trong."),
      m(604, "1 lạng bằng bao nhiêu gam?", ["100g.", "10g.", "1kg.", "1000g."], 0, "1 lạng = 100g."),
      m(605, "Để cân bao gạo 10kg, dùng cân nào?", ["Cân tiểu ly.", "Cân tạ.", "Cân đồng hồ 15kg.", "Cân y tế."], 2, "GHĐ phù hợp."),
      e(606, "Nêu các bước đo khối lượng bằng cân đồng hồ.", "1. Ước lượng. 2. Chọn cân. 3. Chỉnh kim về 0. 4. Đặt vật. 5. Đọc kết quả (mắt nhìn vuông góc).", "Quy trình đo.")
    ]
  },
  {
    id: 7,
    title: "BÀI 7: ĐO THỜI GIAN",
    questions: [
      m(701, "Đơn vị đo thời gian hợp pháp là:", ["Giờ.", "Phút.", "Giây (s).", "Ngày."], 2, "Giây là đơn vị chuẩn."),
      m(702, "Đo thành tích chạy 100m dùng đồng hồ nào?", ["Treo tường.", "Quả lắc.", "Bấm giây.", "Cát."], 2, "Độ chính xác cao cho thời gian ngắn."),
      m(703, "1 giờ bằng bao nhiêu giây?", ["60.", "3600.", "360.", "600."], 1, "1h = 60p = 3600s."),
      m(704, "Trước khi đo thời gian cần:", ["Hiệu chỉnh đồng hồ.", "Ước lượng.", "Chọn đồng hồ.", "Cả 3 bước."], 3, "Quy trình chuẩn."),
      m(705, "Đồng hồ hiển thị 14:30 nghĩa là:", ["2h30 sáng.", "2h30 chiều.", "4h30 chiều.", "14h30s."], 1, "14h = 2h chiều."),
      e(706, "Tại sao trong thi đấu thể thao dùng đồng hồ bấm giây điện tử?", "Vì có ĐCNN rất nhỏ (0,01s hoặc 0,001s), giúp đo thành tích chính xác và công bằng.", "Ứng dụng.")
    ]
  },
  {
    id: 8,
    title: "BÀI 8: ĐO NHIỆT ĐỘ",
    questions: [
      m(801, "Đơn vị nhiệt độ trong hệ SI:", ["Kelvin (K).", "Celsius.", "Fahrenheit.", "Jun."], 0, "Kelvin là chuẩn SI."),
      m(802, "Nhiệt kế hoạt động dựa trên:", ["Sự dãn nở vì nhiệt.", "Bay hơi.", "Đông đặc.", "Nóng chảy."], 0, "Chất lỏng dãn nở khi nóng."),
      m(803, "Nhiệt độ nước sôi theo thang Celsius:", ["0.", "100.", "37.", "212."], 1, "100 độ C."),
      m(804, "Nhiệt độ cơ thể người bình thường:", ["35.", "37.", "39.", "40."], 1, "37 độ C."),
      m(805, "Xử lý khi vỡ nhiệt kế thủy ngân:", ["Quét mạnh.", "Hút bụi.", "Dùng bột lưu huỳnh/băng dính gom nhẹ nhàng.", "Đổ nước."], 2, "An toàn hóa chất."),
      e(806, "Tại sao bảng chia độ nhiệt kế y tế chỉ từ 35-42 độ C?", "Vì nhiệt độ cơ thể người sống chỉ dao động trong khoảng này.", "Thực tế.")
    ]
  },
  {
    id: 9,
    title: "BÀI 9: SỰ ĐA DẠNG CỦA CHẤT",
    questions: [
      m(901, "Mọi vật thể đều do cái gì tạo nên?", ["Vật liệu.", "Nguyên liệu.", "Chất.", "Công cụ."], 2, "Ở đâu có vật thể, ở đó có chất."),
      m(902, "Vật thể nhân tạo là:", ["Con gà.", "Nước biển.", "Xe đạp.", "Cây lúa."], 2, "Do con người tạo ra."),
      m(903, "Vật hữu sinh (vật sống) là:", ["Vi khuẩn.", "Đôi giày.", "Máy bay.", "Hòn đá."], 0, "Có trao đổi chất, sinh sản."),
      m(904, "Tính chất vật lý gồm:", ["Cháy, phân hủy.", "Màu, mùi, tan, nóng chảy.", "Gỉ sét.", "Biến đổi chất."], 1, "Không tạo chất mới."),
      m(905, "Hiện tượng hóa học:", ["Nước sôi.", "Hòa tan đường.", "Sắt bị gỉ.", "Dây cao su dãn."], 2, "Tạo chất mới (gỉ sắt)."),
      e(906, "Phân biệt vật thể tự nhiên và nhân tạo. Cho ví dụ.", "Tự nhiên: Có sẵn (Sông, cây). Nhân tạo: Do người làm (Nhà, xe).", "Phân loại vật thể.")
    ]
  },
  {
    id: 10,
    title: "BÀI 10: CÁC THỂ CỦA CHẤT VÀ SỰ CHUYỂN THỂ",
    questions: [
      m(1001, "Các chất tồn tại ở mấy thể cơ bản?", ["1.", "2.", "3 (Rắn, Lỏng, Khí).", "4."], 2, "Rắn, Lỏng, Khí."),
      m(1002, "Đặc điểm chất rắn:", ["Hình dạng xác định, khó nén.", "Hình dạng vật chứa.", "Dễ nén.", "Chuyển động tự do."], 0, "Liên kết chặt."),
      m(1003, "Nóng chảy là chuyển từ:", ["Lỏng sang Khí.", "Rắn sang Lỏng.", "Khí sang Lỏng.", "Lỏng sang Rắn."], 1, "Rắn -> Lỏng."),
      m(1004, "Sự bay hơi là chuyển từ:", ["Rắn sang Lỏng.", "Lỏng sang Hơi.", "Hơi sang Lỏng.", "Lỏng sang Rắn."], 1, "Lỏng -> Hơi."),
      m(1005, "Sương đọng trên lá là hiện tượng:", ["Bay hơi.", "Ngưng tụ.", "Nóng chảy.", "Đông đặc."], 1, "Hơi nước ngưng tụ."),
      e(1006, "Giải thích vòng tuần hoàn của nước.", "Nước bay hơi tạo mây, ngưng tụ thành mưa, rơi xuống đất/biển rồi lặp lại.", "Sự chuyển thể.")
    ]
  },
  {
    id: 11,
    title: "BÀI 11: OXYGEN - KHÔNG KHÍ",
    questions: [
      m(1101, "Thành phần không khí:", ["21% N2, 78% O2.", "21% O2, 78% N2.", "50-50.", "100% O2."], 1, "Nitrogen nhiều nhất."),
      m(1102, "Khí duy trì sự cháy và hô hấp:", ["Nitrogen.", "CO2.", "Oxygen.", "Hydrogen."], 2, "Oxy cần cho sự sống."),
      m(1103, "Muốn dập đám cháy xăng dầu:", ["Dùng nước.", "Quạt.", "Cát/Chăn ẩm.", "Thổi."], 2, "Cách ly oxy, không dùng nước vì xăng nổi."),
      m(1104, "Nguyên nhân hiệu ứng nhà kính:", ["O2.", "N2.", "CO2.", "H2."], 2, "Carbon dioxide."),
      m(1105, "Bảo vệ không khí bằng cách:", ["Phá rừng.", "Đi xe cá nhân.", "Trồng cây, xử lý thải.", "Đốt rác."], 2, "Giảm ô nhiễm."),
      e(1106, "Tại sao nuôi cá cảnh cần sục khí?", "Tăng lượng oxygen hòa tan trong nước vì diện tích bể nhỏ, khuếch tán tự nhiên chậm.", "Hô hấp dưới nước.")
    ]
  }
];

const LESSON_12: Lesson = {
  id: 12, title: 'BÀI 12: MỘT SỐ VẬT LIỆU', questions: [
    m(1201, 'Thế nào là vật liệu?', ['Thức ăn.', 'Chất xây dựng.', 'Chất/hỗn hợp dùng làm nguyên liệu đầu vào sản xuất ra sản phẩm.', 'Nhiều chất trộn lẫn.'], 2, 'Định nghĩa chuẩn.'),
    m(1202, 'Mô hình 3R là gì?', ['Sử dụng hiệu quả.', 'Giảm thiểu (Reduce) - Tái sử dụng (Reuse) - Tái chế (Recycle).', 'Ít ô nhiễm.', 'Giá rẻ.'], 1, '3R: Reduce, Reuse, Recycle.'),
    m(1203, 'Vật liệu dẫn điện tốt nhất?', ['Thủy tinh.', 'Gốm.', 'Kim loại.', 'Cao su.'], 2, 'Kim loại có electron tự do.'),
    m(1204, 'Lõi dây điện thường làm bằng:', ['Đồng.', 'Sắt.', 'Nhựa.', 'Thủy tinh.'], 0, 'Đồng dẫn điện tốt và dẻo.'),
    m(1205, 'Vật liệu nào dễ bị ăn mòn trong không khí ẩm?', ['Thép.', 'Nhựa.', 'Thủy tinh.', 'Gốm.'], 0, 'Kim loại sắt/thép dễ bị oxi hóa.'),
    m(1206, 'Vật liệu làm lốp xe?', ['Cao su.', 'Nhựa cứng.', 'Kim loại.', 'Gốm.'], 0, 'Cao su đàn hồi tốt.'),
    m(1207, 'Kí hiệu nhựa số 1 (PETE) có ý nghĩa gì?', ['Tái sử dụng nhiều lần.', 'Chỉ dùng 1 lần, hạn chế tái sử dụng.', 'Chịu nhiệt tốt.', 'Không tái chế được.'], 1, 'Nhựa PET thường dùng cho chai nước, nên dùng 1 lần.'),
    m(1208, 'Gạch không nung được khuyến khích vì:', ['Giá cao.', 'Bảo vệ môi trường (không khói bụi).', 'Nhẹ hơn bông.', 'Dẫn điện.'], 1, 'Giảm ô nhiễm không khí.'),
    e(1209, 'Phân biệt vật liệu dẫn điện và cách điện. Cho ví dụ.', 'Dẫn điện: Cho dòng điện qua (Đồng, nhôm). Cách điện: Không cho dòng điện qua (Nhựa, cao su).', 'Tính chất vật lý.'),
    e(1210, 'Tại sao xoong nồi làm bằng kim loại còn quai làm bằng nhựa/gỗ?', 'Thân kim loại dẫn nhiệt tốt để nấu chín. Quai nhựa/gỗ cách nhiệt để cầm không bỏng.', 'Ứng dụng tính dẫn nhiệt.')
  ]
};

const LESSON_13: Lesson = {
  id: 13, title: 'BÀI 13: MỘT SỐ NGUYÊN LIỆU', questions: [
    m(1301, 'Nguyên liệu là gì?', ['Vật liệu đã qua chế biến.', 'Vật liệu tự nhiên (thô) chưa xử lý.', 'Chất thải.', 'Sản phẩm cuối cùng.'], 1, 'Định nghĩa nguyên liệu.'),
    m(1302, 'Đá vôi là nguyên liệu sản xuất:', ['Vôi sống, xi măng.', 'Gạch.', 'Kính.', 'Đồ gốm.'], 0, 'Thành phần CaCO3.'),
    m(1303, 'Quặng Bauxite dùng sản xuất kim loại nào?', ['Sắt.', 'Đồng.', 'Nhôm.', 'Vàng.'], 2, 'Bauxite chứa nhôm.'),
    m(1304, 'Mía là nguyên liệu sản xuất:', ['Đường ăn.', 'Muối.', 'Bột mì.', 'Dầu ăn.'], 0, 'Sản xuất đường saccharose.'),
    m(1305, 'Nguyên liệu hóa thạch không tái tạo là:', ['Gỗ.', 'Dầu thô.', 'Tre.', 'Mía.'], 1, 'Dầu mỏ mất triệu năm hình thành.'),
    m(1306, 'Quặng Apatit dùng sản xuất:', ['Phân lân.', 'Thuốc trừ sâu.', 'Xi măng.', 'Thép.'], 0, 'Cung cấp Photpho.'),
    e(1307, 'Phân biệt nguyên liệu và vật liệu qua ví dụ.', 'Nguyên liệu: Quặng sắt (tự nhiên). Vật liệu: Thép (chế tạo từ quặng) dùng trong xây dựng.', 'Mối quan hệ.'),
    e(1308, 'Tại sao không nên khai thác cát sỏi bừa bãi?', 'Gây sạt lở bờ sông, thay đổi dòng chảy, ảnh hưởng đê điều và môi trường.', 'Bảo vệ môi trường.')
  ]
};

const LESSON_14: Lesson = {
  id: 14, title: 'BÀI 14: MỘT SỐ NHIÊN LIỆU', questions: [
    m(1401, 'Nhiên liệu là gì?', ['Chất cháy được, tỏa nhiệt và phát sáng.', 'Vật liệu xây nhà.', 'Chất dẫn điện.', 'Chất không cháy.'], 0, 'Định nghĩa chất đốt.'),
    m(1402, 'Nhiên liệu hóa thạch gồm:', ['Than đá, dầu mỏ, khí thiên nhiên.', 'Củi, rơm.', 'Biogas.', 'Điện.'], 0, 'Hình thành từ xác sinh vật cổ đại.'),
    m(1403, 'Biogas sản xuất từ:', ['Khai thác mỏ.', 'Ủ chất thải hữu cơ.', 'Dầu mỏ.', 'Đá vôi.'], 1, 'Phân hủy kị khí chất thải.'),
    m(1404, 'Xăng E5 là:', ['100% xăng.', '95% xăng khoáng + 5% cồn sinh học.', '50% xăng + 50% nước.', 'Cồn.'], 1, 'Xăng sinh học thân thiện hơn.'),
    m(1405, 'Khí gây hiệu ứng nhà kính chủ yếu khi đốt nhiên liệu:', ['O2.', 'N2.', 'CO2.', 'H2.'], 2, 'Carbon dioxide.'),
    m(1406, 'Tại sao không đun bếp than trong phòng kín?', ['Tốn than.', 'Sinh khí độc CO gây ngạt.', 'Than không cháy.', 'Bẩn.'], 1, 'Khí CO tranh chấp O2 của máu.'),
    e(1407, 'Tại sao nói sử dụng nhiên liệu hóa thạch ảnh hưởng môi trường?', 'Thải khí CO2 gây hiệu ứng nhà kính, SO2/NOx gây mưa acid, bụi mịn.', 'Tác động môi trường.'),
    e(1408, 'Lợi ích của hầm Biogas?', 'Cung cấp nhiên liệu, xử lý chất thải chăn nuôi, giảm ô nhiễm, phụ phẩm làm phân bón.', 'Năng lượng sạch.')
  ]
};

const LESSON_15: Lesson = {
  id: 15, title: 'BÀI 15: MỘT SỐ LƯƠNG THỰC, THỰC PHẨM', questions: [
    m(1501, 'Nhóm lương thực chính của người Việt:', ['Thịt cá.', 'Gạo, ngô, khoai, sắn.', 'Rau quả.', 'Sữa.'], 1, 'Cung cấp tinh bột.'),
    m(1502, 'Lương thực cung cấp chủ yếu:', ['Protein.', 'Lipid.', 'Carbohydrate (đường bột).', 'Vitamin.'], 2, 'Năng lượng chính.'),
    m(1503, 'Thực phẩm chứa nhiều Protein:', ['Gạo.', 'Rau.', 'Thịt bò.', 'Mỡ.'], 2, 'Thịt là nguồn đạm.'),
    m(1504, 'Dấu hiệu thực phẩm hỏng:', ['Màu tươi.', 'Thơm.', 'Nấm mốc, mùi chua, nhớt.', 'Còn hạn.'], 2, 'Biến đổi chất lượng.'),
    m(1505, 'Thiếu Vitamin A gây bệnh:', ['Còi xương.', 'Quáng gà, khô mắt.', 'Bướu cổ.', 'Chảy máu răng.'], 1, 'Vai trò vitamin A.'),
    m(1506, 'Quy tắc "Ăn chín, uống sôi" để:', ['Làm mềm.', 'Tiêu diệt vi khuẩn, ký sinh trùng.', 'Tăng hương vị.', 'Tiết kiệm.'], 1, 'An toàn thực phẩm.'),
    e(1507, 'Phân biệt Lương thực và Thực phẩm.', 'Lương thực: Cung cấp tinh bột chính (Gạo, ngô). Thực phẩm: Khái niệm rộng hơn gồm cả món ăn khác (thịt, rau) cung cấp đủ dưỡng chất.', 'Khái niệm.'),
    e(1508, 'Nêu 4 nhóm chất dinh dưỡng.', 'Carbohydrate (Đường bột), Protein (Đạm), Lipid (Béo), Vitamin và Khoáng chất.', 'Dinh dưỡng cơ bản.')
  ]
};

const LESSON_16: Lesson = {
  id: 16, title: 'BÀI 16: HỖN HỢP CÁC CHẤT', questions: [
    m(1601, 'Bột mì vào nước khuấy đều thu được:', ['Nhũ tương.', 'Huyền phù.', 'Dung dịch.', 'Dung môi.'], 1, 'Chất rắn lơ lửng trong lỏng.'),
    m(1602, 'Chất tinh khiết là:', ['Chỉ có 1 chất duy nhất.', 'Nhiều chất.', 'Thay đổi tính chất.', 'Hỗn hợp.'], 0, 'Không lẫn tạp chất.'),
    m(1603, 'Dung dịch là:', ['2 chất lỏng.', 'Rắn và lỏng.', 'Khí và lỏng.', 'Hỗn hợp đồng nhất của chất tan và dung môi.'], 3, 'Định nghĩa dung dịch.'),
    m(1604, 'Sốt mayonnaise là ví dụ của:', ['Huyền phù.', 'Nhũ tương.', 'Dung dịch.', 'Chất tinh khiết.'], 1, 'Chất lỏng phân tán trong chất lỏng.'),
    m(1605, 'Nước ngọt có gas chứa khí gì?', ['Oxygen.', 'Nitrogen.', 'Carbon dioxide.', 'Hydrogen.'], 2, 'CO2 tạo gas.'),
    m(1606, 'Không khí là:', ['Một chất.', 'Đơn chất.', 'Hợp chất.', 'Một hỗn hợp.'], 3, 'Gồm N2, O2, ...'),
    e(1607, 'Phân biệt hỗn hợp đồng nhất và không đồng nhất.', 'Đồng nhất: Không thấy ranh giới (nước muối). Không đồng nhất: Thấy ranh giới/hạt chất (nước phù sa).', 'Phân loại hỗn hợp.'),
    e(1608, 'Xác định chất tan, dung môi trong nước đường.', 'Chất tan: Đường. Dung môi: Nước. Dung dịch: Nước đường.', 'Thành phần dung dịch.')
  ]
};

const LESSON_17: Lesson = {
  id: 17, title: 'BÀI 17: TÁCH CHẤT RA KHỎI HỖN HỢP', questions: [
    m(1701, 'Tách chất rắn không tan khỏi chất lỏng dùng:', ['Lọc.', 'Li tâm.', 'Chiết.', 'Cô cạn.'], 0, 'Dùng phễu và giấy lọc.'),
    m(1702, 'Tách dầu ăn khỏi nước dùng:', ['Lọc.', 'Li tâm.', 'Chiết.', 'Cô cạn.'], 2, 'Hai chất lỏng không tan, phân lớp.'),
    m(1703, 'Tách muối từ nước biển:', ['Lọc.', 'Bay hơi (Cô cạn).', 'Chiết.', 'Lắng.'], 1, 'Nước bay hơi để lại muối.'),
    m(1704, 'Tách rượu khỏi nước dùng:', ['Lọc.', 'Chưng cất.', 'Chiết.', 'Cô cạn.'], 1, 'Dựa vào nhiệt độ sôi khác nhau.'),
    m(1705, 'Khẩu trang có tác dụng:', ['Ngăn bụi, vi khuẩn (lọc khí).', 'Làm đẹp.', 'Giữ ấm.', 'Chống nắng.'], 0, 'Nguyên lý lọc.'),
    m(1706, 'Tách sắt khỏi hỗn hợp bột:', ['Hòa nước.', 'Dùng nam châm.', 'Sàng.', 'Đun nóng.'], 1, 'Sắt có từ tính.'),
    e(1707, 'Trình bày cách tách Cát và Muối.', '1. Hòa nước (muối tan, cát không). 2. Lọc lấy cát. 3. Cô cạn nước lọc thu muối.', 'Quy trình tách chất.'),
    e(1708, 'Nguyên tắc máy lọc nước gia đình?', 'Phương pháp lọc: Các lõi giữ lại cặn bẩn, vi khuẩn kích thước lớn hơn khe lọc.', 'Ứng dụng thực tế.')
  ]
};

const LESSON_18: Lesson = {
  id: 18, title: 'BÀI 18: TẾ BÀO – ĐƠN VỊ CƠ BẢN CỦA SỰ SỐNG', questions: [
    m(1801, 'Đơn vị cấu tạo cơ bản của sinh vật:', ['Cơ quan.', 'Hệ cơ quan.', 'Tế bào.', 'Mô.'], 2, 'Tế bào là nhỏ nhất.'),
    m(1802, 'Tại sao tế bào là đơn vị cơ bản?', ['Kích thước nhỏ.', 'Thực hiện đầy đủ quá trình sống cơ bản.', 'Cấu tạo mọi vật.', 'Không thấy bằng mắt.'], 1, 'Trao đổi chất, sinh trưởng, sinh sản...'),
    m(1803, 'Tế bào quan sát được bằng mắt thường:', ['Vi khuẩn.', 'Trứng cá chép.', 'Thần kinh.', 'Biểu bì lá.'], 1, 'Kích thước mm.'),
    m(1804, 'Tế bào thần kinh có hình:', ['Cầu.', 'Que.', 'Sao.', 'Đĩa.'], 2, 'Có sợi nhánh tua ra.'),
    m(1805, 'Dụng cụ quan sát vi khuẩn:', ['Kính lúp.', 'Kính hiển vi.', 'Kính cận.', 'Mắt thường.'], 1, 'Kích thước hiển vi.'),
    e(1806, 'Tế bào là gì? Tại sao là đơn vị cơ sở?', 'Là đơn vị cấu trúc nhỏ nhất. Là đơn vị cơ sở vì thực hiện được mọi hoạt động sống cơ bản.', 'Định nghĩa.'),
    e(1807, 'Phân biệt vật sống và vật không sống.', 'Vật sống cấu tạo từ tế bào, có trao đổi chất, lớn lên... Vật không sống thì không.', 'Đặc trưng sự sống.')
  ]
};

const LESSON_19: Lesson = {
  id: 19, title: 'BÀI 19: CẤU TẠO VÀ CHỨC NĂNG CÁC THÀNH PHẦN CỦA TẾ BÀO', questions: [
    m(1901, 'Thành phần có ở cả tế bào thực vật và động vật:', ['Lục lạp.', 'Thành tế bào.', 'Màng, chất tế bào, nhân.', 'Không bào lớn.'], 2, 'Cấu tạo chung nhân thực.'),
    m(1902, 'Chức năng màng tế bào:', ['Điều khiển.', 'Bảo vệ, kiểm soát chất ra vào.', 'Hoạt động sống.', 'Hình dạng.'], 1, 'Cổng kiểm soát.'),
    m(1903, 'Trung tâm điều khiển tế bào:', ['Nhân.', 'Chất tế bào.', 'Màng.', 'Lục lạp.'], 0, 'Chứa DNA.'),
    m(1904, 'Bào quan quang hợp ở thực vật:', ['Ti thể.', 'Không bào.', 'Lục lạp.', 'Ribosome.'], 2, 'Chứa diệp lục.'),
    m(1905, 'Khác biệt chính nhân sơ và nhân thực:', ['Nhân sơ chưa có màng nhân.', 'Nhân sơ không màng tế bào.', 'Nhân thực không chất tế bào.', 'Kích thước.'], 0, 'Vùng nhân vs Nhân hoàn chỉnh.'),
    m(1906, 'Thành phần giúp tế bào thực vật cứng cáp:', ['Màng.', 'Thành tế bào.', 'Chất tế bào.', 'Lục lạp.'], 1, 'Cellulose.'),
    e(1907, 'So sánh tế bào thực vật và động vật.', 'Giống: Màng, chất TB, nhân. Khác: Thực vật có thành TB, lục lạp, không bào lớn; Động vật không có.', 'So sánh.'),
    e(1908, 'Chức năng của nhân tế bào?', 'Chứa vật chất di truyền, điều khiển mọi hoạt động sống của tế bào.', 'Chức năng bào quan.')
  ]
};

const LESSON_20: Lesson = {
  id: 20, title: 'BÀI 20: SỰ LỚN LÊN VÀ SINH SẢN CỦA TẾ BÀO', questions: [
    m(2001, 'Sự lớn lên của tế bào là:', ['Tăng kích thước/khối lượng.', 'Tạo tế bào mới.', 'Di chuyển.', 'Chết đi.'], 0, 'Nhờ trao đổi chất.'),
    m(2002, '1 tế bào mẹ phân chia tạo ra:', ['1 con.', '2 con.', '3 con.', '4 con.'], 1, 'Phân đôi.'),
    m(2003, 'Cơ thể lớn lên nhờ:', ['Tế bào lớn lên.', 'Tế bào phân chia.', 'Cả lớn lên và phân chia.', 'Di chuyển.'], 2, 'Tăng kích thước và số lượng.'),
    m(2004, 'Tế bào mô phân sinh phân chia 3 lần tạo ra:', ['3.', '6.', '8.', '9.'], 2, '2^3 = 8.'),
    m(2005, 'Ý nghĩa sự sinh sản tế bào:', ['Cơ thể lớn lên.', 'Thay thế tế bào chết.', 'Sinh sản (đơn bào).', 'Tất cả.'], 3, 'Duy trì sự sống.'),
    e(2006, 'Mô tả quá trình phân chia tế bào động vật.', 'Phân chia nhân -> Màng tế bào thắt eo ở giữa chia tế bào chất -> 2 tế bào con.', 'Cơ chế phân bào.'),
    e(2007, 'Tại sao trẻ em cần ăn đủ chất?', 'Cung cấp nguyên liệu/năng lượng cho tế bào lớn lên và phân chia, giúp cơ thể tăng trưởng.', 'Liên hệ thực tế.')
  ]
};

const LESSON_21: Lesson = {
  id: 21, title: 'BÀI 21: THỰC HÀNH: QUAN SÁT VÀ PHÂN BIỆT MỘT SỐ LOẠI TẾ BÀO', questions: [
    m(2101, 'Thuốc nhuộm tế bào vảy hành:', ['Xanh methylene.', 'Cồn.', 'Nước muối.', 'Iodine (Iot).'], 3, 'Nhuộm nhân/vách thực vật.'),
    m(2102, 'Quan sát trứng cá bằng:', ['Kính hiển vi điện tử.', 'Mắt thường/Kính lúp.', 'Kính thiên văn.', 'Ống nhòm.'], 1, 'Kích thước mm.'),
    m(2103, 'Thuốc nhuộm tế bào niêm mạc miệng:', ['Xanh methylene.', 'Iodine.', 'Nước cất.', 'Giấm.'], 0, 'Nhuộm nhân động vật.'),
    m(2104, 'Thành phần nhìn rõ nhất ở tế bào vảy hành:', ['Nhân.', 'Thành tế bào.', 'Lục lạp.', 'Không bào.'], 1, 'Vách ngăn rõ rệt.'),
    m(2105, 'Tại sao đậy lamen nghiêng 45 độ?', ['Tránh vỡ.', 'Tránh bọt khí.', 'Tránh trôi.', 'Tránh tràn.'], 1, 'Kỹ thuật làm tiêu bản.'),
    e(2106, 'Các bước làm tiêu bản tế bào vảy hành.', '1. Nhỏ nước. 2. Bóc biểu bì. 3. Đặt mẫu. 4. Đậy lamen. 5. Nhuộm Iodine.', 'Quy trình.'),
    e(2107, 'Khác biệt hình dạng tế bào vảy hành và trứng cá?', 'Vảy hành đa giác xếp xít nhau (có thành). Trứng cá hình cầu rời rạc.', 'So sánh thực tế.')
  ]
};

const LESSON_22: Lesson = {
  id: 22, title: 'BÀI 22: CƠ THỂ SINH VẬT', questions: [
    m(2201, 'Cơ thể đơn bào cấu tạo từ:', ['Trăm tế bào.', 'Nghìn tế bào.', 'Một tế bào.', 'Một số tế bào.'], 2, 'Định nghĩa đơn bào.'),
    m(2202, 'Sinh vật đơn bào:', ['Con chó.', 'Trùng biến hình.', 'Ốc sên.', 'Cua.'], 1, 'Protozoa.'),
    m(2203, 'Sinh vật đa bào:', ['Vi khuẩn lam.', 'Trùng giày.', 'Tảo silic.', 'Cây quất.'], 3, 'Thực vật bậc cao.'),
    m(2204, 'Tế bào cơ thể đơn bào:', ['Không sinh sản.', 'Kích thước siêu hiển vi.', 'Chưa hoàn chỉnh.', 'Thực hiện đủ chức năng sống.'], 3, 'Đảm nhiệm mọi hoạt động.'),
    m(2205, 'Điểm khác biệt cơ bản đơn bào và đa bào:', ['Cấu tạo nhân.', 'Môi trường.', 'Số lượng tế bào.', 'Kích thước.'], 2, '1 vs Nhiều.'),
    e(2206, 'Phân biệt cơ thể đơn bào và đa bào. Ví dụ.', 'Đơn bào: 1 tế bào (Vi khuẩn, trùng giày). Đa bào: Nhiều tế bào (Người, cây).', 'Phân loại.'),
    e(2207, 'Tại sao ô tô dùng oxy thải khói nhưng không phải vật sống?', 'Không có cấu tạo tế bào, không tự lớn lên, sinh sản, cảm ứng tự nhiên.', 'Đặc trưng sống.')
  ]
};

const LESSON_23: Lesson = {
  id: 23, title: 'BÀI 23: TỔ CHỨC CƠ THỂ ĐA BÀO', questions: [
    m(2301, 'Cấp độ tổ chức từ thấp đến cao:', ['Tế bào->Mô->Cơ quan->Hệ cơ quan->Cơ thể.', 'Mô->TB->CQ->Hệ->Cơ thể.', 'TB->CQ->Mô->Hệ->Cơ thể.', 'Cơ thể->Hệ->CQ->Mô->TB.'], 0, 'Trình tự đúng.'),
    m(2302, 'Mô là:', ['Các tế bào giống nhau cùng chức năng.', 'Cơ quan.', 'Hệ cơ quan.', 'Cơ thể.'], 0, 'Định nghĩa mô.'),
    m(2303, 'Dạ dày là:', ['Tế bào.', 'Mô.', 'Cơ quan.', 'Hệ cơ quan.'], 2, 'Tập hợp các mô.'),
    m(2304, 'Hệ chồi thực vật gồm:', ['Rễ, thân.', 'Thân, lá, hoa, quả.', 'Hoa, quả.', 'Lá, rễ.'], 1, 'Phần trên mặt đất.'),
    m(2305, 'Mô thần kinh có chức năng:', ['Co dãn.', 'Dẫn truyền xung thần kinh.', 'Bảo vệ.', 'Nâng đỡ.'], 1, 'Chức năng đặc trưng.'),
    e(2306, 'Vẽ sơ đồ 5 cấp độ tổ chức.', 'Tế bào -> Mô -> Cơ quan -> Hệ cơ quan -> Cơ thể.', 'Hệ thống hóa.'),
    e(2307, 'Tại sao 1 cơ quan bị bệnh ảnh hưởng cả cơ thể?', 'Cơ thể là thể thống nhất, các hệ phối hợp nhau. Một bộ phận hỏng làm rối loạn quá trình chung (dinh dưỡng, thần kinh...).', 'Tính thống nhất.')
  ]
};

const LESSON_25: Lesson = {
  id: 25, title: 'BÀI 25: HỆ THỐNG PHÂN LOẠI SINH VẬT', questions: [
    m(2501, 'Ý nghĩa phân loại:', ['Gọi tên.', 'Đúng nhóm.', 'Thấy đa dạng.', 'Tất cả.'], 3, 'Mục đích.'),
    m(2502, 'Bậc phân loại:', ['Loài->Chi->Họ->Bộ->Lớp->Ngành->Giới.', 'Giới->...', 'Loài->Họ...', 'Chi...'], 0, 'Thấp đến cao.'),
    m(2503, '5 giới sinh vật:', ['3.', '4.', '5.', '6.'], 2, 'Whittaker.'),
    m(2504, 'Tên khoa học:', ['Tên chi (Hoa) + Tên loài (thường).', 'Loài+Chi.', 'Chi+Loài(thường).', 'Địa phương.'], 0, 'Quy tắc danh pháp.'),
    m(2505, 'Giới Khởi sinh:', ['Nhân thực.', 'Nhân sơ đơn bào.', 'Quang hợp.', 'Dị dưỡng.'], 1, 'Vi khuẩn.'),
    e(2506, 'Kể tên 5 giới và đặc điểm giới Khởi sinh.', 'Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật. Khởi sinh: Nhân sơ, đơn bào, nhỏ bé.', 'Hệ thống 5 giới.')
  ]
};

const LESSON_26: Lesson = {
  id: 26, title: 'BÀI 26: KHÓA LƯỠNG PHÂN', questions: [
    m(2601, 'Khóa lưỡng phân là:', ['Dựa trên màu sắc.', 'Dựa trên cặp đặc điểm đối lập để chia đôi.', 'Gọi tên 2 từ.', 'Dụng cụ.'], 1, 'Nguyên tắc chia đôi.'),
    m(2602, 'Dừng phân loại khi:', ['Chia 2 nhóm.', 'Mỗi nhóm còn 1 sinh vật.', 'Tìm ra tên.', 'Mô tả hết.'], 1, 'Đích cuối cùng.'),
    m(2603, 'Phân biệt Cá và Thỏ:', ['Kích thước.', 'Môi trường sống/Chân.', 'Màu.', 'Mắt.'], 1, 'Nước/Cạn hoặc Vây/Chân.'),
    m(2604, 'Phân biệt chuồn chuồn và nhện:', ['Cánh.', 'Chân.', 'Mắt.', 'Kích thước.'], 0, 'Chuồn chuồn có cánh.'),
    m(2605, 'Đặc điểm "Thân gỗ/Thân bò" phân biệt:', ['Cây hoa sữa/Rau má.', 'Lúa/Ngô.', 'Chó/Mèo.', 'Thông/Tùng.'], 0, 'Dạng thân.'),
    e(2606, 'Nguyên tắc xây dựng khóa lưỡng phân?', 'Tách tập hợp ban đầu thành 2 nhóm có đặc điểm đối lập. Tiếp tục tách đến khi mỗi nhóm còn 1 sinh vật.', 'Phương pháp.'),
    e(2607, 'Xây dựng khóa cho: Thỏ, Cá rô, Chim bồ câu, Sen.', '1. Di chuyển? (Không: Sen). 2. Có chân? (Không: Cá). 3. Biết bay? (Không: Thỏ, Có: Chim).', 'Vận dụng.')
  ]
};

const LESSON_27: Lesson = {
  id: 27, title: 'BÀI 27: VI KHUẨN', questions: [
    m(2701, 'Đặc điểm vi khuẩn:', ['Nhân thực.', 'Nhân sơ, đơn bào, hiển vi.', 'Chưa có tế bào.', 'Đa bào.'], 1, 'Prokaryote.'),
    m(2702, 'Hình dạng chính:', ['Que, xoắn, cầu.', 'Tròn, vuông, tam giác.', 'Sao, đĩa.', 'Khối.'], 0, 'Cocci, Bacilli, Spirilla.'),
    m(2703, 'Sinh sản bằng:', ['Hữu tính.', 'Phân đôi.', 'Nảy chồi.', 'Bào tử.'], 1, 'Trực phân.'),
    m(2704, 'Vai trò trong tự nhiên:', ['Phân hủy xác/thải.', 'Cung cấp O2.', 'Thức ăn.', 'Ô nhiễm.'], 0, 'Phân giải.'),
    m(2705, 'Vi khuẩn Lactic dùng để:', ['Muối dưa, sữa chua.', 'Thuốc trừ sâu.', 'Làm sạch nước.', 'Kháng sinh.'], 0, 'Lên men.'),
    e(2706, 'Cấu tạo tế bào vi khuẩn. Tại sao đơn giản nhất?', 'Thành, màng, chất TB, vùng nhân (không màng). Đơn giản vì là nhân sơ, ít bào quan.', 'Cấu trúc.'),
    e(2707, 'Tại sao không lạm dụng kháng sinh?', 'Gây kháng thuốc (nhờn thuốc), khó chữa trị về sau.', 'Y tế.')
  ]
};

const LESSON_29: Lesson = {
  id: 29, title: 'BÀI 29: VIRUS', questions: [
    m(2901, 'Virus là:', ['Vi khuẩn nhỏ.', 'Dạng sống chưa có cấu tạo tế bào, kí sinh bắt buộc.', 'Nấm.', 'Động vật.'], 1, 'Phi tế bào.'),
    m(2902, 'Kích thước:', ['Mắt thường.', 'Kính lúp.', 'Hiển vi quang học.', 'Siêu hiển vi (điện tử).'], 3, 'Nanomet.'),
    m(2903, 'Cấu tạo:', ['Màng, chất, nhân.', 'Vỏ protein, lõi di truyền.', 'Thành, màng, nhân.', 'Vỏ kitin.'], 1, 'Đơn giản.'),
    m(2904, 'Tại sao kí sinh bắt buộc?', ['Thích thế.', 'Chưa có cấu tạo tế bào, không tự trao đổi chất/sinh sản.', 'Sợ sáng.', 'Cần nhiệt.'], 1, 'Không tự sống được.'),
    m(2905, 'Bệnh do virus:', ['Sốt xuất huyết, HIV, Cúm, Covid.', 'Lao, Tả.', 'Nấm da.', 'Sốt rét.'], 0, 'Bệnh virus.'),
    m(2906, 'Vaccine vai trò:', ['Diệt virus.', 'Tạo miễn dịch chủ động.', 'Chữa bệnh.', 'Bổ sung chất.'], 1, 'Phòng bệnh.'),
    e(2907, 'Tại sao virus là ranh giới sống/không sống?', 'Ngoài vật chủ: như vật thể vô sinh (tinh thể). Trong vật chủ: nhân lên, biểu hiện sự sống.', 'Bản chất.'),
    e(2908, 'Thông điệp 5K là gì?', 'Khẩu trang, Khử khuẩn, Khoảng cách, Không tụ tập, Khai báo y tế.', 'Phòng Covid.')
  ]
};

const LESSON_30: Lesson = {
  id: 30, title: 'BÀI 30: NGUYÊN SINH VẬT', questions: [
    m(3001, 'Đặc điểm nguyên sinh vật:', ['Nhân thực, đa số đơn bào hiển vi.', 'Nhân sơ.', 'Chưa có tế bào.', 'Đa bào lớn.'], 0, 'Eukaryote đơn giản.'),
    m(3002, 'Kiết lị do:', ['Trùng kiết lị.', 'Sốt rét.', 'Trùng giày.', 'Trùng roi.'], 0, 'Entamoeba.'),
    m(3003, 'Trùng giày di chuyển bằng:', ['Chân giả.', 'Lông bơi.', 'Roi.', 'Tiêm mao.'], 1, 'Lông bơi quanh cơ thể.'),
    m(3004, 'Tảo lục sống ở:', ['Ruột.', 'Máu.', 'Ao hồ ẩm.', 'Không khí.'], 2, 'Môi trường nước.'),
    m(3005, 'Trung gian truyền sốt rét:', ['Muỗi Culex.', 'Muỗi Aedes.', 'Muỗi Anopheles.', 'Ruồi.'], 2, 'An-ô-phen.'),
    e(3006, 'Phân biệt sốt rét và kiết lị.', 'Sốt rét: Trùng sốt rét, lây qua muỗi (máu). Kiết lị: Trùng kiết lị, lây qua ăn uống (tiêu hóa).', 'Bệnh học.'),
    e(3007, 'Vai trò nguyên sinh vật.', 'Cung cấp O2 (tảo), thức ăn thủy sản. Gây bệnh (sốt rét).', 'Lợi/Hại.')
  ]
};

const LESSON_32: Lesson = {
  id: 32, title: 'BÀI 32: NẤM', questions: [
    m(3201, 'Nấm là:', ['Nhân sơ, dị dưỡng.', 'Nhân thực, dị dưỡng.', 'Nhân thực, tự dưỡng.', 'Nhân sơ, tự dưỡng.'], 1, 'Đặc điểm chung.'),
    m(3202, 'Nấm men là:', ['Đa bào.', 'Đơn bào.', 'Nhầy.', 'Độc.'], 1, 'Cấu tạo đơn giản.'),
    m(3203, 'Nấm rơm sinh sản bằng:', ['Bào tử đảm.', 'Bào tử túi.', 'Nảy chồi.', 'Phân đôi.'], 0, 'Nấm đảm.'),
    m(3204, 'Penicillin từ:', ['Nấm men.', 'Nấm mốc.', 'Linh chi.', 'Vi khuẩn.'], 1, 'Penicillium.'),
    m(3205, 'Thành tế bào nấm:', ['Cellulose.', 'Kitin.', 'Protein.', 'Lipid.'], 1, 'Chất cứng.'),
    e(3206, 'Phân biệt nấm túi và nấm đảm. Ví dụ.', 'Nấm túi: Bào tử trong túi (Men, mốc). Nấm đảm: Bào tử trên đảm/mũ (Rơm, hương).', 'Phân loại.'),
    e(3207, 'Vai trò của nấm.', 'Phân giải chất hữu cơ, thực phẩm, thuốc, lên men. Gây bệnh nấm, hỏng thức ăn.', 'Tổng quan.')
  ]
};

const LESSON_34: Lesson = {
  id: 34, title: 'BÀI 34: THỰC VẬT', questions: [
    m(3401, 'Thực vật có mạch, hạt trần:', ['Rêu.', 'Dương xỉ.', 'Hạt trần.', 'Hạt kín.'], 2, 'Thông.'),
    m(3402, 'Thực vật có hoa, quả:', ['Hạt kín.', 'Hạt trần.', 'Dương xỉ.', 'Rêu.'], 0, 'Tiến hóa nhất.'),
    m(3403, 'Rêu sinh sản bằng:', ['Hạt.', 'Bào tử.', 'Nón.', 'Hoa.'], 1, 'Đơn giản.'),
    m(3404, 'Dương xỉ khác Rêu:', ['Sống cạn.', 'Có rễ thật, mạch dẫn.', 'Diệp lục.', 'Bào tử.'], 1, 'Tiến hóa hơn.'),
    m(3405, 'Cơ quan sinh sản cây Thông:', ['Hoa.', 'Quả.', 'Nón.', 'Bào tử.'], 2, 'Nón đực/cái.'),
    e(3406, 'So sánh Rêu và Dương xỉ.', 'Rêu: Rễ giả, không mạch. Dương xỉ: Rễ thật, có mạch. Cả 2 sinh sản bằng bào tử.', 'Tiến hóa.'),
    e(3407, 'Tại sao gọi Hạt trần, Hạt kín?', 'Trần: Hạt lộ trên lá noãn. Kín: Hạt giấu trong quả.', 'Đặc điểm hạt.')
  ]
};

const LESSON_36: Lesson = {
  id: 36, title: 'BÀI 36: ĐỘNG VẬT', questions: [
    m(3601, 'Phân biệt động vật có/không xương sống:', ['Kích thước.', 'Xương cột sống.', 'Môi trường.', 'Di chuyển.'], 1, 'Cấu tạo xương.'),
    m(3602, 'Ngành lớn nhất:', ['Chân khớp.', 'Thân mềm.', 'Cá.', 'Thú.'], 0, 'Côn trùng, giáp xác...'),
    m(3603, 'Ruột khoang:', ['Thủy tức, Sứa.', 'Giun.', 'Tôm.', 'Ốc.'], 0, 'Đối xứng tỏa tròn.'),
    m(3604, 'Cá heo thuộc:', ['Cá.', 'Thú.', 'Lưỡng cư.', 'Bò sát.'], 1, 'Đẻ con, nuôi sữa.'),
    m(3605, 'Đặc điểm Lưỡng cư:', ['Da trần ẩm, sống 2 môi trường.', 'Da khô vảy.', 'Lông vũ.', 'Lông mao.'], 0, 'Ếch nhái.'),
    e(3606, 'Phân biệt có/không xương sống. Kể tên.', 'Không xương: Ruột khoang, Giun, Thân mềm, Chân khớp. Có xương: Cá, Lưỡng cư, Bò sát, Chim, Thú.', 'Hệ thống.'),
    e(3607, 'Tại sao cá voi là Thú?', 'Thở phổi, đẻ con, nuôi con bằng sữa, hằng nhiệt.', 'Đặc điểm thú.')
  ]
};

const LESSON_38: Lesson = {
  id: 38, title: 'BÀI 38: ĐA DẠNG SINH HỌC', questions: [
    m(3801, 'Đa dạng sinh học biểu hiện ở:', ['Số lượng loài.', 'Kích thước.', 'Màu.', 'Tuổi.'], 0, 'Phong phú loài.'),
    m(3802, 'Khu vực đa dạng nhất:', ['Hoang mạc.', 'Đài nguyên.', 'Rừng mưa nhiệt đới.', 'Đồng cỏ.'], 2, 'Điều kiện thuận lợi.'),
    m(3803, 'Nguyên nhân suy giảm:', ['Thiên tai.', 'Con người (phá rừng, săn bắt).', 'Biến đổi tự nhiên.', 'Dịch bệnh.'], 1, 'Tác động nhân sinh.'),
    m(3804, 'Sách Đỏ:', ['Động vật nuôi.', 'Loài nguy cấp cần bảo vệ.', 'Nấu ăn.', 'Lịch sử.'], 1, 'Danh sách báo động.'),
    m(3805, 'Vai trò:', ['Cân bằng hệ sinh thái.', 'Lương thực.', 'Cảnh quan.', 'Du lịch.'], 0, 'Ổn định tự nhiên.'),
    e(3806, 'Tại sao rừng nhiệt đới đa dạng hơn hoang mạc?', 'Khí hậu nóng ẩm, mưa nhiều thuận lợi thực vật -> động vật phát triển.', 'Môi trường.'),
    e(3807, 'Biện pháp bảo vệ.', 'Trồng rừng, khu bảo tồn, cấm săn bắt, tuyên truyền.', 'Hành động.')
  ]
};

const LESSON_40: Lesson = {
  id: 40, title: 'BÀI 40: LỰC LÀ GÌ?', questions: [
    m(4001, 'Lực là:', ['Vật nặng.', 'Sự đẩy/kéo của vật này lên vật khác.', 'Chuyển động.', 'Khối lượng.'], 1, 'Tác dụng cơ học.'),
    m(4002, 'Đẩy tạ là lực:', ['Đẩy.', 'Nén.', 'Kéo.', 'Uốn.'], 0, 'Tác dụng đẩy.'),
    m(4003, 'Lực làm bóng đổi hướng:', ['Biến đổi chuyển động.', 'Biến dạng.', 'Cả hai.', 'Không đổi.'], 0, 'Thay đổi vector vận tốc.'),
    m(4004, 'Lực tiếp xúc:', ['Không chạm.', 'Có tiếp xúc.', 'Xa nhau.', 'Hút.'], 1, 'Chạm vào nhau.'),
    m(4005, 'Lực không tiếp xúc:', ['Búa đóng đinh.', 'Tay đẩy cửa.', 'Trọng lực (Trái Đất hút táo).', 'Chân đá bóng.'], 2, 'Tác dụng xa.'),
    e(4006, 'Lực là gì? Ví dụ đẩy/kéo.', 'Tác dụng đẩy/kéo. Đẩy: Gió thổi buồm. Kéo: Trâu kéo cày.', 'Khái niệm.'),
    e(4007, 'Kết quả tác dụng lực.', 'Làm vật biến đổi chuyển động (nhanh, chậm, đổi hướng) hoặc biến dạng.', 'Hệ quả.')
  ]
};

const LESSON_41: Lesson = {
  id: 41, title: 'BÀI 41: BIỂU DIỄN LỰC', questions: [
    m(4101, 'Đơn vị lực:', ['kg.', 'm.', 'Newton (N).', 's.'], 2, 'Chuẩn SI.'),
    m(4102, 'Dụng cụ đo lực:', ['Cân.', 'Lực kế.', 'Thước.', 'Nhiệt kế.'], 1, 'Lực kế lò xo.'),
    m(4103, 'Mũi tên biểu diễn lực:', ['Gốc là điểm đặt.', 'Phương chiều trùng lực.', 'Độ dài tỉ lệ độ lớn.', 'Cả 3.'], 3, 'Quy tắc vẽ.'),
    m(4104, 'GHĐ của lực kế:', ['Độ chia nhỏ nhất.', 'Giá trị lớn nhất đo được.', 'Trọng lượng.', 'Khối lượng.'], 1, 'Max value.'),
    m(4105, 'Cầm lực kế:', ['Thẳng đứng.', 'Ngang.', 'Dọc theo phương lực đo.', 'Tùy ý.'], 2, 'Để lò xo không kẹt.'),
    e(4106, 'Các yếu tố của lực.', 'Điểm đặt, Phương, Chiều, Độ lớn.', 'Vector lực.'),
    e(4107, 'Cách đo lực.', 'Ước lượng -> Chọn lực kế -> Chỉnh số 0 -> Móc vật -> Đọc.', 'Thao tác.')
  ]
};

const LESSON_42: Lesson = {
  id: 42, title: 'BÀI 42: BIẾN DẠNG CỦA LÒ XO', questions: [
    m(4201, 'Biến dạng lò xo:', ['Dẻo.', 'Đàn hồi.', 'Không đàn hồi.', 'Vĩnh cửu.'], 1, 'Tự phục hồi.'),
    m(4202, 'Đặc điểm:', ['Thôi tác dụng -> Giữ nguyên.', 'Thôi tác dụng -> Về hình dạng cũ.', 'Luôn dãn.', 'Không về cũ.'], 1, 'Tính đàn hồi.'),
    m(4203, 'Độ dãn tỉ lệ với:', ['Chiều dài.', 'Khối lượng vật treo (Lực).', 'Màu.', 'Đường kính.'], 1, 'Định luật Hooke.'),
    m(4204, 'Treo 100g dãn 2cm, treo 200g dãn:', ['2cm.', '3cm.', '4cm.', '5cm.'], 2, 'Tỉ lệ thuận.'),
    m(4205, 'Giới hạn đàn hồi:', ['Mức biến dạng còn phục hồi được.', 'Dài nhất.', 'Nặng nhất.', 'Dãn nhất.'], 0, 'Quá giới hạn sẽ hỏng.'),
    e(4206, 'Biến dạng đàn hồi là gì? Ví dụ.', 'Vật tự trở về hình dạng cũ khi thôi tác dụng lực. VD: Lò xo, dây chun, bóng cao su.', 'Khái niệm.'),
    e(4207, 'Nguyên tắc lực kế.', 'Dựa trên độ dãn lò xo tỉ lệ thuận với lực tác dụng.', 'Ứng dụng.')
  ]
};

const LESSON_43: Lesson = {
  id: 43, title: 'BÀI 43: TRỌNG LỰC, LỰC HẤP DẪN', questions: [
    m(4301, 'Lực hấp dẫn:', ['Hút giữa các vật có khối lượng.', 'Đẩy.', 'Ma sát.', 'Đàn hồi.'], 0, 'Lực hút vũ trụ.'),
    m(4302, 'Trọng lượng:', ['Khối lượng.', 'Độ lớn lực hút Trái Đất.', 'Thể tích.', 'Kích thước.'], 1, 'P = mg.'),
    m(4303, 'Đơn vị trọng lượng:', ['kg.', 'g.', 'Newton (N).', 'm.'], 2, 'Lực.'),
    m(4304, 'Công thức P và m:', ['P=m.', 'P=10m.', 'P=m/10.', 'm=10P.'], 1, 'P=10m (gần đúng).'),
    m(4305, 'Phương chiều trọng lực:', ['Ngang.', 'Thẳng đứng, chiều từ trên xuống.', 'Lên.', 'Bất kì.'], 1, 'Hướng tâm Trái Đất.'),
    e(4306, 'Phân biệt khối lượng và trọng lượng.', 'Khối lượng: Lượng chất (kg), cố định. Trọng lượng: Lực hút (N), thay đổi theo vị trí.', 'Đại lượng.'),
    e(4307, 'Tính P của người 70kg.', 'P = 10 * 70 = 700N.', 'Bài tập.')
  ]
};

const LESSON_44: Lesson = {
  id: 44, title: 'BÀI 44: LỰC MA SÁT', questions: [
    m(4401, 'Ma sát xuất hiện:', ['Vật gây lực.', 'Bề mặt tiếp xúc.', 'Bên trong.', 'Không gian.'], 1, 'Tương tác bề mặt.'),
    m(4402, 'Ma sát trượt:', ['Vật đứng yên.', 'Vật trượt trên bề mặt vật khác.', 'Vật lăn.', 'Vật bay.'], 1, 'Trượt.'),
    m(4403, 'Ma sát nghỉ:', ['Làm vật nhanh.', 'Giữ vật đứng yên.', 'Trượt.', 'Lăn.'], 1, 'Cản trở bắt đầu chuyển động.'),
    m(4404, 'Giảm ma sát:', ['Làm nhẵn, bôi trơn, dùng ổ bi.', 'Làm nhám.', 'Tăng áp lực.', 'Mài.'], 0, 'Biện pháp.'),
    m(4405, 'Lốp xe có rãnh để:', ['Đẹp.', 'Tăng ma sát bám đường.', 'Giảm ma sát.', 'Tiết kiệm.'], 1, 'An toàn.'),
    e(4406, 'Phân biệt ma sát trượt và nghỉ.', 'Trượt: Vật trượt. Nghỉ: Giữ vật đứng yên trước lực tác dụng.', 'Loại ma sát.'),
    e(4407, 'Tại sao ổ bi giảm ma sát?', 'Chuyển ma sát trượt thành ma sát lăn (nhỏ hơn nhiều).', 'Kỹ thuật.')
  ]
};

const LESSON_45: Lesson = {
  id: 45, title: 'BÀI 45: LỰC CẢN CỦA NƯỚC', questions: [
    m(4501, 'Lực cản của nước:', ['Ma sát.', 'Cản trở chuyển động trong nước.', 'Hút.', 'Đàn hồi.'], 1, 'Lực lưu chất.'),
    m(4502, 'Phụ thuộc vào:', ['Diện tích mặt cản.', 'Màu.', 'Khối lượng.', 'Nhiệt độ.'], 0, 'Diện tích tiếp xúc.'),
    m(4503, 'Mũi tàu nhọn để:', ['Đẹp.', 'Giảm lực cản.', 'Tăng ma sát.', 'Tăng nặng.'], 1, 'Khí động học.'),
    m(4504, 'Hình dạng giảm cản tốt nhất:', ['Hộp.', 'Cầu.', 'Thon dài (dòng chảy).', 'Vuông.'], 2, 'Hình con cá.'),
    m(4505, 'So sánh cản nước và không khí:', ['Nước lớn hơn.', 'Không khí lớn hơn.', 'Bằng.', 'Không so được.'], 0, 'Mật độ nước lớn hơn.'),
    e(4506, 'Lực cản nước là gì? Phụ thuộc gì?', 'Lực nước cản trở vật. Phụ thuộc diện tích mặt cản và hình dạng.', 'Khái niệm.'),
    e(4507, 'Tại sao cá/tàu ngầm hình thon?', 'Giảm diện tích mặt cản, rẽ nước dễ dàng, bơi nhanh/tiết kiệm năng lượng.', 'Thích nghi.')
  ]
};

const LESSON_46: Lesson = {
  id: 46, title: 'CHỦ ĐỀ: NĂNG LƯỢNG (BÀI 46, 47, 48)', questions: [
    m(4601, 'Đơn vị năng lượng:', ['N.', 'kg.', 'Jun (J).', 'm.'], 2, 'SI.'),
    m(4602, 'Dây cung căng:', ['Cơ.', 'Động.', 'Hóa.', 'Thế năng đàn hồi.'], 3, 'Biến dạng.'),
    m(4603, 'Tan đá:', ['Sáng.', 'Âm.', 'Hóa.', 'Nhiệt.'], 3, 'Trạng thái.'),
    m(4604, 'Pin/Diêm:', ['Nhiệt.', 'Quang.', 'Hóa năng.', 'Cơ.'], 2, 'Liên kết hóa học.'),
    m(4605, 'Vật chuyển động có:', ['Quang.', 'Điện.', 'Nhiệt.', 'Động năng.'], 3, 'Do chuyển động.'),
    e(4606, 'Định luật bảo toàn năng lượng.', 'Năng lượng không tự sinh/mất, chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.', 'Định luật.')
  ]
};

const LESSON_47: Lesson = {
  id: 47, title: 'BÀI 47: SỰ CHUYỂN HÓA NĂNG LƯỢNG', questions: [
    m(4701, 'Quạt điện chuyển:', ['Cơ->Điện.', 'Điện->Hóa.', 'Nhiệt->Điện.', 'Điện->Cơ năng.'], 3, 'Mục đích làm mát.'),
    m(4702, 'Lò sưởi chuyển:', ['Cơ.', 'Điện->Nhiệt.', 'Hóa.', 'Quang.'], 1, 'Tỏa nhiệt.'),
    m(4703, 'Bóng nảy thấp dần do:', ['Bị hút.', 'Thế->Động.', 'Cơ năng chuyển thành Nhiệt (hao phí).', 'Công.'], 2, 'Ma sát.'),
    m(4704, 'Tuabin gió:', ['Động năng gió -> Điện.', 'Quang.', 'Hóa.', 'Mặt trời.'], 0, 'Phong điện.'),
    m(4705, 'Nồi cơm điện:', ['Cơ.', 'Điện->Nhiệt.', 'Hóa.', 'Quang.'], 1, 'Nấu chín.'),
    e(4706, 'Chuyển hóa khi ném vật lên?', 'Động năng chuyển thành Thế năng.', 'Cơ năng.'),
    e(4707, 'Định luật bảo toàn năng lượng.', 'Năng lượng không tự sinh/mất, chỉ chuyển từ dạng này sang dạng khác hoặc vật này sang vật khác.', 'Định luật.')
  ]
};

const LESSON_48: Lesson = {
  id: 48, title: 'BÀI 48: BÀI TẬP NĂNG LƯỢNG', questions: [
    m(4801, 'Vật ở cao nhất có:', ['Động năng max.', 'Thế năng max.', 'Thế năng 0.', 'Cơ năng 0.'], 1, 'h max -> Wt max.'),
    m(4802, 'Bàn là chuyển điện thành:', ['Hóa.', 'Nhiệt.', 'Quang.', 'Âm.'], 1, 'Làm nóng.'),
    m(4803, 'Pin mặt trời:', ['Quang->Nhiệt.', 'Quang->Điện.', 'Nhiệt->Điện.', 'Hóa->Điện.'], 1, 'Quang điện.'),
    m(4804, 'Xe tắt máy chạy thêm đoạn do:', ['Thế năng.', 'Động năng (Quán tính).', 'Nhiệt.', 'Hóa.'], 1, 'Còn vận tốc.'),
    m(4805, '1 cal = ? J:', ['1.', '1000.', '4,2.', '3600.'], 2, 'Quy đổi.'),
    e(4806, 'Tại sao không có động cơ vĩnh cửu?', 'Luôn có ma sát sinh nhiệt hao phí, năng lượng không tự sinh ra.', 'Bảo toàn năng lượng.'),
    e(4807, 'Tính công nâng cặp 100N lên 7m.', 'A = F.h = 100 * 7 = 700 J.', 'Bài toán.')
  ]
};

const LESSON_49: Lesson = {
  id: 49, title: 'BÀI 49: NĂNG LƯỢNG HAO PHÍ', questions: [
    m(4901, 'Khi dùng năng lượng:', ['Toàn bộ hữu ích.', 'Toàn bộ hao phí.', 'Một phần hữu ích, một phần hao phí.', 'Sinh thêm.'], 2, 'Thực tế.'),
    m(4902, 'Hao phí thường dạng:', ['Quang.', 'Nhiệt (và âm).', 'Điện.', 'Hóa.'], 1, 'Tỏa nhiệt.'),
    m(4903, 'Đèn sợi đốt hữu ích:', ['Nhiệt.', 'Quang.', 'Điện.', 'Hóa.'], 1, 'Sáng.'),
    m(4904, 'Hao phí sợi đốt:', ['Sáng.', 'Nhiệt.', 'Cơ.', 'Âm.'], 1, 'Nóng.'),
    m(4905, 'Quạt điện hao phí:', ['Động.', 'Nhiệt.', 'Quang.', 'Thế.'], 1, 'Nóng máy.'),
    e(4906, 'Năng lượng hao phí là gì?', 'Năng lượng không phục vụ mục đích chính (thường là nhiệt).', 'Khái niệm.'),
    e(4907, 'Đèn LED tiết kiệm hơn sợi đốt?', 'Hiệu suất quang năng cao hơn, tỏa nhiệt (hao phí) ít hơn.', 'So sánh.')
  ]
};

const LESSON_50: Lesson = {
  id: 50, title: 'BÀI 50: NĂNG LƯỢNG TÁI TẠO', questions: [
    m(5001, 'Năng lượng tái tạo:', ['Than.', 'Dầu.', 'Gió.', 'Khí tự nhiên.'], 2, 'Vô hạn.'),
    m(5002, 'Nguồn năng lượng không tái tạo:', ['Mặt trời.', 'Thủy triều.', 'Hóa thạch.', 'Địa nhiệt.'], 2, 'Hữu hạn.'),
    m(5003, 'Ưu điểm tái tạo:', ['Rẻ.', 'Liên tục bổ sung.', 'Dễ vận chuyển.', 'Không phụ thuộc thời tiết.'], 1, 'Bền vững.'),
    m(5004, 'Năng lượng địa nhiệt:', ['Thủy.', 'Lòng đất.', 'Gió.', 'Than.'], 1, 'Nhiệt Trái Đất.'),
    m(5005, 'Pin mặt trời biến:', ['Quang->Điện.', 'Nhiệt->Điện.', 'Hóa->Điện.', 'Cơ->Điện.'], 0, 'Trực tiếp.'),
    e(5006, 'Phân biệt tái tạo và không tái tạo.', 'Tái tạo: Bổ sung liên tục (Gió, Nắng). Không tái tạo: Mất triệu năm, cạn kiệt (Than, Dầu).', 'Nguồn.'),
    e(5007, 'Tại sao gọi là năng lượng sạch?', 'Ít hoặc không thải ra các chất độc hại gây ô nhiễm môi trường.', 'Môi trường.')
  ]
};

const LESSON_51: Lesson = {
  id: 51, title: 'BÀI 51: TIẾT KIỆM NĂNG LƯỢNG', questions: [
    m(5101, 'Tiết kiệm năng lượng giúp:', ['Giảm chi phí.', 'Bảo tồn tài nguyên.', 'Giảm ô nhiễm.', 'Tất cả.'], 3, 'Lợi ích.'),
    m(5102, 'Không tiết kiệm:', ['Tắt đèn.', 'Ánh sáng trời.', 'Bật điều hòa 16 độ.', 'Dùng LED.'], 2, 'Lãng phí.'),
    m(5103, 'Nhãn 5 sao:', ['Đắt.', 'Tốn điện.', 'Tiết kiệm nhất.', 'To.'], 2, 'Hiệu suất cao.'),
    m(5104, 'Tốn điện nhất:', ['Đèn.', 'Quạt.', 'Điều hòa/Bình nóng lạnh.', 'TV.'], 2, 'Công suất lớn.'),
    m(5105, 'Tiết kiệm xăng:', ['Phóng nhanh.', 'Non hơi.', 'Tắt máy khi dừng lâu.', 'Chở nặng.'], 2, 'Kỹ năng.'),
    e(5106, 'Tại sao cần tiết kiệm năng lượng?', 'Tiết kiệm tiền, bảo vệ tài nguyên, giảm ô nhiễm/biến đổi khí hậu.', 'Lý do.'),
    e(5107, 'Biện pháp tiết kiệm điện gia đình.', 'Tắt khi không dùng, dùng LED, tận dụng gió/nắng trời, dùng thiết bị tiết kiệm.', 'Hành động.')
  ]
};

const LESSON_52: Lesson = {
  id: 52, title: 'BÀI 52: CHUYỂN ĐỘNG NHÌN THẤY CỦA MẶT TRỜI. THIÊN THỂ', questions: [
    m(5201, 'Ngày đêm do:', ['MT quay.', 'TĐ tự quay quanh trục.', 'TĐ quay MT.', 'MT mọc.'], 1, 'Nguyên nhân.'),
    m(5202, 'MT mọc Đông lặn Tây do:', ['MT quay.', 'TĐ quay Tây-Đông.', 'TĐ quay Đông-Tây.', 'TĐ đứng.'], 1, 'Chuyển động thực.'),
    m(5203, 'Sáng 50% TĐ:', ['25%.', '75%.', '50%.', '80%.'], 2, 'Hình cầu.'),
    m(5204, 'Thiên thể là:', ['Sao.', 'Hành tinh.', 'Vật thể tự nhiên trong vũ trụ.', 'Vệ tinh nhân tạo.'], 2, 'Định nghĩa.'),
    m(5205, 'Sao là:', ['Tự phát sáng.', 'Hắt sáng.', 'Quay.', 'Đuôi.'], 0, 'Mặt Trời.'),
    e(5206, 'Giải thích ngày đêm.', 'TĐ hình cầu, MT chiếu 1 nửa (Ngày), 1 nửa tối (Đêm). TĐ quay nên luân phiên.', 'Hiện tượng.'),
    e(5207, 'Chuyển động nhìn thấy và thực.', 'Thực: TĐ quay Tây-Đông. Nhìn thấy: MT mọc Đông lặn Tây (ngược lại).', 'Phân biệt.')
  ]
};

const LESSON_53: Lesson = {
  id: 53, title: 'BÀI 53: MẶT TRĂNG', questions: [
    m(5301, 'Ánh sáng Trăng:', ['Tự phát.', 'Phản xạ MT.', 'Sao.', 'TĐ chiếu.'], 1, 'Vệ tinh.'),
    m(5302, 'Tuần trăng:', ['1 tuần.', '1 năm.', '1 tháng (Tuần trăng).', '1 ngày.'], 2, 'Pha.'),
    m(5303, 'Trăng tròn khi:', ['Trăng giữa.', 'TĐ nằm giữa.', 'Vuông.', 'Không chiếu.'], 1, 'Rằm.'),
    m(5304, 'Không trăng:', ['Trăng nằm giữa.', 'TĐ giữa.', 'Xa.', 'Tắt.'], 0, 'Mùng 1.'),
    m(5305, 'Chu kỳ:', ['15.', '29,5 ngày.', '27,3.', '365.'], 1, 'Tuần trăng.'),
    e(5306, 'Tại sao thấy Trăng?', 'Phản xạ ánh sáng Mặt Trời.', 'Quang học.'),
    e(5307, 'Nhật thực vs Nguyệt thực.', 'Nhật thực: Trăng giữa, che MT (Ban ngày). Nguyệt thực: TĐ giữa, che Trăng (Ban đêm).', 'Hiện tượng.')
  ]
};

const LESSON_54: Lesson = {
  id: 54, title: 'BÀI 54: HỆ MẶT TRỜI', questions: [
    m(5401, 'Hệ MT gồm:', ['MT, TĐ.', 'MT, 8 hành tinh.', 'MT, 8 hành tinh, tiểu HT, sao chổi...', 'Sao.'], 2, 'Cấu trúc.'),
    m(5402, 'Mặt Trời là:', ['Hành tinh.', 'Sao.', 'Vệ tinh.', 'Sao chổi.'], 1, 'Ngôi sao.'),
    m(5403, 'Số hành tinh:', ['7.', '8.', '9.', '10.'], 1, 'Hiện tại.'),
    m(5404, 'Gần MT nhất:', ['TĐ.', 'Kim.', 'Thủy.', 'Hỏa.'], 2, 'Sao Thủy.'),
    m(5405, 'Xa nhất:', ['Thiên.', 'Hải Vương.', 'Diêm.', 'Thổ.'], 1, 'Sao Hải Vương.'),
    e(5406, 'Sắp xếp hành tinh.', 'Thủy, Kim, Trái Đất, Hỏa, Mộc, Thổ, Thiên Vương, Hải Vương.', 'Thứ tự.'),
    e(5407, 'Sao chổi?', 'Khối khí băng bụi, đến gần MT có đuôi sáng.', 'Thiên thể.')
  ]
};

const LESSON_55: Lesson = {
  id: 55, title: 'BÀI 55: NGÂN HÀ', questions: [
    m(5501, 'Ngân Hà:', ['Hệ hành tinh.', 'Tập hợp tỉ sao.', 'Sao lớn.', 'Mây.'], 1, 'Galaxy.'),
    m(5502, 'Hình dạng trên:', ['Cầu.', 'Xoắn ốc.', 'Elip.', 'Thanh.'], 1, '4 vòng xoắn.'),
    m(5503, 'Hình dạng ngang:', ['Đĩa dẹt.', 'Tròn.', 'Vuông.', 'Trụ.'], 0, 'Phình giữa.'),
    m(5504, 'Vị trí Hệ MT:', ['Tâm.', 'Rìa vòng xoắn.', 'Ngoài.', 'Bề mặt.'], 1, '2/3 bán kính.'),
    m(5505, 'Dải Ngân Hà:', ['Sao chổi.', 'Sông Ngân.', 'Mây.', 'Cực quang.'], 1, 'Nhìn từ TĐ.'),
    e(5506, 'Năm ánh sáng là gì?', 'Quãng đường ánh sáng đi trong 1 năm (~9500 tỷ km). Dùng đo khoảng cách vũ trụ.', 'Đơn vị.')
  ]
};

export const LESSONS: Lesson[] = [
  ...LESSON_1_TO_11,
  LESSON_12, LESSON_13, LESSON_14, LESSON_15, LESSON_16, LESSON_17, LESSON_18, LESSON_19, LESSON_20,
  LESSON_21, LESSON_22, LESSON_23,
  // Skipped lessons without data: 24, 28, 31, 33, 35, 37, 39
  LESSON_25, LESSON_26, LESSON_27,
  LESSON_29, LESSON_30,
  LESSON_32,
  LESSON_34,
  LESSON_36,
  LESSON_38,
  LESSON_40, LESSON_41, LESSON_42, LESSON_43, LESSON_44, LESSON_45, LESSON_46, LESSON_47, LESSON_48, LESSON_49,
  LESSON_50, LESSON_51, LESSON_52, LESSON_53, LESSON_54, LESSON_55
];

export const EXAMS: Exam[] = [
  { id: 'mid-1', title: 'Kiểm tra Giữa Kì 1', description: 'Đánh giá kiến thức nửa đầu học kì 1', durationMinutes: 45, questions: EXAM_MID_1_QUESTIONS },
  { id: 'end-1', title: 'Kiểm tra Cuối Kì 1', description: 'Tổng hợp kiến thức học kì 1', durationMinutes: 60, questions: EXAM_END_1_QUESTIONS },
  { id: 'mid-2', title: 'Kiểm tra Giữa Kì 2', description: 'Đánh giá kiến thức nửa đầu học kì 2', durationMinutes: 45, questions: EXAM_MID_2_QUESTIONS },
  { id: 'end-2', title: 'Kiểm tra Cuối Kì 2', description: 'Tổng hợp kiến thức cả năm học', durationMinutes: 60, questions: EXAM_END_2_QUESTIONS },
];