/* MakerEdu Lab: dữ liệu dùng chung cho trang chủ, trang lab, trang kiểm mã. */
"use strict";
const LOP_8 = Array.from({ length: 10 }, (_, i) => "8A" + (i + 1));
// id giữ như cũ để không mất tiến độ đã lưu; n là số hiện cho học sinh (đánh số lại 22/12/2026).
// Danh sách bài. missions = các bước học cá nhân (bắt buộc): lý thuyết, chạy thử 1 mạch, đọc hiểu code, ghi bài, trắc nghiệm.
// luyen = mã bài trong PRESETS của lab.html để luyện thêm, không bắt buộc, không tính vào chứng chỉ (thầy chốt 22/12/2026: phần cá nhân nhẹ thực hành).
const LABS = [
  { id: "lab1", n: 1, ma: "DenLED", title: "Lập trình đèn LED", sub: "Bo mạch và module, lệnh bật tắt LED, đọc hiểu code Blink", parts: ["led"], missions: ["t:lab1", "b1", "h:lab1", "g:lab1", "q:lab1"], luyen: ["b1m", "b12"] },
  { id: "lab3", n: 2, ma: "DenNguTuDong", title: "Đèn ngủ tự động với cảm biến ánh sáng", sub: "Cảm biến ánh sáng, cách chọn ngưỡng, đọc hiểu câu lệnh if", parts: ["light"], missions: ["t:lab3", "m_as", "h:lab3", "g:lab3", "q:lab3"], luyen: ["b8m", "b14"] },
  { id: "lab4", n: 3, ma: "BaoChay", title: "Báo cháy với cảm biến lửa và còi", sub: "Cảm biến lửa, còi, đọc hiểu code báo cháy", parts: ["flame", "buzzer"], missions: ["t:lab4", "m_lua", "h:lab4", "g:lab4", "q:lab4"], luyen: ["b9a", "loi_bc"] },
  { id: "lab5", n: 4, ma: "VatCan", title: "Cảnh báo vật cản với cảm biến siêu âm", sub: "Sóng siêu âm, công thức tính khoảng cách, đọc hiểu code cảnh báo", parts: ["ultra"], missions: ["t:lab5", "b10", "h:lab5", "g:lab5", "q:lab5"], luyen: ["b10m", "b15"] },
  // them: true = tự học thêm, không dạy trên lớp, không tính vào tiến độ (thầy chốt 22/12/2026)
  { id: "lab2", n: 5, them: true, ma: "DenXeDap", title: "Đèn xe đạp với nút nhấn và biến trở", sub: "Tín hiệu vào digital và analog, đọc hiểu code nút nhấn và biến trở", parts: ["button", "pot"], missions: ["t:lab2", "b6", "h:lab2", "g:lab2", "q:lab2"], luyen: ["b6m", "b7r", "loi_nut"] },
];
// Video giới thiệu đầu bài trên kênh YouTube của thầy: [mã video, tiêu đề, thời lượng]. Ảnh bìa: img/vid_<ma>.jpg
const VIDEO_GT = {
  lab1: ["05IB_5x9Afs", "Arduino là gì? Cắm module LED và lập trình đèn nháy", "3:06"],
  lab3: ["EqJ3EdwpFC4", "Cảm biến ánh sáng: làm đèn ngủ tự động", "2:35"],
  lab4: ["TjWu5Hil4C4", "Cảm biến lửa và còi: làm máy báo cháy", "2:18"],
  lab5: ["JgDQFhgeuyY", "Cảm biến siêu âm: đo khoảng cách, cảnh báo vật cản", "2:27"],
};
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
// Bạn đã có chứng chỉ trước khi thêm bước Đọc hiểu code thì bước đó coi như xong.
function missionDone(key) { const p = getProg(); return !!(p.done || {})[key] || (key.startsWith("h:") && !!(p.labs || {})[key.slice(2)]); }
// Bước đặc biệt: "t:labN" lý thuyết, "h:labN" đọc hiểu code, "g:labN" ghi bài, "q:labN" trắc nghiệm
const isLearn = k => /^[thgq]:/.test(k);
function labOf(key) { return LABS.find(l => l.missions.includes(key)); }
function missionUnlocked(lab, i) { return isGV() || i === 0 || missionDone(lab.missions[i - 1]); }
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

// ---------- Chế độ giáo viên (NDV, HMH) ----------
// Gõ họ tên là NDV hoặc HMH (chữ hoa hay thường đều được) và chọn lớp bất kỳ ở màn hình bắt đầu Lab,
// hoặc chọn tên ở trang kiemtra.html: mở mọi lab, mọi bước, hiện đáp án. Không có mã (thầy chốt 03/12/2026).
const GV_KEY = "mel-gv", GV_LIST = ["NDV", "HMH"];
const gvTen = s => GV_LIST.find(w => w === String(s || "").trim().toUpperCase()) || "";
function gvWho() { try { const g = JSON.parse(localStorage.getItem(GV_KEY) || "null"); return g && GV_LIST.includes(g.who) ? g.who : ""; } catch (_) { return ""; } }
function isGV() { return !!gvWho(); }
function gvLogin(who) {
  if (!GV_LIST.includes(who)) return false;
  try { localStorage.setItem(GV_KEY, JSON.stringify({ who })); } catch (_) { return false; }
  return true;
}
function gvLogout() { try { localStorage.removeItem(GV_KEY); } catch (_) { } }
// Nhãn nhỏ góc dưới: đang ở chế độ giáo viên
window.addEventListener("DOMContentLoaded", () => {
  const w = gvWho(); if (!w) return;
  const b = document.createElement("div");
  b.style.cssText = "position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:80;background:#7a3fb0;color:#fff;border-radius:999px;padding:6px 12px;font:600 13px/1.2 system-ui,sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 2px 8px rgba(0,0,0,.25)";
  b.innerHTML = `Giáo viên ${w} · mở mọi bài <button type="button" style="font:inherit;color:#7a3fb0;background:#fff;border:0;border-radius:999px;padding:2px 10px;cursor:pointer">Thoát</button>`;
  b.querySelector("button").onclick = () => { gvLogout(); location.reload(); };
  document.body.appendChild(b);
});

// ---------- Tải nhanh: lưu trang vào bộ nhớ đệm để lần sau mở không cần mạng ----------
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => { }); });
}
