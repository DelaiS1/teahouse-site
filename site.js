const navItems = [
  ["index.html","Главная","home"],
  ["about.html","О проекте","about"],
  ["structure.html","Структура","structure"],
  ["network.html","Сеть сообществ","network"],
  ["events.html","Мероприятия","events"],
  ["partnership.html","Партнёрство","partnership"],
  ["contacts.html","Контакты","contacts"]
];
const page = document.body.dataset.page || "home";
const header = document.getElementById("site-header");
if (header) {
  header.innerHTML = `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html"><img src="assets/logo-teahouse.png" alt=""><span><span class="brand-name">Чайный Домик</span><span class="brand-sub">Сеть игровых сообществ</span></span></a>
    <button class="menu-toggle" aria-label="Открыть меню" aria-expanded="false">☰</button>
    <nav class="nav" aria-label="Основная навигация">${navItems.map(([url,label,key])=>`<a href="${url}" class="${page===key?'active':''}">${label}</a>`).join("")}<a class="nav-cta contact-link" href="#" data-contact-link>Discord ↗</a></nav>
  </div></header>`;
}
const footer = document.getElementById("site-footer");
if (footer) {
  footer.innerHTML = `<footer class="site-footer"><div class="container">
    <div class="footer-main"><a class="footer-brand" href="index.html"><img src="assets/logo-teahouse.png" alt=""><span><b>Чайный Домик</b><small>СЕТЬ ИГРОВЫХ СООБЩЕСТВ</small></span></a>
    <nav class="footer-links">${navItems.slice(1).map(([url,label])=>`<a href="${url}">${label}</a>`).join("")}</nav></div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Чайный Домик · Сеть ЧДМ</span><span>Совместные мероприятия · Сотрудничество · Развитие проектов</span></div>
  </div></footer>`;
}
const cfg = window.TEAHOUSE_CONFIG || {};
document.querySelectorAll("[data-contact-link]").forEach(a => {
  const url = cfg.mainDiscord || "";
  if (url) a.href = url;
  else {
    a.href = "contacts.html";
    if (a.textContent.includes("Discord")) a.textContent = "Контакты проекта";
  }
});
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});

document.querySelectorAll("[data-main-link]").forEach(a => {
  if (cfg.mainDiscord) { a.href = cfg.mainDiscord; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Перейти на основной сервер →"; }
});
document.querySelectorAll("[data-events-link]").forEach(a => {
  if (cfg.eventsDiscord) { a.href = cfg.eventsDiscord; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Перейти на сервер мероприятий →"; }
});
