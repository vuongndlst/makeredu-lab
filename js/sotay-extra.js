/* Phần mở rộng cho trang sotay.html: ảnh thật, video, mô phỏng nhỏ, nguyên lý chung, so sánh với hãng khác. */
"use strict";
ST_CATS.unshift(["rule", "Nguyên lý chung"]);
ST.unshift(
  { id: "rule-board", cat: "rule", name: "Các bo Arduino khác hãng", tag: "Uno, Vietduino, Nano, bản tương thích",
    what: "Arduino là một nền tảng mở. Nhiều hãng sản xuất bo mạch theo cùng thiết kế, nên cùng một chương trình chạy được trên các bo đó với cùng số chân.",
    rows: [["Arduino Uno chính hãng", "Chip nạp ATmega16U2, cổng USB-B. Máy tính thường tự nhận."], ["Vietduino Uno (bộ kit lớp mình)", "Chip nạp CH340, cổng USB-C. Cần cài driver CH340."], ["Arduino Nano", "Nhỏ hơn, cùng vi điều khiển ATmega328P, cùng tên chân D2 đến D13, A0 đến A7."], ["Bản tương thích giá rẻ", "Thường dùng CH340. Cách lập trình giống hệt Uno."]],
    tips: ["Trong Arduino IDE, chọn đúng loại bo (Board) và đúng cổng COM trước khi nạp.", "Số chân trong code là số in trên bo, không phụ thuộc hãng."], see: ["uno", "rule-module"] },
  { id: "rule-module", cat: "rule", name: "Module 3 chân của mọi hãng", tag: "chân âm, nguồn, tín hiệu",
    what: "Hầu hết module cảm biến và thiết bị đều có 3 chân với cùng chức năng: chân âm, chân nguồn và chân tín hiệu. Mỗi hãng in tên chân khác nhau.",
    rows: [["Chân âm", "G, GND, hoặc dấu −"], ["Chân nguồn", "V, VCC, 5V, hoặc dấu +"], ["Chân tín hiệu", "S, SIG, OUT, AO (analog) hoặc DO (digital)"]],
    tips: ["Bộ MakerEdu có sẵn cáp 3 màu: đen là G, đỏ là V, vàng là S.", "Với module hãng khác, đọc tên chân in trên mạch rồi nối bằng dây cắm: GND vào GND, VCC vào 5V, tín hiệu vào chân trong code.", "Cắm ngược chân nguồn và chân âm có thể làm hỏng module."], see: ["gvs", "rule-aodo"] },
  { id: "rule-flip", cat: "rule", name: "Cảm biến cho giá trị ngược chiều", tag: "kiểm tra trước khi viết code",
    what: "Cảm biến analog trả về một số từ 0 đến 1023. Chiều tăng giảm của số này phụ thuộc cách nhà sản xuất lắp mạch bên trong, không phụ thuộc loại cảm biến. Cùng là cảm biến ánh sáng, hãng này cho số lớn khi sáng, hãng khác lại cho số nhỏ khi sáng.",
    rows: [["Cảm biến ánh sáng MakerEdu", "Ngược: càng sáng, số càng NHỎ"], ["Cảm biến lửa MakerEdu", "Ngược: có lửa, số NHỎ; không lửa, khoảng 676"], ["Biến trở", "Xoay một chiều số tăng, chiều kia số giảm"]],
    tips: ["Luôn đo thử trước: in giá trị ra Serial Monitor, ghi lại số ở hai trạng thái (ví dụ: sáng và tối).", "Sau khi đo mới chọn ngưỡng và dấu so sánh > hay <.", "Đổi sang cảm biến hãng khác thì phải đo lại."], see: ["threshold", "serial-monitor", "light", "flame"] },
  { id: "rule-aodo", cat: "rule", name: "Module có hai chân AO và DO", tag: "loại phổ biến trên thị trường",
    what: "Nhiều module bán ngoài thị trường có cả hai chân tín hiệu. AO cho giá trị analog từ 0 đến 1023. DO chỉ cho hai mức HIGH hoặc LOW, ngưỡng được chỉnh bằng biến trở nhỏ màu xanh trên module.",
    rows: [["Chân AO", "Nối vào A0 đến A3, đọc bằng analogRead"], ["Chân DO", "Nối vào chân digital, đọc bằng digitalRead"], ["Đèn báo trên module", "Sáng khi DO đổi trạng thái, giúp chỉnh ngưỡng"]],
    tips: ["Ở nhiều module, DO ở mức LOW khi phát hiện (có lửa, có vật cản). Cần đo thử để biết.", "Cảm biến MakerEdu trong bài chỉ có một chân tín hiệu analog."], see: ["digital-analog", "rule-flip"] },
  { id: "rule-new", cat: "rule", name: "Gặp linh kiện lạ thì làm gì", tag: "quy trình 4 bước",
    what: "Khi gặp một module chưa học, áp dụng cùng một quy trình như các bài đã học.",
    rows: [["Bước 1. Đọc chân", "Tìm chân nguồn, chân âm và chân tín hiệu in trên mạch."], ["Bước 2. Xác định loại tín hiệu", "Digital (hai mức) hay analog (dải số)? Đầu vào hay đầu ra?"], ["Bước 3. Đo thử", "Chạy chương trình in giá trị ra Serial Monitor, ghi lại kết quả."], ["Bước 4. Viết chương trình", "Chọn ngưỡng từ số đã đo, rồi viết lệnh if."]],
    tips: ["Tìm kiếm bằng tên in trên module kèm từ Arduino, ví dụ: HC-SR04 Arduino.", "Tài liệu kỹ thuật của linh kiện gọi là datasheet."], see: ["io", "rule-module"] }
);
STI_REBUILD();
function STI_REBUILD() { for (const e of ST) STI[e.id] = e; }

// Ảnh thật (ảnh module: MakerLab GitHub, giấy phép MIT)
const ST_IMG = {
  uno: [["img/uno.jpg", "Vietduino Uno: (1) cổng USB-C, (2) nút RESET, (3) chân digital, (4) đèn nguồn, (5) vi điều khiển, (6) chân analog, (7) jack nguồn."]],
  shield: [["img/kit.jpg", "Shield gắn trên Uno, nối với còi, cảm biến ánh sáng, DHT11 và màn hình LCD."]],
  light: [["img/light.jpg", "Module cảm biến ánh sáng: quang trở ở bên phải, cổng SIG, 5V, GND ở bên trái."]],
  ultra: [["img/ultra.jpg", "Mặt trước: T phát sóng, R nhận sóng dội về."], ["img/ultra-back.jpg", "Mặt sau: thứ tự chân ECHO, TRIG, 5V, GND. Cắm vào cổng D12,13 thì ECHO là chân 12, TRIG là chân 13."]],
  "rule-module": [["img/kit.jpg", "Mỗi module nối với shield bằng một sợi cáp 3 màu."]],
};

// Video tiếng Việt (giáo viên duyệt trong VIDEO_DE_DUYET.md). Chỉ tải khi bấm.
const ST_VIDEO = {
  uno: [["9wnbtwzmfJ8", "Arduino là gì?", "BK GALAXY", "8:43"]],
  "rule-board": [["NHTZKPePqpY", "Arduino là gì", "Kênh Khoa Học", "3:13"]],
  led: [["inJIMowmgRE", "Nhấp nháy LED (Blink)", "Hiếu KG", "9:38"], ["wrWSUBqg77A", "Bộ MakerEdu: LED chớp tắt", "MakerEDU", "0:48"]],
  digitalWrite: [["inJIMowmgRE", "Nhấp nháy LED (Blink)", "Hiếu KG", "9:38"]],
  button: [["82G7X5MIynU", "Đọc trạng thái nút nhấn", "Green Technology", "4:16"]],
  digitalRead: [["82G7X5MIynU", "Đọc trạng thái nút nhấn", "Green Technology", "4:16"]],
  pot: [["s3LX4bd3ly8", "Đọc giá trị biến trở", "Green Technology", "5:41"]],
  analogRead: [["s3LX4bd3ly8", "Đọc giá trị biến trở", "Green Technology", "5:41"]],
  pwm: [["v7WVjdaBVqM", "PWM: LED sáng dần, tắt dần", "VD Lập Trình", "7:21"]],
  analogWrite: [["v7WVjdaBVqM", "PWM: LED sáng dần, tắt dần", "VD Lập Trình", "7:21"]],
  light: [["RI-XO5Dttgg", "Cảm biến ánh sáng MKE-S02", "MakerEDU", "6:02"], ["qOHlDC1ItIo", "Bộ MakerEdu: bật tắt đèn tự động", "MakerEDU", "0:56"]],
  flame: [["KjtngFxsInQ", "Cách sử dụng cảm biến lửa", "Green Technology", "4:56"], ["gSkmenG_54E", "Bộ MakerEdu: báo cháy", "MakerEDU", "0:56"]],
  buzzer: [["pudjEVJeAF4", "Còi buzzer thụ động", "Hero Live", "4:35"]],
  ultra: [["XZlty0YnTlI", "Cảm biến siêu âm MKE-S01", "MakerEDU", "10:32"], ["3y1XsdV8Fgc", "Cảm biến siêu âm HC-SR04", "M&E Automation", "12:16"]],
  sonar: [["XZlty0YnTlI", "Cảm biến siêu âm MKE-S01", "MakerEDU", "10:32"]],
  dht: [["qUA-5THfxUQ", "Cảm biến nhiệt độ, độ ẩm DHT11", "Green Technology", "6:47"], ["sGiuZmPzyNk", "Bộ MakerEdu: DHT11 hiển thị lên LCD", "MakerEDU", "1:07"]],
  lcd: [["ZvXYx99TFMc", "Màn hình LCD 16x2 giao tiếp I2C", "Share 4u", "5:59"]],
  Serial: [["EmR8-YwFXiE", "Serial Monitor", "Mê Điện Tử", "12:23"]],
  "serial-monitor": [["EmR8-YwFXiE", "Serial Monitor", "Mê Điện Tử", "12:23"]],
};

// Cảnh báo chiều giá trị (hiện nổi bật)
const ST_FLIP = {
  light: "Cảm biến ánh sáng MakerEdu đọc NGƯỢC: càng sáng, số càng nhỏ. Số đo ở lớp: đèn pin chiếu vào 0 đến 50, phòng học 70 đến 250, lấy tay che 250 đến 600. Vì vậy điều kiện bật đèn khi tối là: giá trị LỚN HƠN ngưỡng.",
  flame: "Cảm biến lửa MakerEdu đọc NGƯỢC: không có lửa khoảng 676, có lửa thì số giảm mạnh. Vì vậy điều kiện báo cháy là: giá trị NHỎ HƠN ngưỡng.",
  threshold: "Chiều so sánh (> hay <) phụ thuộc cảm biến đọc thuận hay ngược. Đo thử trước rồi mới chọn.",
};

// Cảm biến cùng loại của hãng khác
const ST_OTHER = {
  led: "Module LED hãng khác cũng có 3 chân GND, VCC, S. LED rời (không có module) cần thêm một điện trở khoảng 220 Ω mắc nối tiếp để không bị cháy.",
  button: "Nút nhấn rời 4 chân (không có module) cần thêm điện trở kéo, hoặc dùng pinMode(chân, INPUT_PULLUP). Khi dùng INPUT_PULLUP, nhấn nút thì đọc được LOW, ngược với module MakerEdu.",
  pot: "Biến trở rời có 3 chân: hai chân ngoài nối 5V và GND, chân giữa là tín hiệu. Đổi hai chân ngoài cho nhau thì chiều xoay bị đảo.",
  light: "Module quang trở phổ biến (ví dụ loại có chân AO, DO) có thể đọc thuận hoặc ngược tùy hãng. Ở chân DO, nhiều module cho LOW khi sáng. Luôn đo thử trước.",
  flame: "Module cảm biến lửa phổ biến (loại KY-026 hoặc loại 4 chân AO, DO) thường cũng đọc ngược ở chân AO, và DO ở mức LOW khi có lửa.",
  ultra: "HC-SR04 là loại siêu âm phổ biến nhất, có 4 chân VCC, Trig, Echo, GND. Cách đo và chương trình giống hệt MakerEdu, chỉ cần khai báo đúng chân Trig và Echo đã nối.",
  buzzer: "Còi chủ động (active) tự kêu khi cấp HIGH. Còi thụ động (passive) cần lệnh tone để tạo âm. Lệnh tone dùng được cho cả hai loại.",
  dht: "DHT22 là loại chính xác hơn DHT11, dùng cùng thư viện, chỉ đổi DHT11 thành DHT22 trong code.",
  lcd: "Màn hình LCD 16x2 không có module I2C cần tới 6 dây tín hiệu. Module I2C rút xuống còn 2 dây. Địa chỉ thường là 0x27, một số loại là 0x3F.",
  uno: "Arduino Uno chính hãng, Arduino Nano và các bản tương thích đều chạy cùng chương trình. Xem mục Các bo Arduino khác hãng.",
};

// Loại mô phỏng nhỏ cho từng mục
const ST_SIM = { led: "led", digitalWrite: "led", analogWrite: "pwm", pwm: "pwm", button: "button", digitalRead: "button", pot: "pot", analogRead: "pot", light: "light", flame: "flame", threshold: "light", "rule-flip": "light", ultra: "ultra", sonar: "ultra", pulseIn: "ultra", buzzer: "buzzer", tone: "buzzer", dht: "dht", "dht-cmd": "dht", map: "map" };
