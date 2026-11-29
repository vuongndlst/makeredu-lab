/* Ghi bài vào vở: bước "g:labN", nằm ngay trước trắc nghiệm.
   Mỗi phần: h (tiêu đề), rows [[lệnh, ý nghĩa]] (cột trái là code), li [dòng], code (chương trình mẫu), cap (chú thích dưới code).
   Code mẫu đã biên dịch thử cho Arduino Uno. */
const LAB_NOTES = {
  lab1: {
    title: "Lab 1. Đèn LED: tín hiệu ra digital",
    parts: [
      { h: "1. Bo mạch và module", li: [
        "Vi điều khiển ATmega328P lưu và chạy chương trình.",
        "Module 3 chân: G nối đất (0 V), V nối nguồn (5 V), S nhận tín hiệu.",
        "Cổng cắm module (D9) và số chân trong code (9) phải giống nhau."] },
      { h: "2. Lệnh", rows: [
        ["pinMode(9, OUTPUT);", "Khai báo chân 9 là đầu ra."],
        ["digitalWrite(9, HIGH);", "Chân 9 lên 5 V: LED sáng."],
        ["digitalWrite(9, LOW);", "Chân 9 về 0 V: LED tắt."],
        ["delay(1000);", "Chờ 1000 ms = 1 giây."]] },
      { h: "3. Cấu trúc chương trình", li: [
        "setup(): chạy 1 lần khi bo có điện.",
        "loop(): chạy lặp lại mãi.",
        "Mỗi câu lệnh kết thúc bằng dấu ;"] },
      { h: "4. Chương trình Blink (LED ở D9)", code: "void setup() {\n  pinMode(9, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(9, HIGH);\n  delay(1000);\n  digitalWrite(9, LOW);\n  delay(1000);\n}", cap: "Đổi nhịp nháy: sửa số trong delay." },
    ],
  },
  lab2: {
    title: "Lab 2. Nút nhấn và biến trở: tín hiệu vào",
    parts: [
      { h: "1. Hai loại tín hiệu vào", rows: [
        ["Digital", "2 mức: HIGH hoặc LOW. Ví dụ: nút nhấn."],
        ["Analog", "Nhiều mức: số từ 0 đến 1023. Ví dụ: biến trở. Cắm cổng A0 đến A5."]] },
      { h: "2. Lệnh", rows: [
        ["pinMode(12, INPUT);", "Khai báo chân 12 là đầu vào."],
        ["digitalRead(12)", "Đọc nút: nhấn cho HIGH, thả cho LOW (module MakerEdu)."],
        ["analogRead(A2)", "Đọc biến trở: số từ 0 đến 1023."],
        ["Serial.begin(9600);", "Mở Serial Monitor, tốc độ 9600 (đặt trong setup)."],
        ["Serial.println(x);", "In giá trị x rồi xuống dòng."]] },
      { h: "3. Câu lệnh if, else", li: [
        "if (điều kiện) { lệnh khi đúng } else { lệnh khi sai }",
        "Dấu == là so sánh bằng. Dấu = là gán giá trị."] },
      { h: "4. Chương trình mẫu: nút bật đèn, in số biến trở", code: "void setup() {\n  pinMode(12, INPUT);\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int buttonState = digitalRead(12);\n  int value = analogRead(A2);\n  Serial.println(value);\n  if (buttonState == HIGH) {\n    digitalWrite(9, HIGH);\n  } else {\n    digitalWrite(9, LOW);\n  }\n  delay(100);\n}" },
    ],
  },
  lab3: {
    title: "Lab 3. Cảm biến ánh sáng: ngưỡng và so sánh",
    parts: [
      { h: "1. Cảm biến ánh sáng MakerEdu", li: [
        "Cho tín hiệu analog, đọc bằng analogRead(A1).",
        "Càng tối thì số càng lớn; càng sáng thì số càng nhỏ."] },
      { h: "2. Ngưỡng", li: [
        "Ngưỡng là số mốc chia 2 trường hợp, ví dụ sáng và tối.",
        "Cách chọn: đo trên mạch thật, lấy số nằm giữa số lúc sáng và số lúc tối.",
        "Ví dụ: sáng 100, tối 500, chọn ngưỡng 300."] },
      { h: "3. Phép so sánh", rows: [
        ["> <", "Lớn hơn, nhỏ hơn."],
        [">= <=", "Lớn hơn hoặc bằng, nhỏ hơn hoặc bằng."],
        ["== !=", "Bằng, khác."],
        ["if ... else if ... else", "Máy chạy nhánh đúng đầu tiên. Đặt điều kiện chặt hơn lên trước."]] },
      { h: "4. Chương trình mẫu: đèn tự bật khi tối", code: "int nguong = 300;   // thay bằng số nhóm đo\n\nvoid setup() {\n  pinMode(9, OUTPUT);\n}\n\nvoid loop() {\n  int lightValue = analogRead(A1);\n  if (lightValue > nguong) {   // tối\n    digitalWrite(9, HIGH);\n  } else {                     // sáng\n    digitalWrite(9, LOW);\n  }\n  delay(200);\n}", cap: "Lỗi hay gặp: viết ngược dấu > thành <, đèn bật khi phòng sáng." },
    ],
  },
  lab4: {
    title: "Lab 4. Cảm biến lửa và còi: mạch báo cháy",
    parts: [
      { h: "1. Cảm biến lửa", li: [
        "Nhận ánh sáng hồng ngoại do lửa phát ra; đọc bằng analogRead(A0).",
        "Có lửa thì số NHỎ đi, nên điều kiện có lửa dùng dấu <.",
        "An toàn: chỉ thử nến khi có giáo viên, nến cách cảm biến từ 20 cm trở lên."] },
      { h: "2. Lệnh điều khiển còi", rows: [
        ["tone(11, 1000);", "Còi ở chân 11 kêu, tần số 1000 Hz. Tần số lớn hơn: tiếng cao hơn."],
        ["noTone(11);", "Còi im."]] },
      { h: "3. Hệ thống cảnh báo", li: [
        "Đo cảm biến, so với ngưỡng, rồi bật hoặc tắt đèn và còi.",
        "Nhánh nào bật thiết bị thì nhánh còn lại phải tắt thiết bị đó."] },
      { h: "4. Chương trình mẫu: báo cháy", code: "int nguong = 400;   // thay bằng số nhóm đo\n\nvoid setup() {\n  pinMode(9, OUTPUT);\n  pinMode(11, OUTPUT);\n}\n\nvoid loop() {\n  int flameValue = analogRead(A0);\n  if (flameValue < nguong) {   // có lửa\n    digitalWrite(9, HIGH);\n    tone(11, 1000);\n  } else {                     // không có lửa\n    digitalWrite(9, LOW);\n    noTone(11);\n  }\n}" },
    ],
  },
  lab5: {
    title: "Lab 5. Cảm biến siêu âm: đo khoảng cách",
    parts: [
      { h: "1. Cảm biến siêu âm (cổng D12,13)", rows: [
        ["Trig (chân 13)", "Phát sóng siêu âm khi nhận xung dài 10 micro giây."],
        ["Echo (chân 12)", "Nhận sóng dội về từ vật."]] },
      { h: "2. Đo thời gian và đổi ra cm", rows: [
        ["pulseIn(12, HIGH, 30000)", "Đo thời gian sóng đi và về, đơn vị micro giây. Không có vật: trả về 0."],
        ["thoiGian * 0.034 / 2", "Khoảng cách (cm). 0,034 cm/µs là tốc độ âm thanh. Chia 2 vì sóng đi rồi về."]] },
      { h: "3. Ví dụ tính", li: [
        "Đo được 1000 µs: 1000 × 0,034 ÷ 2 = 17 cm."] },
      { h: "4. Chương trình mẫu: in khoảng cách", code: "void setup() {\n  pinMode(13, OUTPUT);   // Trig\n  pinMode(12, INPUT);    // Echo\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, LOW);\n  delayMicroseconds(2);\n  digitalWrite(13, HIGH);   // phát xung\n  delayMicroseconds(10);    // dài 10 micro giây\n  digitalWrite(13, LOW);\n  long thoiGian = pulseIn(12, HIGH, 30000);\n  int khoangCach = thoiGian * 0.034 / 2;\n  Serial.println(khoangCach);\n  delay(200);\n}" },
    ],
  },
};
