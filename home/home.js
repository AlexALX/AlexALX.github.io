// home/home.js
// What moves on the portfolio page: the button with the email address, and the cards that turn to the mouse.

// The page has the address only backwards and in Base64, and only a click of a visitor makes a link of it. That stops
// programs that read pages for addresses, not a person who wants to have it.
const buttonEl = document.getElementById("mail");

buttonEl.addEventListener("click", () => {
  const address = [...atob(buttonEl.dataset.mail)].reverse().join("");
  const linkEl = document.createElement("a");
  linkEl.className = buttonEl.className;
  linkEl.href = `mailto:${address}`;
  linkEl.textContent = address;
  buttonEl.replaceWith(linkEl);
  linkEl.focus();
}, { once: true });

const MAX_TURN = 4; // degrees
const FULL_TURN_WIDTH = 520; // px, wider cards turn less, as their edges move further

/** Turns a card to the mouse, home.css does the rest. @param {HTMLElement} el */
function followMouse(el) {
  let box = null;
  el.addEventListener("pointerenter", () => {
    // The place on the page before the card turns, so it stays right while the page scrolls
    const { left, top, width, height } = el.getBoundingClientRect();
    box = { left: left + scrollX, top: top + scrollY, width, height, turn: 2 * MAX_TURN * Math.min(1, FULL_TURN_WIDTH / width) };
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

document.querySelectorAll(".page, .work").forEach(followMouse);
