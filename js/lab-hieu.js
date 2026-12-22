/* Bước "Đọc hiểu code" (h:labN) của phần học cá nhân: học sinh đọc code có đánh số dòng rồi trả lời, KHÔNG phải viết hay sửa code.
   Thay cho hai nhiệm vụ "đổi code" và "sửa lỗi" cũ (thầy chốt 22/12/2026: phần cá nhân để hiểu kiến thức, thực hành để dành cho nhóm).
   code: mỗi phần tử là một dòng. q: dong = các dòng được tô sáng (đếm từ 1); opts[0] luôn là đáp án đúng, web tự xáo.
   Code đã biên dịch thử cho Arduino Uno. */
"use strict";
const LAB_HIEU = {
  lab1: { ten: "Code Blink, LED ở cổng D9", code: [
    "void setup() {", "  pinMode(9, OUTPUT);", "}", "", "void loop() {", "  digitalWrite(9, HIGH);", "  delay(1000);", "  digitalWrite(9, LOW);", "  delay(1000);", "}"],
    q: [
      { dong: [6, 7], text: "Hai dòng 6 và 7 làm gì?", opts: ["Bật LED, giữ LED sáng 1 giây", "Bật LED rồi tắt ngay lập tức", "Chờ 1 giây rồi mới bật LED", "Tắt LED, chờ 1 giây"],
        hint: "Dòng 6 đưa chân 9 lên mức nào? Trong lúc delay, LED có đổi trạng thái không?", why: "Dòng 6 bật LED. Dòng 7 dừng chương trình 1000 mili giây, LED vẫn sáng trong lúc đó." },
      { dong: [9, 10], text: "Chạy xong dòng 9, bo chạy tiếp dòng nào?", opts: ["Dòng 6, lệnh đầu tiên của loop()", "Dòng 2, lệnh đầu tiên của setup()", "Không chạy nữa, chương trình dừng", "Dòng 8, lệnh ngay phía trên"],
        hint: "loop() nghĩa là vòng lặp. setup() chạy mấy lần?", why: "loop() lặp lại mãi nên bo quay về dòng 6. setup() chỉ chạy một lần khi bo có điện." },
      { dong: [7, 9], text: "Đèn hiệu nháy ngắn: sáng 0,2 giây, tắt 0,8 giây. Cần đổi số nào?", opts: ["Dòng 7 thành 200, dòng 9 thành 800", "Dòng 7 thành 800, dòng 9 thành 200", "Cả dòng 7 và dòng 9 thành 200", "Dòng 7 thành 2, dòng 9 thành 8"],
        hint: "delay nào nằm sau lệnh bật LED? 0,2 giây bằng bao nhiêu mili giây?", why: "Dòng 7 là thời gian LED sáng, dòng 9 là thời gian LED tắt. 0,2 giây = 200 mili giây." },
      { dong: [2], text: "Bạn An quên viết dòng 2. LED thế nào?", opts: ["Sáng rất mờ, vì chân 9 chưa là đầu ra", "Sáng rõ, vì LED đã cắm đúng cổng D9", "Sáng mãi, vì thiếu lệnh tắt LED", "Không nạp được code vào bo mạch"],
        hint: "Dòng 2 khai báo điều gì cho chân 9? Xem lại thẻ HIGH và LOW.", why: "Thiếu pinMode(9, OUTPUT), chân 9 không cấp đủ dòng điện nên LED chỉ sáng rất mờ." },
    ] },
  lab3: { ten: "Đèn ngủ tự động: cảm biến ở A1, LED ở D9", code: [
    "void setup() {", "  pinMode(9, OUTPUT);", "  Serial.begin(9600);", "}", "", "void loop() {", "  int lightValue = analogRead(A1);", "  Serial.println(lightValue);", "  if (lightValue > 300) {", "    digitalWrite(9, HIGH);", "  } else {", "    digitalWrite(9, LOW);", "  }", "  delay(200);", "}"],
    q: [
      { dong: [7, 8], text: "Hai dòng 7 và 8 làm gì?", opts: ["Đọc cảm biến, rồi in số lên Serial Monitor", "Bật LED, rồi in chữ lên Serial Monitor", "Chọn ngưỡng, rồi so sánh với cảm biến", "Mở kết nối Serial với tốc độ 9600"],
        hint: "analogRead(A1) lấy số từ đâu? Lệnh println làm gì với số đó?", why: "Dòng 7 đọc cảm biến và cất số vào lightValue. Dòng 8 in số đó lên Serial Monitor." },
      { dong: [9, 10, 11, 12], text: "Phòng đang sáng, lightValue bằng 120. Lệnh nào chạy?", opts: ["Dòng 12: LED tắt", "Dòng 10: LED sáng", "Cả dòng 10 và dòng 12", "Không chạy dòng nào"],
        hint: "Thay 120 vào điều kiện ở dòng 9. Đúng hay sai?", why: "120 > 300 là sai, nên bo bỏ qua dòng 10 và chạy nhánh else ở dòng 12." },
      { dong: [9], text: "Lúc chạng vạng số từ 300 đến 440, tối hẳn thì trên 460. Muốn đèn chỉ bật khi tối hẳn, đổi dòng 9 thế nào?", opts: ["Đổi 300 thành 450", "Đổi 300 thành 200", "Đổi 300 thành 1023", "Đổi dấu > thành dấu <"],
        hint: "Ngưỡng phải lớn hơn mọi số lúc chạng vạng và nhỏ hơn số lúc tối hẳn.", why: "450 nằm giữa 440 và 460: chạng vạng thì điều kiện sai, tối hẳn thì điều kiện đúng." },
      { dong: [9], text: "Dòng 9 bị viết nhầm thành lightValue < 300. Đèn chạy thế nào?", opts: ["Sáng khi phòng sáng, tắt khi phòng tối", "Sáng khi phòng tối, tắt khi phòng sáng", "Luôn sáng, dù phòng sáng hay tối", "Luôn tắt, dù phòng sáng hay tối"],
        hint: "Phòng sáng thì số nhỏ hay lớn? Số đó có nhỏ hơn 300 không?", why: "Phòng sáng thì số nhỏ hơn 300 nên đèn bật. Đèn chạy ngược với yêu cầu." },
    ] },
  lab4: { ten: "Mạch báo cháy: cảm biến ở A0, LED ở D9, còi ở D11", code: [
    "void setup() {", "  pinMode(9, OUTPUT);", "  pinMode(11, OUTPUT);", "}", "", "void loop() {", "  int flameValue = analogRead(A0);", "  if (flameValue < 300) {", "    digitalWrite(9, HIGH);", "    tone(11, 1000);", "  } else {", "    digitalWrite(9, LOW);", "    noTone(11);", "  }", "  delay(100);", "}"],
    q: [
      { dong: [8, 9, 10], text: "Khi nào dòng 9 và dòng 10 chạy?", opts: ["Khi số đọc được nhỏ hơn 300, tức là có lửa", "Khi số đọc được lớn hơn 300, tức là có lửa", "Khi bo vừa được cắm điện, chạy một lần", "Mỗi lần loop() lặp lại, lúc nào cũng chạy"],
        hint: "Đọc điều kiện ở dòng 8. Với cảm biến MakerEdu, có lửa thì số lớn hay nhỏ?", why: "Dòng 9 và 10 nằm trong nhánh if. Có lửa thì số nhỏ hơn 300, điều kiện đúng." },
      { dong: [13], text: "Bạn Chi quên viết dòng 13. Hết lửa rồi thì mạch thế nào?", opts: ["Đèn tắt nhưng còi vẫn kêu", "Đèn tắt và còi cũng im", "Đèn vẫn sáng, còi im", "Đèn vẫn sáng, còi vẫn kêu"],
        hint: "Còi kêu cho tới khi gặp lệnh nào? Dòng 12 lo việc gì?", why: "Dòng 12 vẫn tắt đèn. Còi không gặp noTone nên kêu mãi." },
      { dong: [8], text: "Nhóm đo: không có lửa 670, đèn flash cách 60 cm 400. Muốn báo từ 60 cm, đổi dòng 8 thế nào?", opts: ["Đổi 300 thành 500", "Đổi 300 thành 200", "Đổi 300 thành 700", "Đổi dấu < thành dấu >"],
        hint: "Ngưỡng phải nằm giữa số lúc có lửa (400) và lúc không có lửa (670).", why: "400 < 500 đúng nên mạch báo. 670 < 500 sai nên lúc không có lửa mạch im." },
      { dong: [8], text: "Dòng 8 bị viết nhầm thành flameValue > 300. Không có lửa thì mạch làm gì?", opts: ["Đèn sáng, còi kêu", "Đèn tắt, còi im", "Đèn sáng, còi im", "Đèn tắt, còi kêu"],
        hint: "Không có lửa thì số khoảng 676. Thay vào điều kiện viết nhầm.", why: "676 > 300 là đúng nên mạch báo cháy dù không có lửa." },
    ] },
  lab5: { ten: "Cảnh báo vật cản: Trig chân 13, Echo chân 12, LED ở D9", code: [
    "void setup() {", "  pinMode(13, OUTPUT);", "  pinMode(12, INPUT);", "  pinMode(9, OUTPUT);", "  Serial.begin(9600);", "}", "", "void loop() {", "  digitalWrite(13, LOW);", "  delayMicroseconds(2);", "  digitalWrite(13, HIGH);", "  delayMicroseconds(10);", "  digitalWrite(13, LOW);", "  long thoiGian = pulseIn(12, HIGH);", "  int khoangCach = thoiGian * 0.034 / 2;", "  Serial.println(khoangCach);", "  if (khoangCach < 30) {", "    digitalWrite(9, HIGH);", "  } else {", "    digitalWrite(9, LOW);", "  }", "  delay(200);", "}"],
    q: [
      { dong: [9, 10, 11, 12, 13], text: "Các dòng từ 9 đến 13 làm gì?", opts: ["Ra lệnh cho cảm biến phát sóng siêu âm", "Đo thời gian sóng đi tới vật rồi quay về", "Bật LED ở chân 13 trong 10 giây", "Đổi thời gian đo được ra xentimét"],
        hint: "Chân 13 là chân Trig hay Echo? Chân đó có nhiệm vụ gì?", why: "Chân 13 là Trig. Một xung HIGH dài 10 micro giây ra lệnh cho cảm biến phát sóng." },
      { dong: [14, 15, 17], text: "Dòng 14 đo được 1000 micro giây. LED thế nào?", opts: ["Sáng, vì khoảng cách là 17 cm", "Tắt, vì khoảng cách là 34 cm", "Tắt, vì khoảng cách là 1000 cm", "Sáng, vì khoảng cách là 0 cm"],
        hint: "Tính dòng 15: 1000 × 0,034 rồi chia 2. So kết quả với 30.", why: "1000 × 0,034 ÷ 2 = 17 cm. 17 < 30 là đúng nên dòng 18 bật LED." },
      { dong: [15], text: "Bạn Dũng quên chia 2 ở dòng 15. Vật cách 20 cm thì mạch thế nào?", opts: ["In số 40, LED không sáng", "In số 20, LED vẫn sáng", "In số 10, LED vẫn sáng", "In số 40, LED vẫn sáng"],
        hint: "Quên chia 2 thì số in ra gấp mấy lần khoảng cách thật? Số đó có nhỏ hơn 30 không?", why: "Sóng đi và về là 40 cm. Quên chia 2 nên bo tưởng vật cách 40 cm, 40 < 30 là sai." },
      { dong: [17], text: "Muốn đèn báo sớm hơn, từ khoảng cách 50 cm. Cần đổi gì?", opts: ["Dòng 17: đổi 30 thành 50", "Dòng 15: đổi 2 thành 50", "Dòng 12: đổi 10 thành 50", "Dòng 22: đổi 200 thành 50"],
        hint: "Dòng nào so sánh khoảng cách với một số mốc?", why: "30 ở dòng 17 là ngưỡng báo. Đổi thành 50 thì vật gần hơn 50 cm là LED sáng." },
    ] },
  lab2: { ten: "Đèn xe đạp: nút nhấn ở D12, biến trở ở A2, LED ở D9", code: [
    "void setup() {", "  pinMode(12, INPUT);", "  pinMode(9, OUTPUT);", "}", "", "void loop() {", "  int value = analogRead(A2);", "  if (digitalRead(12) == HIGH) {", "    digitalWrite(9, HIGH);", "    delay(value);", "    digitalWrite(9, LOW);", "    delay(value);", "  } else {", "    digitalWrite(9, LOW);", "  }", "}"],
    q: [
      { dong: [8, 9, 10, 11, 12], text: "Khi nào các dòng từ 9 đến 12 chạy?", opts: ["Khi con đang giữ nút", "Khi con đã thả nút", "Khi con vặn biến trở", "Khi bo vừa có điện, một lần"],
        hint: "Nút MakerEdu đang nhấn thì digitalRead cho HIGH hay LOW?", why: "Giữ nút thì digitalRead(12) cho HIGH, điều kiện ở dòng 8 đúng." },
      { dong: [13, 14], text: "Thả nút ra thì LED thế nào?", opts: ["Tắt, vì dòng 14 chạy", "Nháy tiếp như lúc giữ nút", "Sáng mãi, không tắt", "Nháy chậm dần rồi tắt"],
        hint: "Thả nút thì điều kiện ở dòng 8 đúng hay sai? Nhánh nào chạy?", why: "Thả nút thì điều kiện sai, bo chạy nhánh else và tắt LED." },
      { dong: [7, 10, 12], text: "Giữ nút và vặn biến trở cho value tăng từ 200 lên 800. LED nháy thế nào?", opts: ["Chậm hơn, vì mỗi lần chờ lâu hơn", "Nhanh hơn, vì value lớn hơn", "Sáng hơn, nhịp nháy giữ nguyên", "Không đổi, vì value không dùng tới"],
        hint: "value nằm trong lệnh nào? Số đó lớn lên thì chờ lâu hay nhanh?", why: "value là thời gian trong delay. Chờ 800 mili giây lâu hơn 200 mili giây nên LED nháy chậm hơn." },
      { dong: [8], text: "Dòng 8 bị viết nhầm HIGH thành LOW. Đèn chạy thế nào?", opts: ["Thả nút thì nháy, giữ nút thì tắt", "Giữ nút thì nháy, thả nút thì tắt", "Luôn nháy, dù giữ hay thả nút", "Luôn tắt, dù giữ hay thả nút"],
        hint: "Lúc thả nút, digitalRead(12) cho LOW. Điều kiện viết nhầm đúng hay sai?", why: "Thả nút cho LOW nên điều kiện viết nhầm lại đúng. Đèn chạy ngược." },
    ] },
};
