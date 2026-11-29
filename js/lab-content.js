/* Nội dung lab: lý thuyết, trắc nghiệm, bài nhóm. Văn phong cho học sinh lớp 8, gọi "con". */
"use strict";
const LAB_CONTENT = {
  lab1: {
    theory: [
      { title: "Arduino là gì?", img: ["img/uno.jpg", "Vietduino Uno: (1) cổng USB-C, (2) nút RESET, (3) chân digital, (4) đèn nguồn, (5) vi điều khiển, (6) chân analog, (7) jack nguồn."],
        p: ["Arduino là một bo mạch có vi điều khiển. Vi điều khiển là một máy tính rất nhỏ: nó chạy chương trình con nạp vào, đọc tín hiệu từ cảm biến và bật tắt các thiết bị.",
            "Bộ kit của lớp dùng Vietduino Uno, một bo tương thích với Arduino Uno. Chương trình viết cho Arduino Uno chạy được trên Vietduino Uno."],
        q: { text: "Bộ phận nào trên bo mạch chạy chương trình con nạp vào?", opts: ["Vi điều khiển ATmega328P", "Cổng USB-C", "Đèn báo nguồn ON", "Nút RESET"], why: "Vi điều khiển (số 5 trên ảnh) lưu và chạy chương trình. Cổng USB-C chỉ cấp điện và truyền chương trình vào bo." } },
      { title: "Shield và module 3 chân", img: ["img/kit.jpg", "Shield gắn trên Uno. Mỗi module nối với shield bằng một sợi cáp 3 màu."],
        p: ["Shield là tấm mạch gắn lên trên Uno. Mỗi cổng trên shield có 3 chân: G (đất, 0 V), V (nguồn 5 V) và S (tín hiệu). Module LED, còi, cảm biến cũng có đủ 3 chân G, V, S.",
            "Cáp 3 màu nối module với shield: dây đen vào G, dây đỏ vào V, dây vàng vào S. Tên cổng (D9, D10, A0...) cho biết số chân con dùng trong code."],
        q: { text: "Module LED cắm vào cổng D9. Trong code, con điều khiển LED bằng chân số mấy?", opts: ["9", "3", "1", "0"], why: "D9 nghĩa là chân digital số 9, nên trong code con dùng số 9." } },
      { title: "Đầu ra digital: HIGH và LOW", sim: "led",
        p: ["Chân digital chỉ có hai mức: HIGH (5 V) và LOW (0 V). Muốn dùng một chân để xuất điện ra, con khai báo chân đó là đầu ra bằng lệnh pinMode.",
            "Bấm nút trong khung mô phỏng để đổi mức tín hiệu ở chân 9."],
        code: "pinMode(9, OUTPUT);     // chân 9 là đầu ra\ndigitalWrite(9, HIGH);  // 5 V: LED sáng\ndigitalWrite(9, LOW);   // 0 V: LED tắt",
        q: { text: "Lệnh digitalWrite(9, LOW) làm gì?", opts: ["Đưa chân 9 về 0 V, LED tắt", "Đưa chân 9 lên 5 V, LED sáng", "Khai báo chân 9 là đầu vào", "Chờ 9 mili giây"], why: "LOW là mức 0 V. Không có dòng điện chạy qua nên LED tắt." } },
      { title: "setup(), loop() và delay()",
        p: ["Mọi chương trình Arduino có hai hàm. setup() chạy một lần khi bo vừa có điện, dùng để khai báo. loop() chạy lặp lại liên tục cho tới khi ngắt điện.",
            "delay(1000) làm chương trình dừng 1000 mili giây, tức 1 giây. Nhờ có delay, mắt người kịp thấy đèn sáng rồi tắt."],
        code: "void setup() {\n  pinMode(9, OUTPUT);     // chạy 1 lần\n}\n\nvoid loop() {             // lặp lại mãi\n  digitalWrite(9, HIGH);\n  delay(1000);            // chờ 1 giây\n  digitalWrite(9, LOW);\n  delay(1000);\n}",
        q: { text: "Muốn LED sáng 0,5 giây rồi tắt 0,5 giây, con dùng lệnh delay nào?", opts: ["delay(500)", "delay(5)", "delay(50)", "delay(0.5)"], why: "1 giây = 1000 mili giây, nên 0,5 giây = 500 mili giây." } },
    ],
    pass: 4,
    quiz: [
      { text: "Lệnh nào khai báo chân 9 là đầu ra?", opts: ["pinMode(9, OUTPUT);", "digitalWrite(9, OUTPUT);", "pinMode(OUTPUT, 9);", "digitalWrite(9, HIGH);"], why: "Cách viết: pinMode(số chân, chế độ). Số chân viết trước, OUTPUT viết sau." },
      { text: "Trong mỗi lần lặp của loop(), LED ở chân 9 sáng bao lâu?", code: "digitalWrite(9, HIGH);\ndelay(200);\ndigitalWrite(9, LOW);\ndelay(800);", opts: ["0,2 giây", "0,8 giây", "1 giây", "2 giây"], why: "LED sáng từ lệnh HIGH tới lệnh LOW, tức trong delay(200) = 0,2 giây." },
      { text: "LED cắm ở cổng D10 nhưng code ghi digitalWrite(9, HIGH). Kết quả là gì?", opts: ["LED không sáng vì code điều khiển chân 9", "LED vẫn sáng bình thường", "Arduino IDE báo lỗi khi nạp", "Bo mạch bị hỏng"], why: "Code chỉ đưa điện ra chân 9, chân 10 không có điện. Arduino IDE không biết LED cắm ở đâu nên không báo lỗi." },
      { text: "Đoạn code nào chạy lặp lại liên tục?", opts: ["Code trong loop()", "Code trong setup()", "Dòng pinMode", "Dòng đầu tiên của chương trình"], why: "setup() chạy một lần; loop() lặp lại liên tục." },
      { text: "Khi nối module bằng cáp 3 màu, dây đen phải cắm vào chân nào?", opts: ["G (đất, 0 V)", "V (nguồn 5 V)", "S (tín hiệu)", "Chân nào cũng được"], why: "Dây đen là dây đất, nối vào G. Cắm sai có thể làm chập mạch." },
    ],
  },
};

/* Bài nhóm: không có liên kết từ trang chủ. Giáo viên gửi link trong assignment Canvas. */
const GROUP_TASKS = {
  "nhom1-r8d4k": { lab: "lab1", title: "Bài nhóm Lab 1: Đèn luân phiên",
    levels: [
      { id: "co-ban", name: "Cơ bản", preset: "g1a",
        req: "Lắp LED đỏ ở D9 và LED xanh ở D10. Viết chương trình cho hai LED sáng luân phiên: LED đỏ sáng 1 giây (LED xanh tắt), rồi LED xanh sáng 1 giây (LED đỏ tắt), lặp lại liên tục.",
        hints: [
          { name: "Các bước", lines: ["1. Trong setup(): khai báo chân 9 và chân 10 là đầu ra.", "2. Trong loop(): bật LED đỏ, tắt LED xanh, rồi chờ 1 giây.", "3. Tiếp theo: tắt LED đỏ, bật LED xanh, rồi chờ 1 giây.", "4. loop() tự lặp lại, không cần viết thêm vòng lặp."] },
          { name: "Lệnh cần dùng", lines: ["pinMode(chân, OUTPUT);       khai báo đầu ra", "digitalWrite(chân, HIGH);    bật (5 V)", "digitalWrite(chân, LOW);     tắt (0 V)", "delay(số mili giây);         chờ", "Mỗi câu lệnh kết thúc bằng dấu ;"] },
          { name: "Khung code", code: true, lines: ["void setup() {", "  pinMode(9, ______);", "  pinMode(___, OUTPUT);", "}", "", "void loop() {", "  digitalWrite(9, HIGH);", "  digitalWrite(10, ____);", "  delay(______);", "  // Con tự viết nửa còn lại:", "  // tắt LED đỏ, bật LED xanh, chờ 1 giây", "}"] },
        ] },
      { id: "nang-cao", name: "Nâng cao", preset: "g1b",
        req: "Đèn giao thông: LED đỏ ở D9, LED vàng ở D10, LED xanh ở D11. Đỏ sáng 5 giây, rồi xanh sáng 3 giây, rồi vàng sáng 2 giây, lặp lại. Mỗi lúc chỉ một đèn sáng. Sáng tạo (tuỳ chọn): thêm chế độ ban đêm, đèn vàng nhấp nháy.",
        hints: [
          { name: "Các bước", lines: ["1. Khai báo 3 chân 9, 10, 11 là đầu ra.", "2. Pha đỏ: chỉ LED đỏ sáng, chờ 5 giây.", "3. Pha xanh: chỉ LED xanh sáng, chờ 3 giây.", "4. Pha vàng: chỉ LED vàng sáng, chờ 2 giây.", "5. Mỗi pha phải tắt hai đèn còn lại."] },
          { name: "Lệnh cần dùng", lines: ["Mỗi pha gồm 3 lệnh digitalWrite và 1 lệnh delay.", "5 giây = 5000 mili giây.", "Chế độ ban đêm (sáng tạo): dùng vòng lặp for", "để đèn vàng bật, tắt nhiều lần."] },
          { name: "Khung code", code: true, lines: ["void loop() {", "  // Pha đỏ", "  digitalWrite(9, HIGH);", "  digitalWrite(10, LOW);", "  digitalWrite(11, ____);", "  delay(______);", "", "  // Pha xanh: con tự viết", "", "  // Pha vàng: con tự viết", "}"] },
        ] },
    ] },
};
