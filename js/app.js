/* =====================================================================
 * 页面渲染脚本：读取 js/data.js 里的清单，自动生成图册页面。
 * 一般情况下不需要改这个文件；内容维护都在 data.js 里完成。
 * ===================================================================== */

(function () {
  "use strict";

  // 防呆：数据缺失时给出提示，避免整页空白
  if (typeof SITE_CONFIG === "undefined" || typeof PRODUCT_GROUPS === "undefined") {
    document.body.innerHTML = "<p style='padding:24px'>数据文件 data.js 未加载，请检查目录结构。</p>";
    return;
  }

  // ---------- 填充头图 ----------
  document.getElementById("hero-eyebrow").textContent = SITE_CONFIG.brand;
  document.getElementById("hero-title").textContent = SITE_CONFIG.title;
  document.getElementById("hero-subtitle").textContent = SITE_CONFIG.subtitle;

  // ---------- 填充页脚 ----------
  document.getElementById("footer-brand").textContent = SITE_CONFIG.footer.brand;
  document.getElementById("footer-note").textContent = SITE_CONFIG.footer.note;

  // ---------- 生成顶部锚点导航 ----------
  var navList = document.getElementById("nav-list");
  PRODUCT_GROUPS.forEach(function (group) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + group.id;
    a.textContent = group.name;
    li.appendChild(a);
    navList.appendChild(li);
  });

  // ---------- 生成分组与产品卡片 ----------
  var main = document.getElementById("catalog");

  PRODUCT_GROUPS.forEach(function (group, gi) {
    var section = document.createElement("section");
    section.id = group.id;

    var secHead = document.createElement("div");
    secHead.className = "sec-head";

    var idx = document.createElement("span");
    idx.className = "idx";
    idx.textContent = String(gi + 1).padStart(2, "0");

    var h2 = document.createElement("h2");
    h2.textContent = group.name;

    var line = document.createElement("span");
    line.className = "line";

    secHead.appendChild(idx);
    secHead.appendChild(h2);
    secHead.appendChild(line);

    var grid = document.createElement("div");
    grid.className = "grid";

    group.items.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "card";

      var imgbox = document.createElement("div");
      imgbox.className = "imgbox";

      var img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      imgbox.appendChild(img);

      var cap = document.createElement("div");
      cap.className = "cap";

      var name = document.createElement("span");
      name.className = "name";
      name.textContent = item.name;

      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item.tag || "";

      cap.appendChild(name);
      cap.appendChild(tag);

      card.appendChild(imgbox);
      card.appendChild(cap);
      grid.appendChild(card);
    });

    section.appendChild(secHead);
    section.appendChild(grid);
    main.appendChild(section);
  });
})();
