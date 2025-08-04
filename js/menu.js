// 配列：パスタメニュー一覧
const menuItems = [
  { name: "カルボナーラ", price: 750, img: "img/1-カルボナーラ.jpg" },
  { name: "ミートソース", price: 800, img: "img/2-ミートソース.jpg" },
  { name: "ナポリタン", price: 750, img: "img/3-ナポリタン.jpg" },
  { name: "ボンゴレビアンコ", price: 900, img: "img/4-ボンゴレビアンコ.jpg" },
  { name: "クリームパスタ", price: 850, img: "img/5-クリームパスタ.jpg" },
  { name: "ペペロンチーノ", price: 700, img: "img/6-ペペロンチーノ.jpg" },
  { name: "明太子パスタ", price: 900, img: "img/7-明太子パスタ.jpg" },
  { name: "たらこパスタ", price: 900, img: "img/8-たらこパスタ.jpg" }
];

// メニュー一覧をHTMLに追加
function renderMenu() {
  const list = document.getElementById("menuList");

  menuItems.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="menu-card">
        <img src="${item.img}" alt="${item.name}">
        <p class="name">${item.name}</p>
        <p class="price">¥${item.price}</p>
      </div>
    `;
    list.appendChild(li);
  });
}

// ページ読み込み時に実行
document.addEventListener("DOMContentLoaded", renderMenu);
