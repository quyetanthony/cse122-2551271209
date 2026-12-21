const anhHoa = document.getElementById("anh-hoa");
const cacNut = document.querySelectorAll("#thanh-nut .nut");

cacNut.forEach(function (nut) {
  nut.addEventListener("click", function () {
    cacNut.forEach(function (n) {
      n.classList.remove("dang-chon");
    });
    nut.classList.add("dang-chon");

    anhHoa.className = "anh-hoa " + nut.dataset.filter;
  });
});
