const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-donvi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-donvi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-donvi");
const loiChao = document.getElementById("loi-chao");

function doiSoThanhAnh(so) {
  const hangChuc = Math.floor(so / 10);
  const hangDonVi = so % 10;
  return [
    "images/0" + hangChuc + ".gif",
    "images/0" + hangDonVi + ".gif"
  ];
}

function layLoiChao(gio) {
  if (gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhatDongHo() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  const anhGio = doiSoThanhAnh(gio);
  const anhPhut = doiSoThanhAnh(phut);
  const anhGiay = doiSoThanhAnh(giay);

  gioChuc.src = anhGio[0];
  gioDonVi.src = anhGio[1];
  phutChuc.src = anhPhut[0];
  phutDonVi.src = anhPhut[1];
  giayChuc.src = anhGiay[0];
  giayDonVi.src = anhGiay[1];

  loiChao.textContent = layLoiChao(gio);
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
