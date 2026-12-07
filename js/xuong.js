/* Xưởng tự do: Hướng dẫn, Ví dụ mẫu, Thử thách.
   File này nạp TRƯỚC script chính của lab.html; lab.html gọi xuongInstall() ngay trước route().
   Dùng chung các hàm của lab.html: PRESETS, CODE, P, cable, need, safe, ran, when, lit, val, near,
   numIn, serialHas, achieved, sim, powered, mode3d, CUR, presetKey, setProg, missionDone. */
function xuongInstall() {
  // Mục tiêu chỉ tính sau khi mục tiêu số i đã đạt (tránh "đạt sẵn" lúc code còn trống).
  const after = (i, text, f) => ({ text, sticky: true, ok: () => achieved.has(i) && sim.running && powered && !!f() });
  const XL = (x, y, o) => P("L1", "led", CX + 380, CY + y, o);

  Object.assign(CODE, {
    x_serial: `// Đọc biến trở ở A2 và in số đọc được ra Serial Monitor.
void setup() {
  Serial.begin(9600);
}

void loop() {
  int potValue = analogRead(A2);
  Serial.println(potValue);
  delay(200);
}
`,
    x_coi: `// Còi (D11) kêu 3 tiếng, mỗi tiếng cao hơn tiếng trước.
void setup() {
  pinMode(11, OUTPUT);
}

void loop() {
  for (int i = 1; i <= 3; i++) {
    tone(11, 500 * i, 300);
    delay(500);
  }
  delay(1500);
}
`,
    xc_nhanh: `// Thử thách: đèn D9 nháy thật nhanh.
// Sửa code để đèn sáng 0,1 giây, tắt 0,1 giây.
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  digitalWrite(9, HIGH);
  delay(1000);
  digitalWrite(9, LOW);
  delay(1000);
}
`,
    xc_giaothong: `// Thử thách: đèn giao thông.
// Xanh D9 sáng 3 giây, vàng D10 sáng 1 giây, đỏ D11 sáng 3 giây, rồi lặp lại.
// Mỗi lúc chỉ một đèn sáng.
void setup() {
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  pinMode(11, OUTPUT);
}

void loop() {
  // Viết code ở đây

}
`,
    xc_chuong: `// Thử thách: chuông cửa.
// Giữ nút D12 thì còi D11 kêu. Thả nút thì còi im.
void setup() {
  pinMode(12, INPUT);
  pinMode(11, OUTPUT);
}

void loop() {
  // Viết code ở đây

}
`,
    xc_haimuc: `// Thử thách: đèn hai mức theo biến trở.
// Số đọc ở A2 lớn hơn 600 thì chỉ đèn xanh D10 sáng.
// Số đọc nhỏ hơn 400 thì chỉ đèn đỏ D9 sáng.
void setup() {
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int potValue = analogRead(A2);
  Serial.println(potValue);
  // Viết code ở đây

  delay(100);
}
`,
    xc_demngu: `// Thử thách: đèn ngủ biết nói.
// Phòng tối: đèn D9 sáng, Serial in TOI.
// Phòng sáng: đèn D9 tắt, Serial in SANG.
// Nhớ: cảm biến MakerEdu càng SÁNG thì số càng NHỎ.
void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int lightValue = analogRead(A1);
  // Viết code ở đây

  delay(300);
}
`,
    xc_luixe: `// Thử thách: cảm biến lùi xe.
// Vật gần hơn 30 cm thì còi D11 kêu. Xa từ 30 cm trở lên thì còi im.
const int TRIG = 13;
const int ECHO = 12;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(11, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long thoiGian = pulseIn(ECHO, HIGH, 30000);
  int khoangCach = thoiGian * 0.034 / 2;
  Serial.println(khoangCach);
  // Viết code ở đây

  delay(200);
}
`,
    xc_rung: `// Thử thách: vòng tay báo cháy.
// Có lửa thì động cơ rung D9 bật. Không có lửa thì tắt.
// Nhớ: không có lửa thì số LỚN, có lửa thì số NHỎ.
void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int flameValue = analogRead(A0);
  Serial.println(flameValue);
  // Viết code ở đây

  delay(200);
}
`,
    xc_tho: `// Thử thách: đèn thở.
// Đèn D9 sáng dần lên rồi tối dần, lặp lại mãi.
// Gợi ý: analogWrite(9, doSang) với doSang từ 0 đến 255.
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  // Viết code ở đây

}
`,
  });

  const G = (pin) => need("L1", pin, "LED");
  const XU = {
    t: { name: "Hướng dẫn", items: {
      x_t1: { title: "Lắp mạch đầu tiên", text: "Kéo đầu cắm trắng của LED tới cổng D9. Bấm Tiếp: viết code, rồi bấm Nạp chương trình.", code: "blink",
        build: () => ({ parts: [XL(0, -40)], wires: [] }),
        goals: [need("L1", 9, "LED"), safe, ran, when("LED D9 sáng lên", () => lit(9))] },
      x_t2: { title: "Đọc Serial Monitor", text: "Nạp code. Ở bước 3, kéo thanh trượt của biến trở hết sang trái, rồi hết sang phải. Nhìn số trong Serial Monitor.", code: "x_serial",
        build: () => ({ parts: [P("R1", "pot", CX - 390, CY + 60)], wires: [...cable("R1", "A2")] }),
        goals: [need("R1", 16, "Biến trở"), ran, when("Serial in số nhỏ hơn 100", () => numIn(0, 99)), when("Serial in số lớn hơn 900", () => numIn(901, 1023))] },
      x_t3: { title: "Thử cảm biến bằng cảnh", text: "Nạp code. Ở bước 3, kéo rèm đóng lại cho tối. Sau đó mở rèm và bật đèn trần.", code: "anhsang",
        build: () => ({ parts: [P("S1", "light", CX - 390, CY - 40), XL(0, -60)], wires: [...cable("S1", "A1"), ...cable("L1", "D9")] }),
        goals: [need("S1", 15, "Cảm biến ánh sáng"), ran, when("Phòng tối: đèn sáng", () => val("S1").value > 300 && lit(9)), after(2, "Phòng sáng: đèn tắt", () => val("S1").value < 200 && !lit(9))] },
      x_t4: { title: "Sửa code: đổi chân", text: "LED đã cắm ở D10, nhưng code đang điều khiển D9. Sửa số 9 thành 10 ở mọi dòng, rồi nạp lại.", code: "blink",
        build: () => ({ parts: [XL(0, -60)], wires: [...cable("L1", "D10")] }),
        goals: [G(10), safe, when("LED D10 nháy", () => lit(10))] },
      x_t5: { title: "Chạy từng dòng", text: "Nạp code. Ở bước 3, chọn tốc độ Từng dòng. Bấm Chạy dòng tiếp và nhìn dòng nào sáng lên.", code: "blink",
        build: () => ({ parts: [XL(0, -60)], wires: [...cable("L1", "D9")] }),
        goals: [G(9), ran, when("Chọn tốc độ Từng dòng", () => sim.speed === 0), after(2, "Bấm Chạy dòng tiếp tới khi LED sáng", () => sim.speed === 0 && lit(9))] },
      x_t6: { title: "Xem mạch ở 3D", text: "Nạp code LED disco. Bấm nút 3D ở góc trên bàn. Kéo chuột để xoay mạch.", code: "disco",
        build: () => ({ parts: [XL(0, -140), P("L2", "led", CX + 380, CY + 130, { color: "green" })], wires: [...cable("L1", "D9"), ...cable("L2", "D10")] }),
        goals: [ran, { text: "Bấm nút 3D để xem mạch", sticky: true, ok: () => mode3d }] },
    } },
    e: { name: "Ví dụ mẫu", items: {
      x_e1: { title: "Blink", text: "LED D9 sáng 1 giây, tắt 1 giây. Nạp code và xem.", code: "blink",
        build: () => ({ parts: [XL(0, -40)], wires: [...cable("L1", "D9")] }), goals: [ran, when("LED D9 sáng lên", () => lit(9))] },
      x_e2: { title: "LED disco", text: "Hai đèn D9 và D10 sáng luân phiên.", code: "disco",
        build: () => ({ parts: [XL(0, -140), P("L2", "led", CX + 380, CY + 130, { color: "green" })], wires: [...cable("L1", "D9"), ...cable("L2", "D10")] }),
        goals: [ran, when("Đèn xanh D10 sáng", () => lit(10) && !lit(9))] },
      x_e3: { title: "Ba đèn chạy", text: "Ba đèn D9, D10, D11 lần lượt sáng. Code dùng mảng và hàm.", code: "mang",
        build: () => ({ parts: [XL(0, -200, { color: "green" }), P("L2", "led", CX + 380, CY, { color: "yellow" }), P("L3", "led", CX + 380, CY + 200)], wires: [...cable("L1", "D9"), ...cable("L2", "D10"), ...cable("L3", "D11")] }),
        goals: [ran, when("Đèn D11 sáng", () => lit(11))] },
      x_e4: { title: "Nút nhấn bật đèn", text: "Giữ nút D12 thì đèn D9 sáng.", code: "nut",
        build: () => ({ parts: [P("B1", "button", CX - 390, CY + 60), XL(0, -60)], wires: [...cable("B1", "D12"), ...cable("L1", "D9")] }),
        goals: [ran, when("Giữ nút thì đèn sáng", () => val("B1").pressed && lit(9))] },
      x_e5: { title: "Đếm số lần nhấn", text: "Nhấn nút D12 vài lần. Serial Monitor in số lần đã nhấn.", code: "dem",
        build: () => ({ parts: [P("B1", "button", CX - 390, CY + 60)], wires: [...cable("B1", "D12")] }),
        goals: [ran, when("Serial in số lần nhấn từ 3 trở lên", () => numIn(3, 999))] },
      x_e6: { title: "Biến trở chỉnh sáng", text: "Kéo thanh trượt của biến trở A2 để đổi độ sáng đèn D9.", code: "bientro",
        build: () => ({ parts: [P("R1", "pot", CX - 390, CY + 60), XL(0, -60)], wires: [...cable("R1", "A2"), ...cable("L1", "D9")] }),
        goals: [ran, when("Đèn sáng mờ (khoảng nửa)", () => { const l = sim.level(9); return l > 0.25 && l < 0.75; })] },
      x_e7: { title: "Đèn tự bật khi tối", text: "Kéo rèm đóng lại. Phòng tối thì đèn D9 sáng.", code: "anhsang",
        build: () => ({ parts: [P("S1", "light", CX - 390, CY - 40), XL(0, -60)], wires: [...cable("S1", "A1"), ...cable("L1", "D9")] }),
        goals: [ran, when("Phòng tối thì đèn sáng", () => val("S1").value > 300 && lit(9))] },
      x_e8: { title: "Còi kêu 3 tiếng", text: "Còi D11 kêu 3 tiếng, tiếng sau cao hơn tiếng trước. Bật loa để nghe.", code: "x_coi",
        build: () => ({ parts: [P("Z1", "buzzer", CX + 380, CY + 60)], wires: [...cable("Z1", "D11")] }),
        goals: [ran, when("Còi kêu", () => lit(11))] },
      x_e9: { title: "Báo cháy", text: "Bật đèn flash trong cảnh để giả lửa. Đèn D9 sáng và còi D11 kêu.", code: "baochay",
        build: () => ({ parts: [P("F1", "flame", CX - 390, CY - 100), XL(0, -140), P("Z1", "buzzer", CX + 380, CY + 130)], wires: [...cable("F1", "A0"), ...cable("L1", "D9"), ...cable("Z1", "D11")] }),
        goals: [ran, when("Có lửa thì đèn sáng, còi kêu", () => val("F1").value > 60 && lit(9) && lit(11))] },
      x_e10: { title: "Đo khoảng cách", text: "Kéo vật cản trong cảnh. Serial Monitor in khoảng cách bằng cm.", code: "sieuam",
        build: () => ({ parts: [P("U1", "ultra", CX - 390, CY + 60)], wires: [...cable("U1", "D12", 4)] }),
        goals: [ran, when("Serial in khoảng cách", () => serialHas(" cm"))] },
      x_e11: { title: "Cảnh báo 3 mức", text: "Kéo vật cản lại gần dần: đèn xanh, rồi vàng, rồi đỏ và còi.", code: "canhbao3",
        build: () => ({ parts: [P("U1", "ultra", CX - 390, CY + 100), XL(0, -200, { color: "green" }), P("L2", "led", CX + 380, CY, { color: "yellow" }), P("L3", "led", CX + 380, CY + 200), P("Z1", "buzzer", CX - 390, CY - 180)], wires: [...cable("U1", "D12", 4), ...cable("L1", "D9"), ...cable("L2", "D10"), ...cable("L3", "D11"), ...cable("Z1", "A0")] }),
        goals: [ran, when("Rất gần: đèn đỏ và còi", () => val("U1").value <= 20 && lit(11) && lit(14))] },
    } },
    c: { name: "Thử thách", items: {
      x_c1: { title: "Đèn nháy nhanh", text: "Lắp LED vào D9. Sửa code để đèn sáng 0,1 giây, tắt 0,1 giây.", code: "xc_nhanh",
        build: () => ({ parts: [XL(0, -40)], wires: [] }),
        goals: [G(9), safe, when("Sáng 0,1 giây, tắt 0,1 giây", () => near(sim.pins[9].lastOn, 100) && near(sim.pins[9].lastOff, 100))] },
      x_c2: { title: "Đèn giao thông", text: "Lắp đèn xanh D9, vàng D10, đỏ D11. Viết code: xanh 3 giây, vàng 1 giây, đỏ 3 giây.", code: "xc_giaothong",
        build: () => ({ parts: [XL(0, -200, { color: "green" }), P("L2", "led", CX + 380, CY, { color: "yellow" }), P("L3", "led", CX + 380, CY + 200)], wires: [] }),
        goals: [need("L1", 9, "Đèn xanh"), need("L2", 10, "Đèn vàng"), need("L3", 11, "Đèn đỏ"), safe,
          when("Đèn xanh sáng 3 giây", () => near(sim.pins[9].lastOn, 3000)), when("Đèn vàng sáng 1 giây", () => near(sim.pins[10].lastOn, 1000)), when("Đèn đỏ sáng 3 giây", () => near(sim.pins[11].lastOn, 3000))] },
      x_c3: { title: "Chuông cửa", text: "Lắp nút nhấn vào D12, còi vào D11. Viết code: giữ nút thì còi kêu, thả nút thì còi im.", code: "xc_chuong",
        build: () => ({ parts: [P("B1", "button", CX - 390, CY + 60), P("Z1", "buzzer", CX + 380, CY - 60)], wires: [] }),
        goals: [need("B1", 12, "Nút nhấn"), need("Z1", 11, "Còi"), safe, when("Giữ nút thì còi kêu", () => val("B1").pressed && lit(11)), after(3, "Thả nút thì còi im", () => !val("B1").pressed && !lit(11))] },
      x_c4: { title: "Đèn hai mức", text: "Lắp biến trở A2, đèn đỏ D9, đèn xanh D10. Số đọc lớn hơn 600: chỉ đèn xanh sáng. Nhỏ hơn 400: chỉ đèn đỏ sáng.", code: "xc_haimuc",
        build: () => ({ parts: [P("R1", "pot", CX - 390, CY + 60), XL(0, -140), P("L2", "led", CX + 380, CY + 130, { color: "green" })], wires: [] }),
        goals: [need("R1", 16, "Biến trở"), need("L1", 9, "Đèn đỏ"), need("L2", 10, "Đèn xanh"), safe,
          when("Số lớn hơn 600: chỉ đèn xanh sáng", () => val("R1").value > 600 && lit(10) && !lit(9)), when("Số nhỏ hơn 400: chỉ đèn đỏ sáng", () => val("R1").value < 400 && lit(9) && !lit(10))] },
      x_c5: { title: "Đèn ngủ biết nói", text: "Lắp cảm biến ánh sáng A1, LED D9. Phòng tối: đèn sáng, in TOI. Phòng sáng: đèn tắt, in SANG.", code: "xc_demngu",
        build: () => ({ parts: [P("S1", "light", CX - 390, CY - 40), XL(0, -60)], wires: [] }),
        goals: [need("S1", 15, "Cảm biến ánh sáng"), need("L1", 9, "LED"), safe,
          when("Phòng tối: đèn sáng, Serial in TOI", () => val("S1").value > 300 && lit(9) && serialHas("TOI")), after(3, "Phòng sáng: đèn tắt, Serial in SANG", () => val("S1").value < 200 && !lit(9) && serialHas("SANG"))] },
      x_c6: { title: "Cảm biến lùi xe", text: "Lắp siêu âm vào D12,13, còi vào D11. Vật gần hơn 30 cm thì còi kêu, xa hơn thì còi im.", code: "xc_luixe",
        build: () => ({ parts: [P("U1", "ultra", CX - 390, CY + 60), P("Z1", "buzzer", CX + 380, CY - 60)], wires: [] }),
        goals: [need("U1", 12, "Siêu âm"), need("Z1", 11, "Còi"), safe, when("Vật gần hơn 30 cm: còi kêu", () => val("U1").value < 28 && lit(11)), after(3, "Vật xa hơn 40 cm: còi im", () => val("U1").value > 40 && !lit(11))] },
      x_c7: { title: "Vòng tay báo cháy", text: "Lắp cảm biến lửa A0, động cơ rung D9. Có lửa thì rung, không có lửa thì tắt.", code: "xc_rung",
        build: () => ({ parts: [P("F1", "flame", CX - 390, CY - 60), P("V1", "vibe", CX + 380, CY - 60)], wires: [] }),
        goals: [need("F1", 14, "Cảm biến lửa"), need("V1", 9, "Động cơ rung"), safe, when("Có lửa thì rung", () => val("F1").value > 60 && lit(9)), after(3, "Tắt đèn flash thì hết rung", () => !val("F1").value && !lit(9))] },
      x_c8: { title: "Đèn thở", text: "Lắp LED vào D9. Dùng analogWrite cho đèn sáng dần rồi tối dần.", code: "xc_tho",
        build: () => ({ parts: [XL(0, -40)], wires: [] }),
        goals: [G(9), safe, when("Đèn sáng mờ", () => { const l = sim.level(9); return l > 0.1 && l < 0.5; }), after(2, "Đèn sáng rõ", () => sim.level(9) > 0.9), after(3, "Đèn tối dần lại", () => { const l = sim.level(9); return l > 0.05 && l < 0.5; })] },
    } },
  };
  const ORDER = [];
  for (const [kind, grp] of Object.entries(XU)) for (const [k, v] of Object.entries(grp.items)) { PRESETS[k] = { week: -1, ...v }; ORDER.push(k); grp.items[k].kind = kind; }
  const kindOf = k => (k.match(/^x_([tec])/) || [])[1];
  const listOf = kind => Object.keys(XU[kind].items);
  const nextOf = k => { const l = listOf(kindOf(k)); return l[l.indexOf(k) + 1] || ""; };

  // ---- Giao diện ----
  const css = document.createElement("style");
  css.textContent = `
.xu { border: 1px solid var(--line); border-radius: 12px; background: var(--panel2); padding: 10px 12px; display: grid; gap: 8px; }
.xu > summary { cursor: pointer; font-weight: 700; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.xu > summary::-webkit-details-marker { display: none; }
.xu > summary::after { content: "▾"; color: var(--muted); }
.xu:not([open]) > summary::after { content: "▸"; }
.xu-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
.xu-tabs button { min-width: 0; border: 1px solid var(--line); background: var(--panel); border-radius: 999px; padding: 4px 6px; font: inherit; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; color: var(--fg); }
.xu-tabs button[aria-selected="true"] { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 700; }
.xu-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; max-height: 260px; overflow: auto; }
.xu-list a { display: flex; gap: 8px; align-items: baseline; padding: 5px 8px; border-radius: 8px; color: var(--fg); text-decoration: none; font-size: 14px; }
.xu-list a:hover { background: var(--accent-soft); }
.xu-list a[aria-current] { background: var(--accent-soft); font-weight: 700; }
.xu-list .n { min-width: 1.4em; color: var(--muted); font-variant-numeric: tabular-nums; }
.xu-list .ok { color: #1f8f4e; font-weight: 700; }
.xu-nav { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; }
.xu-nav a { color: var(--accent); font-weight: 600; }
.xu-intro { margin: 0; font-size: 13px; color: var(--muted); }`;
  document.head.appendChild(css);
  const box = document.createElement("details");
  box.className = "xu"; box.id = "xuong"; box.hidden = true;
  $("p1").insertBefore(box, $("p1").firstChild);
  const TAB_KEY = "mel-xu-tab";
  let tab = (() => { try { return localStorage.getItem(TAB_KEY) || "t"; } catch (_) { return "t"; } })();
  const INTRO = { t: "Làm lần lượt để quen cách dùng bàn thí nghiệm.", e: "Mạch đã lắp sẵn, code có sẵn. Nạp và xem mạch chạy.", c: "Tự lắp mạch, tự viết code. Bàn tự chấm khi chạy đúng." };

  function renderXuong() {
    document.querySelectorAll("#p1 > .xu-nav").forEach(n => n.remove());
    const k = presetKey, on = !CUR.lab && (k === "free" || !!kindOf(k));
    box.hidden = !on; if (!on) return;
    const kind = kindOf(k);
    if (kind && box.dataset.k !== k) tab = kind;
    box.open = !kind || box.dataset.k === k && box.open;
    box.dataset.k = k;
    const items = listOf(tab), done = items.filter(x => missionDone(x)).length, nx = kind ? nextOf(k) : "";
    box.innerHTML = `<summary>${kind ? "Đổi bài: Hướng dẫn · Ví dụ · Thử thách" : "Chưa biết bắt đầu từ đâu? Chọn một bài"}</summary>
      <div class="xu-tabs" role="tablist">${Object.entries(XU).map(([t, g]) => { const l = listOf(t), d = l.filter(x => missionDone(x)).length; return `<button type="button" role="tab" data-xt="${t}" aria-selected="${t === tab}">${g.name} ${d}/${l.length}</button>`; }).join("")}</div>
      <p class="xu-intro">${INTRO[tab]}</p>
      <ol class="xu-list">${items.map((x, i) => `<li><a href="#${x}" ${x === k ? `aria-current="page"` : ""}><span class="n">${missionDone(x) ? `<span class="ok">✓</span>` : i + 1}</span><span>${esc(PRESETS[x].title)}</span></a></li>`).join("")}</ol>
      <p class="xu-intro" style="margin:0">Đã xong ${done}/${items.length} bài ${esc(XU[tab].name.toLowerCase())}.</p>`;
    if (kind) {
      const nav = document.createElement("div"); nav.className = "xu-nav";
      nav.innerHTML = `<a href="#free">← Bàn trống</a>${nx ? `<a href="#${nx}">Bài tiếp: ${esc(PRESETS[nx].title)} →</a>` : ""}`;
      box.parentNode.insertBefore(nav, box.nextSibling);
    }
  }
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-xt]"); if (!b) return;
    tab = b.dataset.xt; try { localStorage.setItem(TAB_KEY, tab); } catch (_) { }
    const open = box.open; renderXuong(); box.open = open || true;
  });

  // ---- Nối vào lab.html ----
  const _open = openMission;
  openMission = function (...a) {
    _open(...a); renderXuong();
  };
  const _head = renderLabHead;
  renderLabHead = function () {
    _head(); renderXuong();
    if (CUR.lab) return;
    const kind = kindOf(CUR.key);
    if (!kind && CUR.key !== "free") return;
    $("labTitle").textContent = "Xưởng tự do";
    document.title = "Xưởng tự do · Bàn thí nghiệm MakerEdu";
    if (kind) { const l = listOf(kind); $("taskNo").textContent = `${XU[kind].name} ${l.indexOf(CUR.key) + 1}/${l.length}`; }
  };
  const PRAISE_X = { t: ["Xong bước hướng dẫn. Con đã biết thêm một cách dùng bàn thí nghiệm."], e: ["Mạch chạy đúng. Thử sửa một số trong code để xem mạch đổi thế nào."], c: ["Thử thách hoàn thành. Mạch và code của con chạy đúng yêu cầu.", "Đạt thử thách. Con tự lắp mạch và tự viết code đúng."] };
  const _done = onMissionDone;
  onMissionDone = function () {
    const k = presetKey, kind = kindOf(k);
    if (!kind) return _done();
    const first = !missionDone(k);
    setProg(p => { if (!p.done[k]) p.done[k] = today(); });
    renderLabHead(); fanfare(); confetti(false);
    const nx = nextOf(k);
    $("celCard").innerHTML = `<p class="cel-kicker">${esc(XU[kind].name)} · Xưởng tự do</p><h2 id="celTitle">${first ? "Hoàn thành!" : "Chạy đúng rồi!"}</h2><p class="cel-msg">${esc(pick(PRAISE_X[kind]))}</p>
      <div class="cel-btns">${nx ? `<a class="btnlink primary big" href="#${nx}">Bài tiếp: ${esc(PRESETS[nx].title)}</a>` : `<a class="btnlink primary big" href="#free">Về Xưởng tự do</a>`}<button data-cel="stay">Ở lại xem mạch</button></div>`;
    $("cel").hidden = false; $("celCard").querySelector("a,button").focus();
  };
}
