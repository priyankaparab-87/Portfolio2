// Small behaviours for the whole site. Every page still reads fine without this file.

const narrow = matchMedia("(max-width: 720px)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Logo: a tap shows the name, a tap anywhere else hides it. Hover is handled in CSS.
const logo = document.querySelector(".logo");
document.addEventListener("pointerup", (event) => {
  if (event.pointerType !== "mouse") logo?.classList.toggle("open", logo.contains(event.target));
});

// Menu on small screens.
const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
  };
  menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", (event) => {
    if (!menuButton.contains(event.target) && (!nav.contains(event.target) || event.target.closest("a")))
      setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
}

// Folded sections: open on wide screens, tap to open on phones.
const folds = [...document.querySelectorAll(".fold")].map((fold, index) => {
  const heading = fold.querySelector("h3");
  const body = fold.querySelector(".fold-body");
  body.id ||= `fold-${index + 1}`;
  return { fold, heading, body, title: heading.textContent };
});
const layOutFolds = () => {
  for (const { fold, heading, body, title } of folds) {
    fold.classList.remove("open");
    if (!narrow.matches) {
      heading.textContent = title;
      continue;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fold-btn";
    button.textContent = title;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", body.id);
    button.addEventListener("click", () => button.setAttribute("aria-expanded", fold.classList.toggle("open")));
    heading.replaceChildren(button);
  }
};
layOutFolds();
narrow.addEventListener("change", layOutFolds);

// Prototype replays: play only while on screen, and wait for a click
// when the visitor asks for less motion.
const loops = new Map();
for (const box of document.querySelectorAll(".loop")) {
  const video = box.querySelector("video");
  const button = box.querySelector(".loop-btn");
  const loop = {
    onScreen: false,
    stopped: calm.matches,
    update() {
      button.textContent = loop.stopped ? "Play" : "Pause";
      if (loop.onScreen && !loop.stopped) video.play().catch(() => {});
      else video.pause();
    },
  };
  video.muted = true;
  button.hidden = false;
  button.addEventListener("click", () => {
    loop.stopped = !loop.stopped;
    loop.update();
  });
  loop.update();
  loops.set(video, loop);
}
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const loop = loops.get(target);
      loop.onScreen = isIntersecting;
      loop.update();
    }
  },
  { threshold: 0.25 },
);
for (const video of loops.keys()) watcher.observe(video);
calm.addEventListener("change", () => {
  for (const loop of loops.values()) {
    loop.stopped = calm.matches;
    loop.update();
  }
});

// Before and after slider.
for (const box of document.querySelectorAll(".compare")) {
  const slider = box.querySelector("input");
  const move = () => box.style.setProperty("--at", `${slider.value}%`);
  slider.addEventListener("input", move);
  move();
}
