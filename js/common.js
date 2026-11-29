/* MakerEdu Lab: dữ liệu dùng chung cho trang chủ, trang lab, trang kiểm mã. */
"use strict";
const LOP_8 = Array.from({ length: 10 }, (_, i) => "8A" + (i + 1));
// Danh sách lab. Nhiệm vụ = mã bài trong PRESETS của lab.html.
const LABS = [
  { id: "lab1", n: 1, title: "Đèn LED", sub: "Lý thuyết, chạy Blink, đổi nhịp nháy, sửa lỗi code, trắc nghiệm", parts: ["led"], missions: ["t:lab1", "b1", "b1m", "b12", "q:lab1"] },
  { id: "lab2", n: 2, title: "Nút nhấn và biến trở", sub: "Đọc tín hiệu digital và analog, chỉnh độ sáng đèn", parts: ["button", "pot"], missions: ["b6", "b7", "loi_nut"] },
  { id: "lab3", n: 3, title: "Đèn tự bật khi tối", sub: "Đo cảm biến ánh sáng, chọn ngưỡng, bật đèn tự động", parts: ["light"], missions: ["m_as", "b8", "b14"] },
  { id: "lab4", n: 4, title: "Báo cháy", sub: "Đo cảm biến lửa, bật đèn và còi khi có lửa", parts: ["flame", "buzzer"], missions: ["m_lua", "b9", "loi_bc"] },
  { id: "lab5", n: 5, title: "Cảnh báo khoảng cách", sub: "Đo bằng siêu âm, cảnh báo 3 mức, sửa code FeelTech", parts: ["ultra"], missions: ["b10", "b11", "b15"] },
];
const PROJECTS = [
  { id: "p1", title: "TechSense Park", sub: "Hỗ trợ lùi xe: siêu âm, 3 đèn, còi" },
  { id: "p2", title: "TechSense Guard", sub: "Cảnh báo khu vực nguy hiểm: siêu âm, đèn, còi" },
  { id: "p3", title: "TechSense Helmet", sub: "Mũ cảnh báo vật cản: siêu âm, động cơ rung" },
  { id: "p4", title: "TechSense Weather", sub: "Trạm môi trường: DHT11, màn hình LCD" },
];

// ---------- Lưu tiến độ trong trình duyệt ----------
const PKEY = "mel-progress-v1";
function getProg() { try { return JSON.parse(localStorage.getItem(PKEY) || "{}") || {}; } catch (_) { return {}; } }
function setProg(fn) { const p = getProg(); p.done = p.done || {}; p.labs = p.labs || {}; fn(p); try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (_) { } return p; }
function missionDone(key) { return !!(getProg().done || {})[key]; }
// Bước đặc biệt: "t:labN" lý thuyết, "q:labN" trắc nghiệm
const isLearn = k => /^[tq]:/.test(k);
function labOf(key) { return LABS.find(l => l.missions.includes(key)); }
function missionUnlocked(lab, i) { return i === 0 || missionDone(lab.missions[i - 1]); }
function labState(lab) { const n = lab.missions.filter(missionDone).length; return { n, total: lab.missions.length, done: n === lab.missions.length }; }
function today() { const d = new Date(); return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`; }

// ---------- Mã xác nhận (giáo viên kiểm lại ở kiemtra.html) ----------
// Mã chỉ giúp phát hiện thẻ bị sửa tên, lớp, ngày. Học sinh rành máy tính vẫn có thể tự tạo mã.
const normText = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/\s+/g, " ").trim();
const CODE_ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function labCode(name, cls, labId, date, score) {
  const s = `${normText(name)}|${normText(cls).replace(/\s/g, "")}|${labId}|${date}${score ? "|" + String(score).replace(/\s/g, "") : ""}|lsts-arduino-8`;
  let h1 = 0x811c9dc5, h2 = 0x1b873593;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822507) >>> 0; }
  let n = (h1 ^ (h2 >>> 7)) >>> 0, out = "";
  for (let i = 0; i < 6; i++) { out += CODE_ABC[n % 32]; n = Math.floor(n / 32) ^ (i === 2 ? h2 : 0); n >>>= 0; }
  return out;
}

// ---------- Tải nhanh: lưu trang vào bộ nhớ đệm để lần sau mở không cần mạng ----------
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => { }); });
}
