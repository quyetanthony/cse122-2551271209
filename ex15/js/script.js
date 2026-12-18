const manHinhPhepTinh = document.getElementById("phep-tinh");
const manHinhKetQua = document.getElementById("ket-qua");
const cacNut = document.querySelectorAll(".nut");

let bieuThuc = "";
let vuaTinhXong = false;

const toanTu = ["+", "−", "×", "÷"];

function dinhDangHienThi(chuoi) {
  return chuoi
    .replace(/\+/g, " + ")
    .replace(/−/g, " − ")
    .replace(/×/g, " × ")
    .replace(/÷/g, " ÷ ")
    .replace(/\s+/g, " ")
    .trim();
}

function capNhatManHinh(ketQua) {
  manHinhPhepTinh.textContent = bieuThuc ? dinhDangHienThi(bieuThuc) : "\u00A0";
  if (ketQua !== undefined) {
    manHinhKetQua.textContent = ketQua;
  } else {
    manHinhKetQua.textContent = bieuThuc ? dinhDangHienThi(bieuThuc) : "0";
  }
}

function xuLyNgoac() {
  if (vuaTinhXong) {
    bieuThuc = "(";
    vuaTinhXong = false;
    capNhatManHinh();
    return;
  }

  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.slice(-1);

  if (
    soNgoacMo > soNgoacDong &&
    kyTuCuoi !== "" &&
    kyTuCuoi !== "(" &&
    !toanTu.includes(kyTuCuoi)
  ) {
    bieuThuc += ")";
  } else {
    if (kyTuCuoi !== "" && (/[0-9%)]/.test(kyTuCuoi))) {
      bieuThuc += "×(";
    } else {
      bieuThuc += "(";
    }
  }
  capNhatManHinh();
}

function tinhKetQua() {
  if (!bieuThuc) {
    return;
  }

  const chuoiJs = bieuThuc
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

  if (!/^[0-9+\-*/().\s]+$/.test(chuoiJs)) {
    capNhatManHinh("Lỗi");
    vuaTinhXong = true;
    return;
  }

  try {
    const giaTri = Function('"use strict"; return (' + chuoiJs + ");")();
    if (typeof giaTri !== "number" || !isFinite(giaTri)) {
      capNhatManHinh("Lỗi");
    } else {
      const lamTron = Number(giaTri.toFixed(10));
      capNhatManHinh(String(lamTron));
    }
    vuaTinhXong = true;
  } catch (err) {
    capNhatManHinh("Lỗi");
    vuaTinhXong = true;
  }
}

cacNut.forEach(function (nut) {
  nut.addEventListener("click", function () {
    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === "clear") {
      bieuThuc = "";
      vuaTinhXong = false;
      capNhatManHinh("0");
      return;
    }

    if (action === "paren") {
      xuLyNgoac();
      return;
    }

    if (action === "equal") {
      tinhKetQua();
      return;
    }

    if (vuaTinhXong) {
      if (toanTu.includes(value) || value === "%") {
        const kqHienTai = manHinhKetQua.textContent;
        bieuThuc = kqHienTai === "Lỗi" ? "" : kqHienTai.replace("-", "−");
      } else {
        bieuThuc = "";
      }
      vuaTinhXong = false;
    }

    const kyTuCuoi = bieuThuc.slice(-1);
    if (toanTu.includes(value)) {
      if (bieuThuc === "") {
        if (value === "−") {
          bieuThuc = "−";
          capNhatManHinh();
        }
        return;
      }
      if (toanTu.includes(kyTuCuoi)) {
        bieuThuc = bieuThuc.slice(0, -1) + value;
        capNhatManHinh();
        return;
      }
    }

    if (value === ".") {
      const phanCuoi = bieuThuc.split(/[+−×÷()]/).pop();
      if (phanCuoi.includes(".")) {
        return;
      }
      if (phanCuoi === "") {
        bieuThuc += "0";
      }
    }

    bieuThuc += value;
    capNhatManHinh();
  });
});
