/* Phần điều khiển trang. Muốn đổi chữ, ảnh, nhạc thì sửa file noi-dung.js. */

const $ = (id) => document.getElementById(id);

/* ---------- Đổ nội dung vào trang ---------- */
document.title = NOI_DUNG.tieuDeTrang;
$("thiep-1").textContent = NOI_DUNG.thiepDong1;
$("thiep-2").textContent = NOI_DUNG.thiepDong2;
$("chu-anh").textContent = NOI_DUNG.chuDuoiAnh;

function themDoan(chu, dam) {
  const p = document.createElement("p");
  // Chữ nằm giữa hai cặp ** thì in đậm
  chu.split("**").forEach((phan, i) => {
    if (i % 2 === 0) return p.append(phan);
    const b = document.createElement("b");
    b.textContent = phan;
    p.append(b);
  });
  if (dam) p.className = "dam";
  $("thu-cuon").append(p);
}
themDoan(NOI_DUNG.thuMoDau, true);
NOI_DUNG.thuCacDoan.forEach((doan) => themDoan(doan, false));
themDoan(NOI_DUNG.thuKet, true);

/* ---------- Chuyển cảnh: dong -> thiep -> thu ---------- */
const GOI_Y = { dong: "Chạm để mở", thiep: "Chạm để đọc thư", thu: "" };
let khoaCham = false;

function chuyenCanh(canh) {
  document.body.dataset.canh = canh;
  $("goi-y").textContent = "";
  khoaCham = true;
  // Đợi chuyển động gần xong mới hiện gợi ý và nhận cú chạm tiếp theo
  setTimeout(() => {
    khoaCham = false;
    $("goi-y").textContent = GOI_Y[canh];
  }, canh === "thiep" ? 1700 : 600);
}

$("cham").addEventListener("click", () => {
  if (khoaCham) return;
  if (document.body.dataset.canh === "dong") {
    if (muonNghe) phatNhac();
    chuyenCanh("thiep");
  } else {
    $("thu-cuon").scrollTop = 0;
    chuyenCanh("thu");
    thaCanhHoa();
  }
});
$("xem-lai").addEventListener("click", () => {
  $("canh-hoa").replaceChildren();
  chuyenCanh("dong");
});
$("goi-y").textContent = GOI_Y.dong;

/* ---------- Nhạc: trình duyệt chỉ cho phát sau cú chạm đầu tiên ---------- */
const nhac = $("nhac");
nhac.src = NOI_DUNG.nhac;
let muonNghe = true;

function phatNhac() {
  nhac.play().catch(() => veNutNhac(false));
}
function veNutNhac(bat) {
  muonNghe = bat;
  $("nut-nhac").setAttribute("aria-pressed", bat);
  $("nut-nhac").setAttribute("aria-label", bat ? "Tắt nhạc" : "Bật nhạc");
}
$("nut-nhac").addEventListener("click", () => {
  veNutNhac(!muonNghe);
  if (muonNghe) phatNhac();
  else nhac.pause();
});
// Chuyển sang ứng dụng khác thì tạm dừng, quay lại thì phát tiếp
let dangPhatKhiAn = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    dangPhatKhiAn = !nhac.paused;
    nhac.pause();
  } else if (dangPhatKhiAn && muonNghe) {
    phatNhac();
  }
});

/* ---------- Ảnh: chưa có file thì giữ khung chờ ---------- */
let cacAnh = [];
let anhDangXem = 0;

function taiAnh(duongDan) {
  return new Promise((xong) => {
    const img = new Image();
    img.onload = () => xong(img);
    img.onerror = () => xong(null);
    img.src = duongDan;
  });
}
Promise.all(NOI_DUNG.anh.map(taiAnh)).then((ketQua) => {
  cacAnh = ketQua.filter(Boolean);
  if (!cacAnh.length) return;
  const img = cacAnh[0].cloneNode();
  img.alt = "Ảnh kỷ niệm";
  document.querySelector(".khung-anh").replaceChildren(img);
});

function xemAnh(so) {
  anhDangXem = so % cacAnh.length;
  $("anh-lon-img").src = cacAnh[anhDangXem].src;
  $("anh-lon-so").textContent =
    cacAnh.length > 1 ? `${anhDangXem + 1} / ${cacAnh.length}, chạm ảnh để xem tiếp` : "";
}
$("polaroid").addEventListener("click", () => {
  if (!cacAnh.length) return;
  xemAnh(0);
  $("anh-lon").showModal();
});
$("anh-lon-img").addEventListener("click", () => {
  if (cacAnh.length > 1) xemAnh(anhDangXem + 1);
  else $("anh-lon").close();
});
$("dong-anh").addEventListener("click", () => $("anh-lon").close());
$("anh-lon").addEventListener("click", (e) => {
  if (e.target === $("anh-lon")) $("anh-lon").close();
});

/* ---------- Cánh hoa rơi ---------- */
function thaCanhHoa() {
  const khung = $("canh-hoa");
  khung.replaceChildren();
  for (let i = 0; i < 22; i++) {
    const canh = document.createElement("i");
    canh.style.left = `${Math.random() * 100}%`;
    canh.style.setProperty("--lau", `${4 + Math.random() * 3}s`);
    canh.style.setProperty("--cho", `${Math.random() * 1.8}s`);
    canh.style.setProperty("--lech", `${Math.random() * 120 - 60}px`);
    canh.style.setProperty("--xoay", `${Math.random() * 720 - 360}deg`);
    canh.addEventListener("animationend", () => canh.remove());
    khung.append(canh);
  }
}
