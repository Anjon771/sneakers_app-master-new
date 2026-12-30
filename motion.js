// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Fast legs, less and less snowman, and at the end a hat on a puddle
  function scene(p) {
    const r = part(p, 0.2, 0.74), run = p > 0.2 && p < 0.76 ? 1 : 0, m = part(p, 0.36, 0.76), e = part(p, 0.74, 0.86), q = p * 230, sc = 0.86 - m * 0.42, k = Math.max(0, 1 - e), b = run * Math.abs(Math.sin(q)) * 14;
    $("hl").setAttribute("transform", `translate(${-r * 300} 0)`); $("tr").setAttribute("transform", `translate(${60 - r * 900} 0)`); $("su").setAttribute("r", 40 + m * 46); $("gr").setAttribute("fill", m > 0.62 ? "#7ccf8a" : "#fff");
    const F = (id, o, x) => { const u = q + o; $(id).setAttribute("transform", run ? `translate(${300 + Math.cos(u) * 62} ${524 - Math.max(0, Math.sin(u)) * 50}) rotate(${Math.sin(u) * -24})` : `translate(${300 + x} 546)`); }; F("s1", 0, -52 - e * 62); F("s2", Math.PI, 52 + e * 62);
    $("bd").style.opacity = k > 0.05 ? 1 : 0; $("bd").setAttribute("transform", `translate(300 ${520 - b}) rotate(${run * 10}) scale(${sc * (1 + e * 0.5)} ${Math.max(0.01, sc * k)})`); const s2 = sc + (0.9 - sc) * e; $("ht").setAttribute("transform", `translate(300 ${(520 - b) * (1 - e) + (520 + 328 * s2) * e}) rotate(${run * 10}) scale(${s2})`);
    $("ct").style.opacity = e > 0.8 ? 1 : 0; $("ct").setAttribute("transform", "translate(300 556) rotate(8)"); $("pu").setAttribute("rx", 8 + e * 200); $("pu").setAttribute("ry", 2 + e * 34); $("pu").style.opacity = e > 0 ? 1 : 0;
    let h = ""; if (m > 0 && e < 0.4) for (let i = 0; i < 7; i++) { const u = (p * 14 + i * 0.37) % 1; h += `<path transform="translate(${250 - i * 24 - u * 60} ${420 + u * 90 - (i % 3) * 30})" d="M0-14Q14 6 0 12Q-14 6 0-14Z" fill="#3a9be0"/>`; } $("dp").innerHTML = h;
    $("bb").style.opacity = p < 0.03 ? 0 : 1; $("bt").textContent = p < 0.22 ? "New!" : p < 0.5 ? "Wheee" : p < 0.76 ? "Is it hot?" : "Again"; $("bb").setAttribute("transform", p < 0.76 ? "translate(172 110)" : "translate(300 330)");
  }
  const AT = [0, 0.25, 0.5, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
