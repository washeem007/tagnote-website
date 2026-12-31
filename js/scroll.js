// Movement that follows the scroll. With "reduce motion" on, everything simply stands in place.
(() => {
  const $ = (id) => document.getElementById(id);
  const say = $("say");
  const skip = $("skip");
  if (!say || !skip) return;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, p) => a + (b - a) * p;
  const ease = (p) => p * p * (3 - 2 * p);

  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (calm) return;

  document.documentElement.classList.add("motion");
  const strike = say.querySelector("s");
  const split = (t) =>
    t
      .trim()
      .split(/\s+/)
      .map((w) => `<span>${w}</span>`)
      .join(" ");
  const rest = strike.nextSibling;
  const calmWords = document.createElement("span");
  calmWords.innerHTML = split(rest.textContent);
  strike.innerHTML = split(strike.textContent);
  rest.replaceWith(" ", ...calmWords.childNodes);
  const bad = [...strike.children];
  const good = [...say.querySelectorAll(":scope > span")];
  const light = (list, p) =>
    list.forEach((w, i) => {
      w.style.opacity = mix(0.16, 1, clamp(p * list.length * 1.1 - i));
    });
  const cuts = [...skip.querySelectorAll("s")];

  let due = 0;
  const frame = () => {
    due = 0;
    // First the old way is read out, then crossed out in red, then the better way lights up.
    const at = say.closest("section").getBoundingClientRect();
    const read = clamp((innerHeight * 0.55 - at.top) / (at.height - innerHeight * 0.75));
    light(bad, clamp(read / 0.34));
    strike.style.setProperty("--cut", ease(clamp((read - 0.38) / 0.24)).toFixed(3));
    light(good, clamp((read - 0.6) / 0.32));

    // The chores nobody has to do are crossed out one by one.
    const k = skip.getBoundingClientRect();
    const cut = clamp((innerHeight * 0.8 - k.top) / (innerHeight * 0.45));
    cuts.forEach((x, i) => x.style.setProperty("--cut", clamp(cut * cuts.length - i)));
  };

  const ask = () => {
    if (!due) due = requestAnimationFrame(frame);
  };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  frame();

  const io = new IntersectionObserver(
    (list) => {
      list.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".up").forEach((el) => io.observe(el));
})();
