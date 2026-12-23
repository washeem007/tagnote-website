// "What they see / What you see" switch. Both screens are examples.
(() => {
  const view = document.getElementById("view");
  const text = document.getElementById("sideText");
  if (!view || !text) return;
  const copy = {
    them: "They see the name you gave your tag, and your reply. Your phone number is never on the page.",
    you: "You see the reason, the time, and a note if you allow notes. We never ask for their number or location."
  };
  const buttons = [...document.querySelectorAll(".flip button")];
  buttons.forEach((b) => {
    b.onclick = () => {
      view.dataset.side = b.dataset.side;
      text.textContent = copy[b.dataset.side];
      buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
    };
  });
})();
