const formThem = document.getElementById("form-them");
const nhapViec = document.getElementById("nhap-viec");
const danhSachViecEl = document.getElementById("danh-sach-viec");
const soViecConLaiEl = document.getElementById("so-viec-con-lai");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

let maTiepTheo = 4;

function capNhatSoDem() {
  const conLai = danhSachViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;
  soViecConLaiEl.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

function hienThiDanhSach() {
  danhSachViecEl.innerHTML = "";

  danhSachViec.forEach(function (viec) {
    const li = document.createElement("li");
    li.className = "muc-viec" + (viec.hoanThanh ? " hoan-thanh" : "");

    const vungNoiDung = document.createElement("div");
    vungNoiDung.className = "vung-noi-dung";
    vungNoiDung.addEventListener("click", function () {
      viec.hoanThanh = !viec.hoanThanh;
      hienThiDanhSach();
    });

    const oDanhDau = document.createElement("span");
    oDanhDau.className = "o-danh-dau";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    vungNoiDung.appendChild(oDanhDau);
    vungNoiDung.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", function () {
      danhSachViec = danhSachViec.filter(function (item) {
        return item.id !== viec.id;
      });
      hienThiDanhSach();
    });

    li.appendChild(vungNoiDung);
    li.appendChild(nutXoa);
    danhSachViecEl.appendChild(li);
  });

  capNhatSoDem();
}

formThem.addEventListener("submit", function (e) {
  e.preventDefault();
  const noiDung = nhapViec.value.trim();
  if (!noiDung) {
    nhapViec.focus();
    return;
  }

  danhSachViec.push({
    id: maTiepTheo++,
    ten: noiDung,
    hoanThanh: false
  });
  nhapViec.value = "";
  nhapViec.focus();
  hienThiDanhSach();
});

hienThiDanhSach();
