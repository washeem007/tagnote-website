// The last line of the page: the thing it names keeps changing.
(() => {
  const roll = document.getElementById("roll");
  if (!roll) return;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (calm) return;

  // Runs only while that part of the page can be seen.
  const every = (el, ms, fn) => {
    let t = 0;
    new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = setInterval(() => document.hidden || fn(), ms);
    }).observe(el);
  };
  const WORDS = ["car", "bag", "dog", "luggage", "laptop", "keys", "home"];
  let w = 0;
  every(roll, 1700, () => {
    w = (w + 1) % WORDS.length;
    const old = roll.lastElementChild;
    [...roll.children].forEach((x) => x !== old && x.remove());
    old.className = "go";
    const next = document.createElement("i");
    next.textContent = WORDS[w];
    next.className = "come";
    roll.append(next);
  });
})();
