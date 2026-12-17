const danhSachThu = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");
const formLich = document.getElementById("form-lich");

function layLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function hienThiLich(ngay, thang, nam) {
  const doiTuongNgay = new Date(nam, thang - 1, ngay);
  if (
    isNaN(doiTuongNgay.getTime()) ||
    doiTuongNgay.getFullYear() !== nam ||
    doiTuongNgay.getMonth() !== thang - 1 ||
    doiTuongNgay.getDate() !== ngay
  ) {
    alert("Ngày, tháng, năm không hợp lệ. Vui lòng nhập lại!");
    return;
  }

  hienNam.textContent = doiTuongNgay.getFullYear();
  hienThang.textContent = "Tháng " + (doiTuongNgay.getMonth() + 1);
  hienNgay.textContent = doiTuongNgay.getDate();
  hienThu.textContent = danhSachThu[doiTuongNgay.getDay()];
  loiChao.textContent = layLoiChao();
}

formLich.addEventListener("submit", function (e) {
  e.preventDefault();
  const ngay = parseInt(nhapNgay.value, 10);
  const thang = parseInt(nhapThang.value, 10);
  const nam = parseInt(nhapNam.value, 10);
  hienThiLich(ngay, thang, nam);
});

const homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();
hienThiLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
