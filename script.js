/* CONFIG: set the gym's WhatsApp number (country code + number, digits only) once the owner provides it. */
const WHATSAPP_NUMBER = "";
(() => {
 const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
 const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(hover: none)").matches;
 // images: set data-img="assets/x.jpg" on any .photo to replace its placeholder
 $$(".photo[data-img]").forEach(p => { const s = p.dataset.img; if (!s) return; const i = new Image(); i.alt = p.dataset.label || ""; i.loading = "lazy";
  i.onload = () => { p.appendChild(i); p.classList.add("has"); }; i.src = s; });
 // loader + hero entrance
 addEventListener("load", () => setTimeout(() => { $("#loader").classList.add("done"); document.body.classList.add("ready"); }, reduce ? 0 : 1300));
 // nav
 const nav = $("#nav"), burger = $("#burger"), links = $("#links");
 const setMenu = o => { links.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
 burger.onclick = () => setMenu(burger.getAttribute("aria-expanded") !== "true");
 $$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
 addEventListener("keydown", e => e.key === "Escape" && setMenu(false));
 // reveals with stagger inside grids
 $$(".grid,.acc").forEach(g => $$(".rv", g).forEach((el, i) => el.style.setProperty("--dl", i * .08 + "s")));
 const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .12 });
 $$(".rv").forEach(el => reduce ? el.classList.add("in") : io.observe(el));
 // scroll: nav state + parallax (rAF throttled)
 const par = $$(".parallax"); let tick = false;
 const onScroll = () => { nav.classList.toggle("solid", scrollY > 40);
  if (!reduce) par.forEach(p => { const r = p.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; p.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -p.dataset.speed}px)`; }); tick = false; };
 addEventListener("scroll", () => !tick && (tick = true, requestAnimationFrame(onScroll)), { passive: true }); onScroll();
 // 3D tilt + magnetic (pointer devices only)
 if (!reduce && !touch) {
  $$(".tilt").forEach(c => { c.addEventListener("pointermove", e => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    c.style.transition = "border-color .3s,box-shadow .3s"; c.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(6px)`; });
   c.addEventListener("pointerleave", () => { c.style.transition = "transform .5s,border-color .3s,box-shadow .3s"; c.style.transform = ""; }); });
  $$(".mag").forEach(m => { m.addEventListener("pointermove", e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)`; });
   m.addEventListener("pointerleave", () => m.style.transform = ""); });
 }
 // programs accordion
 const panes = $$(".pane"); panes.forEach(p => { const on = () => panes.forEach(q => { q.classList.toggle("on", q === p); q.setAttribute("aria-pressed", q === p); });
  p.addEventListener("click", on); if (!touch) p.addEventListener("mouseenter", on); });
 // contact (demo only: nothing is sent or stored)
 const status = $("#status"), wa = $("#wa");
 $("#form").addEventListener("submit", e => { e.preventDefault(); const f = e.target;
  if (!f.querySelector("input[type=text]").value.trim() || !f.querySelector("select").value) { status.textContent = "Please enter your name and choose a goal."; return; }
  f.reset(); status.textContent = "Demo preview only: nothing was sent or saved."; });
 if (WHATSAPP_NUMBER) { wa.href = `https://wa.me/${WHATSAPP_NUMBER}`; wa.target = "_blank"; wa.rel = "noopener"; }
 else wa.addEventListener("click", e => { e.preventDefault(); status.textContent = "Demo preview: add the gym's WhatsApp number in script.js to activate this button."; });
 $("#yr").textContent = new Date().getFullYear();
})();