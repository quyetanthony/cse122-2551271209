document.addEventListener("DOMContentLoaded", function () {
  const cacThe = document.querySelectorAll(".the-ky-quan");
  cacThe.forEach(function (the, chiSo) {
    the.dataset.stt = String(chiSo + 1);
  });
});
