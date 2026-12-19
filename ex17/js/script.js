const formDangKy = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function datTrangThai(input, thongBaoEl, hopLe, noiDung) {
  input.classList.remove("hop-le", "loi");
  thongBaoEl.classList.remove("hop-le", "loi");

  if (hopLe) {
    input.classList.add("hop-le");
    thongBaoEl.classList.add("hop-le");
    thongBaoEl.textContent = "✓ " + noiDung;
  } else {
    input.classList.add("loi");
    thongBaoEl.classList.add("loi");
    thongBaoEl.textContent = "✗ " + noiDung;
  }
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (giaTri === "") {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
    return false;
  }
  datTrangThai(hoTenInput, tbHoTen, true, "Hợp lệ");
  return true;
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (giaTri === "") {
    datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
    return false;
  }
  if (!regexEmail.test(giaTri)) {
    if (giaTri.includes("@") && !giaTri.split("@")[1].includes(".")) {
      datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    } else {
      datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ");
    }
    return false;
  }
  datTrangThai(emailInput, tbEmail, true, "Hợp lệ");
  return true;
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (giaTri.length < 6) {
    datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  datTrangThai(matKhauInput, tbMatKhau, true, "Hợp lệ");
  return true;
}

function kiemTraXacNhan() {
  const matKhau = matKhauInput.value;
  const xacNhan = xacNhanInput.value;
  if (xacNhan === "") {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (xacNhan !== matKhau) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  datTrangThai(xacNhanInput, tbXacNhan, true, "Hợp lệ");
  return true;
}

formDangKy.addEventListener("submit", function (e) {
  e.preventDefault();

  const okHoTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okMatKhau = kiemTraMatKhau();
  const okXacNhan = kiemTraXacNhan();

  if (okHoTen && okEmail && okMatKhau && okXacNhan) {
    alert("Đăng ký tài khoản thành công!");
  }
});
