const menu = document.querySelector("nav"),
  toggle = document.querySelector("button");
function changeMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.onclick = () => changeMenu(!menu.classList.contains("open"));
menu.onclick = () => changeMenu(false);

const get = (id) => document.getElementById(id),
  rub = (n) => n.toLocaleString("ru-RU") + " ₽";
const choices = document.querySelector(".choices");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let previousTotal;

function updateValue(id, text, direction) {
  const field = get(id);
  const previous = field.lastElementChild?.textContent;
  if (previous === text) return;

  const current = document.createElement("span");
  current.textContent = text;
  field.replaceChildren(current);
  if (!previous || reduceMotion.matches) return;

  const outgoing = document.createElement("span");
  outgoing.textContent = previous;
  outgoing.setAttribute("aria-hidden", "true");
  field.prepend(outgoing);
  const timing = { duration: 440, easing: "cubic-bezier(.22,.8,.25,1)" };
  current.animate(
    [{ transform: `translateY(${direction * 100}%)`, opacity: 0 }, { transform: "none", opacity: 1 }],
    timing,
  );
  outgoing.animate(
    [{ transform: "none", opacity: 1 }, { transform: `translateY(${-direction * 100}%)`, opacity: 0 }],
    timing,
  ).onfinish = () => outgoing.remove();
}

function calculate() {
  const selected = choices.querySelector("input:checked");
  const area = selected.value;
  choices.style.setProperty("--choice", [...choices.children].indexOf(selected.parentElement));
  const row = document.querySelector(`.prices tr[data-area="${area}"]`);
  const volume = Number(row.dataset.volume);
  const [base, delivered] = Array.from(row.querySelectorAll("data"), el => Number(el.value));
  const fee = get("shipping").checked ? delivered - base : 0;
  const total = base + fee;
  const direction = total < previousTotal ? -1 : 1;
  updateValue("volume", volume.toLocaleString("ru-RU") + " м³", direction);
  updateValue("base", rub(base), direction);
  updateValue("fee", fee ? rub(fee) : "Самовывоз", direction);
  updateValue("total", rub(total), direction);
  previousTotal = total;
}
get("calc").onchange = calculate;
calculate();
const house = document.querySelector("#house");
function block(x, y, z, w, d, h, accent = false) {
  const pt = (a, b, c) => [250 + (a - b) * 31, 155 + (a + b) * 14 - c];
  const A = pt(x, y, z + h),
    B = pt(x + w, y, z + h),
    C = pt(x + w, y + d, z + h),
    D = pt(x, y + d, z + h);
  const face = (fill, ...points) =>
    '<polygon fill="' + fill + '" points="' + points.join(" ") + '"/>';
  return (
    face(
      accent ? "#ff782c" : "#e2e6e3",
      D,
      C,
      pt(x + w, y + d, z),
      pt(x, y + d, z),
    ) +
    face(
      accent ? "#bb460e" : "#9cadb0",
      B,
      C,
      pt(x + w, y + d, z),
      pt(x + w, y, z),
    ) +
    face(accent ? "#ffb16c" : "#fff", A, B, C, D)
  );
}
let drawing = block(-0.3, -0.3, -12, 6.6, 6.6, 12),
  step = 0;
function panel(x, y, w, d, type) {
  const part = (z, h) => block(x, y, z, w, d, h, type === "door");
  drawing +=
    '<g class="panel" style="--delay:' +
    step++ * 125 +
    'ms">' +
    (type === "window"
      ? part(0, 30) + part(80, 14)
      : type === "door"
        ? part(80, 14)
        : part(0, 94)) +
    "</g>";
}
for (let i = 0; i < 6; i++) {
  panel(i, 0, 1, 0.28);
  panel(0, 0.28 + i * 0.9, 0.28, 0.9);
}
for (let i = 0; i < 6; i++) {
  panel(5.72, 0.28 + i * 0.9, 0.28, 0.9, [1, 4].includes(i) ? "window" : "");
  panel(i, 5.72, 1, 0.28, i === 3 ? "door" : i === 1 ? "window" : "");
}
house.innerHTML = drawing;
const scene = house.closest(".scene");
let startTimer;
const observer = new IntersectionObserver(
  ([entry]) => {
    const inView = entry.intersectionRatio >= 0.12;
    scene.classList.toggle("in-view", inView);
    clearTimeout(startTimer);
    // Skip brief crossings during navigation to another section.
    if (inView && !scene.classList.contains("started")) {
      startTimer = setTimeout(() => scene.classList.add("started"), 220);
    }
  },
  { threshold: 0.12 },
);
observer.observe(scene);
const replay = document.querySelector("#again");
replay.addEventListener("click", () => {
  scene.classList.add("resetting", "replaying");
  // Flush the reset before restarting, including during a running animation.
  getComputedStyle(house.querySelector(".panel")).animationName;
  scene.classList.remove("resetting");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    changeMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("header")) changeMenu(false);
});
const images = document.querySelectorAll(".photos img");
const captions = [
  "Визуализация дома",
  "Визуализация стен до отделки",
  "Визуализация панели",
];
let slide = 0;
function showSlide(direction) {
  images[slide].classList.remove("active");
  slide = (slide + direction + images.length) % images.length;
  images[slide].classList.add("active");
  get("current").textContent = String(slide + 1).padStart(2, "0");
  get("caption").textContent = captions[slide];
  document.querySelector(".track").style.setProperty("--slide", slide);
}
document.querySelectorAll(".gallery button").forEach((button, index) => {
  button.onclick = () => showSlide(index ? 1 : -1);
});

// Keep the initial bounds stable while the button moves under the cursor.
const finePointer = matchMedia("(any-hover: hover) and (any-pointer: fine)");
const controls = document.querySelectorAll(
  "button, .btn, .phone, nav a, footer a, .choices label",
);
for (const control of controls) {
  control.classList.add("magnetic");
  let bounds;
  function release() {
    bounds = null;
    control.classList.remove("tracking");
    control.style.removeProperty("--pull-x");
    control.style.removeProperty("--pull-y");
  }
  control.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reduceMotion.matches) return;
    if (!bounds) {
      bounds = control.getBoundingClientRect();
      control.classList.add("tracking");
    }
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    control.style.setProperty("--pull-x", Math.max(-6, Math.min(6, x * 12)) + "px");
    control.style.setProperty("--pull-y", Math.max(-4, Math.min(4, y * 8)) + "px");
  });
  control.addEventListener("pointerleave", release);
  control.addEventListener("pointercancel", release);
  control.addEventListener("blur", release);
  reduceMotion.addEventListener("change", release);
}

// Only animate same-page links. Manual scrolling always takes priority.
let scrollFrame;
function stopScroll() {
  cancelAnimationFrame(scrollFrame);
}
for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate"]) {
  window.addEventListener(type, stopScroll, { passive: true });
}
reduceMotion.addEventListener("change", stopScroll);

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.shiftKey || event.metaKey || event.altKey || reduceMotion.matches) return;
  const target = get(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  stopScroll();

  const width = innerWidth;
  const start = scrollY;
  const end = Math.min(
    start + target.getBoundingClientRect().top,
    document.documentElement.scrollHeight - innerHeight,
  );
  const distance = end - start;
  const duration = Math.min(1250, 380 + Math.sqrt(Math.abs(distance)) * 13);
  const started = performance.now();
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  function step(now) {
    // Mobile browser toolbars can resize the viewport vertically mid-scroll.
    if (innerWidth !== width) return;
    const t = Math.max(0, Math.min(1, (now - started) / duration));
    const eased = t * t * (3 - 2 * t);
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (t < 1) {
      scrollFrame = requestAnimationFrame(step);
    } else {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
  scrollFrame = requestAnimationFrame(step);
});

// Animate only newly visible reading content. Keep the initial viewport still.
if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const revealText = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!reduceMotion.matches) entry.target.classList.add("text-revealed");
    }
  });
  for (const element of document.querySelectorAll("section h2, section h3, section p, .standards dd")) {
    if (!element.getClientRects().length || element.getBoundingClientRect().top >= innerHeight) {
      revealText.observe(element);
    }
  }
}
