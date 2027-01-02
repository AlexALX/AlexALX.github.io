// js/ui/about_page.js
// Interactive card tilt and highlight for about.html.

const MAX_TURN = 4; // degrees
const FULL_TURN_WIDTH = 520; // px, wider cards turn less so their edges do not swing too far

/** Turns a card slightly toward the pointer, css/about.css handles the transform and glow. @param {HTMLElement} el */
function followMouse(el) {
  let box = null;
  el.addEventListener("pointerenter", () => {
    const { left, top, width, height } = el.getBoundingClientRect();
    box = {
      left: left + scrollX,
      top: top + scrollY,
      width,
      height,
      turn: 2 * MAX_TURN * Math.min(1, FULL_TURN_WIDTH / width)
    };
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !box) return;
    const x = Math.min(Math.max((e.pageX - box.left) / box.width, 0), 1);
    const y = Math.min(Math.max((e.pageY - box.top) / box.height, 0), 1);
    el.style.setProperty("--turn-x", `${((0.5 - y) * box.turn).toFixed(2)}deg`);
    el.style.setProperty("--turn-y", `${((x - 0.5) * box.turn).toFixed(2)}deg`);
    el.style.setProperty("--light-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--light-y", `${(y * 100).toFixed(1)}%`);
  });
}

document.querySelectorAll(".page, .print, .feature-card, .layers li").forEach(followMouse);
