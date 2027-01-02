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
  const timing = { duration: 340, easing: "cubic-bezier(.22,.8,.25,1)" };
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
    step++ * 105 +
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
