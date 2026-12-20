// Corner shapes follow the system, as in Opensky's other windows.
if (!/Mac/.test(navigator.platform))
  document.documentElement.classList.add("win");
const place = (el, left, top, width, height) =>
  Object.assign(el.style, {
    left: left + "px",
    top: top + "px",
    width: width + "px",
    height: height + "px",
  });
function add(action) {
  const el = document.createElement("div");
  el.className = "mark " + action;
  document.body.append(el);
  return el;
}
// A box stands a little outside its target, but never off the screen.
function drawBox(el, x, y, w, h) {
  const edge = 4;
  const left = Math.max(edge, x - 10);
  const top = Math.max(edge, y - 10);
  const right = Math.min(innerWidth - edge, x + w + 10);
  const bottom = Math.min(innerHeight - edge, y + h + 10);
  place(el, left, top, Math.max(0, right - left), Math.max(0, bottom - top));
}
function drawLine(el, x, y, w, h) {
  place(el, x, y, w, h);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.innerHTML = '<line x2="100%" y2="100%"/>';
  el.append(svg);
}
sky.on("clear", () => document.body.replaceChildren());
// SARA v9: peeche wala HUD frame hata diya — sirf ek Ask SARA bar dikhega,
// aur kaam ke time SARA ka alag purple virtual mouse.
function hud() {}
sky.on("mark", (s) => {
  if (s.action === "hud") {
    hud(s.label);
    return;
  }
  if (s.action === "pointer") {
    hud();
    document.querySelectorAll(".mark.pointer").forEach((e) => e.remove());
    const tip = add("pointer");
    tip.innerHTML =
      '<span class="sara-ring r1"></span><span class="sara-ring r2"></span>' +
      '<svg viewBox="0 0 26 30" width="30" height="34"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9333ea"/><stop offset=".45" stop-color="#a855f7"/><stop offset=".78" stop-color="#ec4899"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><path d="M3 2L23 16 14 17 10 27Z" fill="url(#sg)" stroke="white" stroke-linejoin="round" stroke-width="2"/></svg>' +
      '<span class="sara-cursor-label">' + (s.label || "SARA") + "</span>";
    const sc = s.scale || 1;
    tip.style.transformOrigin = "3px 2px";
    place(tip, -3, -2, 30, 34);
    if (s.side) {
      const card = add("sara-side");
      card.innerHTML = '<span class="sara-side-face"><i></i><i></i></span><b>SARA</b><small>kaam kar rahi hai…</small>';
      card.style.cssText = "position:absolute;top:18px;" + (s.side === "left" ? "left:18px" : "right:18px") + ";display:flex;gap:10px;align-items:center;background:linear-gradient(135deg,rgba(46,16,101,.92),rgba(80,7,36,.92));color:#fae8ff;border:1px solid rgba(216,180,254,.8);border-radius:18px;padding:10px 14px;font:600 13px system-ui;box-shadow:0 12px 34px rgba(124,58,237,.55)";
      card.querySelector(".sara-side-face").style.cssText = "position:relative;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#ec4899 55%,#f59e0b);flex:none";
      card.querySelectorAll(".sara-side-face i").forEach((e, i) => { e.style.cssText = "position:absolute;top:11px;width:6px;height:10px;border-radius:50%;background:#fff;" + (i ? "right:10px" : "left:10px"); });
      setTimeout(() => card.remove(), s.duration + 2500);
    }
    tip.animate(
      s.path.map((p) => ({
        transform: "translate(" + p.x + "px," + p.y + "px) scale(" + sc + ")",
      })),
      { duration: s.duration, fill: "forwards" },
    );
    return;
  }
  if (s.action === "pulse") {
    hud();
    const ring = add("pulse");
    place(ring, s.x - 22, s.y - 22, 44, 44);
    ring.animate(
      [
        { transform: "scale(.4)", opacity: 1 },
        { transform: "scale(1.2)", opacity: 0 },
      ],
      { duration: 230, easing: "ease-out", fill: "forwards" },
    ).onfinish = () => ring.remove();
    return;
  }
  if (s.action === "numbers") {
    document.body.replaceChildren();
    for (const [i, { x, y }] of s.points.entries()) {
      const badge = add("number");
      badge.style.left = x + "px";
      badge.style.top = y + "px";
      badge.textContent = String(i + 1);
    }
    return;
  }
  const el = add(s.action);
  const x = (s.x * innerWidth) / 1000;
  const y = (s.y * innerHeight) / 1000;
  if (s.action === "label") {
    place(el, x, y, 0, 0);
    return placeLabel(el, s);
  }
  const w = ((s.w || 0) * innerWidth) / 1000;
  const h = ((s.h || 0) * innerHeight) / 1000;
  if (s.action === "line") drawLine(el, x, y, w, h);
  else drawBox(el, x, y, w, h);
  if (s.text) placeCaption(el, s.text);
});
