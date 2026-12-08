var PARTS = [
  { slot: "Procesor", name: "AMD Ryzen 5 7500X3D", price: 5790,
    spec: "6 jader / 12 vláken, 4,0–4,5 GHz, 96 MB L3 cache (3D V-Cache), TDP 65 W, socket AM5",
    why: "Cache navíc dává vysoké fps ve hrách, hlavně v CS2, Valorantu a Fortnite. Nízká spotřeba znamená málo tepla a tichý chod.",
    detail: "https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7500x3d.html", detailLabel: "Detail (AMD)" },
  { slot: "Základní deska", name: "GIGABYTE B650M D3HP", price: 2369,
    spec: "Micro-ATX, socket AM5, čipset B650, 4× DDR5, 2× M.2 PCIe 4.0, LAN 2,5 GbE, DisplayPort a HDMI",
    why: "AM5 zvládne Ryzeny 7000, 8000 i 9000, takže jde později vyměnit i procesor. Dva sloty M.2 pojmou starý i nový SSD.",
    detail: "https://www.gigabyte.com/Motherboard/B650M-D3HP-rev-10/sp", detailLabel: "Detail (Gigabyte)" },
  { slot: "Paměť RAM", name: "Corsair 32GB kit DDR5 6000 MHz", price: 12690,
    spec: "2× 16 GB, DDR5-6000, dual channel",
    why: "32 GB stačí pro hry i věci na pozadí. DDR5-6000 je rychlost, kterou deska s procesorem Ryzen 7000 podporuje.",
    search: "Corsair Vengeance 32GB DDR5 6000" },
  { slot: "Grafická karta", name: "AMD Radeon RX 9070 16 GB", price: 16590,
    spec: "16 GB GDDR6, 256bitová sběrnice, PCIe 5.0, výstupy DisplayPort a HDMI",
    why: "Největší položka, protože grafika rozhoduje o fps. Je laděná na 1440p, což přesně odpovídá Honzovu monitoru.",
    detail: "https://www.amd.com/en/products/graphics/desktops/radeon/upgrade-with-radeon.html", detailLabel: "Detail (AMD)" },
  { slot: "Úložiště", name: "SSD Apacer AS2280Q4X 1 TB", price: 3899,
    spec: "M.2 2280, PCIe 4.0 x4 NVMe, čtení až 5 000 MB/s, zápis až 4 400 MB/s",
    why: "Se starým SSD 1 TB z minulého PC dává dohromady 2 TB na hry.",
    detail: "https://www.memoryexpress.com/Products/MX00137700", detailLabel: "Detail (Memory Express)" },
  { slot: "Zdroj", name: "Raijintek Cratos 850", price: 1899,
    spec: "850 W, 80 PLUS Gold, ATX 3.1, plně modulární",
    why: "Má rezervu pro silnější grafiku za 2–3 roky. Modulární kabely se lépe skládají do malé skříně.",
    detail: "https://www.alza.cz/EN/raijintek-cratos-850-black-d9910894.htm", detailLabel: "Detail (Alza)" },
  { slot: "Chlazení CPU", name: "Arctic Freezer 36", price: 749,
    spec: "Věžový chladič, dva ventilátory 120 mm, podpora AM5, šest let záruky",
    why: "Levný a tichý chladič s dost velkou rezervou pro procesor s 65 W.",
    detail: "https://arctic.de/Freezer-36/ACFRE00121A", detailLabel: "Detail (Arctic)" },
  { slot: "Skříň", name: "Deepcool CG330 3F", price: 1579,
    spec: "Micro-ATX, panoramatické sklo, 3× ARGB ventilátor, grafika do 410 mm, chladič do 164 mm",
    why: "Skleněná bočnice a trocha RGB, přesně jak Honza chtěl. Je černá a pasuje do ní deska Micro-ATX.",
    detail: "https://www.deepcool.com/products/Cases/CG330-3F-Panoramic-Glass-Panels-Dual-Chamber-M-ATX-Case/2025/21959.shtml", detailLabel: "Detail (Deepcool)" },
  { slot: "Operační systém", name: "Windows 11 Home", price: 3490,
    spec: "Krabicová verze na USB, licence pro 1 PC",
    why: "Honza žádné Windows nemá a Home mu stačí.",
    detail: "https://www.alza.cz/microsoft-windows-11-home-en-usb-fpp-d6968187.htm", detailLabel: "Detail (Alza)", search: "Microsoft Windows 11 Home USB" }
];
var BUDGET = 50000;
function kc(n) { return n.toLocaleString("cs-CZ").replace(/ /g, " "); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
var total = PARTS.reduce(function (s, p) { return s + p.price; }, 0);

document.getElementById("parts").innerHTML = PARTS.map(function (p) {
  var shop = "https://www.alza.cz/search.htm?exps=" + encodeURIComponent(p.search || p.name);
  var links = "";
  if (p.detail) links += '<a href="' + esc(p.detail) + '" target="_blank" rel="noopener">' + esc(p.detailLabel) + ' ↗</a>';
  links += '<a href="' + esc(shop) + '" target="_blank" rel="noopener">Hledat na Alze ↗</a>';
  links += '<button type="button" class="more" aria-expanded="false">Proč tento díl</button>';
  return '<article class="part">' +
    '<div class="top"><div><div class="slot">' + esc(p.slot) + '</div><h3>' + esc(p.name) + '</h3></div>' +
    '<div class="price num">' + kc(p.price) + '<small>Kč</small></div></div>' +
    '<p class="spec">' + esc(p.spec) + '</p>' +
    '<div class="lk">' + links + '</div>' +
    '<p class="why" hidden>' + esc(p.why) + '</p></article>';
}).join("");
document.getElementById("parts").addEventListener("click", function (e) {
  var b = e.target.closest(".more");
  if (!b) return;
  var why = b.closest(".part").querySelector(".why");
  var open = why.hidden;
  why.hidden = !open;
  b.setAttribute("aria-expanded", open ? "true" : "false");
});

document.getElementById("bars").innerHTML = PARTS.slice().sort(function (a, b) { return b.price - a.price; }).map(function (p) {
  var pct = p.price / total * 100;
  return '<div class="bar"><span>' + esc(p.slot) + '</span><div class="track"><i style="width:' + pct.toFixed(1) + '%"></i></div><span class="val num">' + kc(p.price) + ' Kč · ' + pct.toFixed(1).replace(".", ",") + ' %</span></div>';
}).join("");

document.getElementById("total").textContent = kc(total);
document.getElementById("sum2").textContent = kc(total) + " Kč z " + kc(BUDGET) + " Kč";
document.getElementById("diff").textContent = kc(BUDGET - total) + " Kč";
document.getElementById("meter").style.width = (total / BUDGET * 100).toFixed(1) + "%";

(function () {
  var links = [].slice.call(document.querySelectorAll(".links a"));
  if (!("IntersectionObserver" in window)) return;
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { so.observe(s); });
})();
