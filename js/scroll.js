// Movement that follows the scroll. With "reduce motion" on, everything simply stands in place.
(() => {
  const $ = (id) => document.getElementById(id);
  const car = $("car");
  const park = $("park");
  if (!car || !park) return;

  const tag = $("carcard");
  const spot = $("spot");
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, p) => a + (b - a) * p;
  const ease = (p) => p * p * (3 - 2 * p);

  // Where the tag sits on each thing in the drawing: x, y, size and tilt.
  // "mid", "wide" and "tall" are the middle, width and height of the thing itself.
  const STOPS = [
    { word: "on your car", x: 352, y: 346, s: 0.21, r: 0, mid: 600, wide: 1200 },
    { word: "on your luggage", x: 2130, y: 398, s: 0.44, r: 7, mid: 2100, wide: 560 },
    { word: "on your laptop", x: 3600, y: 348, s: 0.5, r: 0, mid: 3600, wide: 900 },
    { word: "on your dog", x: 5100, y: 506, s: 0.36, r: -4, mid: 5100, wide: 620 },
    { word: "at your home", x: 6618, y: 376, s: 0.46, r: 0, mid: 6600, wide: 1090, tall: 880 },
    { word: "The possibilities are endless", x: 8200, y: 300, s: 1.05, r: 0, mid: 8200, wide: 1190, tall: 690 }
  ];
  const [CAR] = STOPS;

  // zoom: 0 fills the screen with the card, 1 shows the whole car.
  // step: 0 is the car, 1 the luggage, and so on. Halves are on the way.
  function place(zoom, step) {
    const W = park.clientWidth;
    const H = park.clientHeight;
    const small = W < 760;
    const k1 = small ? (W * 1.75) / 1200 : Math.min((W * 0.96) / 1200, (H * 0.74) / 750);
    const x1 = small ? W * 0.42 : (W - 1200 * k1) / 2 + CAR.x * k1;
    const y1 = small ? H * 0.66 : H - 710 * k1 + CAR.y * k1;

    if (step > 0) {
      const i = Math.min(STOPS.length - 2, Math.floor(step));
      const f = ease(clamp((step - i - 0.25) / 0.6));
      const a = STOPS[i];
      const b = STOPS[i + 1];
      const ground = y1 + (668 - CAR.y) * k1;
      const size = (t) => (t === CAR ? k1 : Math.min((H * 0.6) / (t.tall || 600), (W * 0.94) / t.wide));
      const look = (t) => (t === CAR ? CAR.x + (W / 2 - x1) / k1 : t.mid);
      const k = mix(size(a), size(b), f);
      car.style.transform = `translate(${W / 2 - mix(look(a), look(b), f) * k}px,${ground - 668 * k}px) scale(${k})`;
      const up = Math.sin(Math.PI * f);
      hang(mix(a.x, b.x, f), mix(a.y, b.y, f) - up * 110, mix(a.s, b.s, f) * (1 + up * 0.35), mix(a.r, b.r, f) + up * 14);
      name(f < 0.5 ? a.word : b.word);
      return;
    }
    const k0 = Math.min((H * 0.6) / 67, (W * 0.7) / 76);
    const k = k0 * Math.pow(k1 / k0, zoom);
    const q = (k0 - k) / (k0 - k1);
    car.style.transform = `translate(${mix(W / 2, x1, q) - CAR.x * k}px,${mix(H / 2, y1, q) - CAR.y * k}px) scale(${k})`;
    hang(CAR.x, CAR.y, CAR.s, CAR.r);
    name(CAR.word);
  }
  function hang(x, y, s, r) {
    tag.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`);
  }
  function name(word) {
    if (spot.textContent === word) return;
    spot.textContent = word;
    // The last stop is a sentence of its own.
    const last = word === STOPS[STOPS.length - 1].word;
    $("lead").hidden = last;
    $("more-note").hidden = !last;
    $("orderNote").hidden = last;
    spot.classList.toggle("long-line", last);
    spot.classList.remove("new");
    void spot.offsetWidth;
    spot.classList.add("new");
  }

  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (calm) {
    place(1, 0);
    addEventListener("resize", () => place(1, 0));
    return;
  }

  document.documentElement.classList.add("motion");
  const say = $("say");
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
  const skip = $("skip");
  const cuts = [...skip.querySelectorAll("s")];
  const yours = $("yours");
  const stage = $("stage");
  const top = $("top");
  const prog = (e) => {
    const r = e.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight));
  };

  let due = 0;
  const frame = () => {
    due = 0;
    // The hero card turns to face you as you scroll.
    const h = clamp(scrollY / Math.max(1, top.offsetHeight));
    stage.style.setProperty("--p", h.toFixed(3));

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

    const y = prog(yours);
    place(ease(clamp((y - 0.01) / 0.125)), clamp((y - 0.19) / 0.77) * (STOPS.length - 1));
    $("buy").classList.toggle("off", y < 0.125);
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

  const seeOnCar = document.querySelector('a[href="#yours"]');
  if (seeOnCar) {
    seeOnCar.onclick = (e) => {
      e.preventDefault();
      const top = yours.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + (yours.offsetHeight - innerHeight) * 0.18, behavior: "smooth" });
    };
  }
})();
