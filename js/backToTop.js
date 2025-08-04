document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("backToTop");

  // スクロールイベントでクラスの付け外し
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  // クリックで上に戻る
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
