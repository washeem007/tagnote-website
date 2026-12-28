// "Try it" demo. Nothing is sent anywhere. It only changes what these two example phones show.
(() => {
  const demo = document.getElementById("demo");
  const hint = document.getElementById("hint");
  if (!demo || !hint) return;
  const first = hint.textContent;
  const all = (s) => [...demo.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let timer = 0;

  const go = (step, show, words) => {
    demo.dataset.step = step;
    demo.dataset.show = show;
    hint.textContent = words;
    // Only the screens that can be seen may be reached with the keyboard.
    all(".scr").forEach((s) => (s.inert = !s.classList.contains("s" + step)));
  };
  // On a small screen only one phone fits, so the view moves to the other phone after a moment.
  const later = (show) => {
    clearTimeout(timer);
    timer = setTimeout(() => (demo.dataset.show = show), calm ? 0 : 1100);
  };

  all("#reasons button").forEach((b) => {
    b.onclick = () => {
      all("[data-reason]").forEach((x) => (x.textContent = b.textContent));
      demo.classList.toggle("urgent", b.classList.contains("red"));
      go(2, "them", "The owner gets it straight away. Now be the owner, and tap a reply.");
      later("you");
    };
  });
  all("#replies button").forEach((b) => {
    b.onclick = () => {
      all("[data-reply]").forEach((x) => (x.textContent = b.textContent));
      go(3, "you", "Done. They know, and your number was never shown.");
      later("them");
    };
  });
  document.getElementById("again").onclick = () => {
    clearTimeout(timer);
    demo.classList.remove("urgent");
    go(1, "them", first);
  };
  go(1, "them", first);
})();
