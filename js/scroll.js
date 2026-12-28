// Movement that follows the scroll. With "reduce motion" on, everything simply stands in place.
(() => {
  const $ = (id) => document.getElementById(id);
  const car = $("car");
  const park = $("park");
  if (!car || !park) return;

  const CX = (window.TAGNOTE && window.TAGNOTE.card && window.TAGNOTE.card.CX) || 352;
  const CY = (window.TAGNOTE && window.TAGNOTE.card && window.TAGNOTE.card.CY) || 346;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, p) => a + (b - a) * p;
  const ease = (p) => p * p * (3 - 2 * p);

  function place(p) {
    const W = park.clientWidth;
    const H = park.clientHeight;
    const small = W < 760;
    const k1 = small ? (W * 1.75) / 1200 : Math.min((W * 0.96) / 1200, (H * 0.74) / 750);
    const x1 = small ? W * 0.42 : (W - 1200 * k1) / 2 + CX * k1;
    const y1 = small ? H * 0.66 : H - 710 * k1 + CY * k1;
    const k0 = Math.min((H * 0.6) / 67, (W * 0.7) / 76);
    const k = k0 * Math.pow(k1 / k0, p);
    const q = (k0 - k) / (k0 - k1);
    car.style.transform = `translate(${mix(W / 2, x1, q) - CX * k}px,${mix(H / 2, y1, q) - CY * k}px) scale(${k})`;
  }

  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (calm) {
    place(1);
    addEventListener("resize", () => place(1));
    return;
  }

  document.documentElement.classList.add("motion");
  const say = $("say");
  say.innerHTML = say.textContent
    .split(" ")
    .map((w) => `<span>${w}</span>`)
    .join(" ");
  const words = [...say.children];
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

    // The words light up one after the other.
    const r = say.getBoundingClientRect();
    const lit = clamp((innerHeight * 0.82 - r.top) / (innerHeight * 0.45 + r.height * 0.6));
    words.forEach((w, i) => {
      w.style.opacity = mix(0.16, 1, clamp(lit * words.length * 1.1 - i));
    });

    // The chores nobody has to do are crossed out one by one.
    const k = skip.getBoundingClientRect();
    const cut = clamp((innerHeight * 0.8 - k.top) / (innerHeight * 0.45));
    cuts.forEach((x, i) => x.style.setProperty("--cut", clamp(cut * cuts.length - i)));

    const y = prog(yours);
    place(ease(clamp((y - 0.05) / 0.65)));
    $("buy").classList.toggle("off", y < 0.62);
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
      scrollTo({ top: top + (yours.offsetHeight - innerHeight) * 0.86, behavior: "smooth" });
    };
  }
})();
