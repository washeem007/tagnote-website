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
  const hero = $("top");
  const story = $("how");
  const scene = story.querySelector(".scene");
  const ts = [...story.querySelectorAll(".t")];
  const yours = $("yours");
  const skip = $("skip");
  const cuts = [...skip.querySelectorAll("s")];
  const slide = $("slide");
  const prog = (e) => {
    const r = e.getBoundingClientRect();
    return clamp((56 - r.top) / (r.height - innerHeight + 56));
  };

  let due = 0;
  const frame = () => {
    due = 0;
    const h = prog(hero);
    const e = ease(h);
    $("heroCard").style.transform = `translateY(${mix(0, -innerHeight * 0.36, e)}px) rotateX(${mix(38, 0, e)}deg) rotateZ(${mix(-9, 0, e)}deg) scale(${mix(1, 1.22, e)})`;
    $("heroText").style.opacity = clamp(1 - h * 2.6);
    $("heroText").style.transform = `translateY(${-h * 110}px)`;
    $("heroText").style.visibility = h > 0.42 ? "hidden" : "";

    const r = say.getBoundingClientRect();
    const sp = clamp((innerHeight * 0.82 - r.top) / (innerHeight * 0.45 + r.height * 0.6));
    words.forEach((w, i) => {
      w.style.opacity = mix(0.16, 1, clamp(sp * words.length * 1.1 - i));
    });

    const k = skip.getBoundingClientRect();
    const cut = clamp((innerHeight * 0.8 - k.top) / (innerHeight * 0.45));
    cuts.forEach((x, i) => x.style.setProperty("--cut", clamp(cut * cuts.length - i)));

    // The two rows of reasons slide past each other as you scroll.
    const b = slide.getBoundingClientRect();
    const across = clamp((innerHeight - b.top) / (innerHeight + b.height));
    [...slide.children].forEach((row, i) => {
      const spare = row.offsetWidth - innerWidth;
      const travel = Math.max(spare + 40, innerWidth * 0.16);
      const start = spare > 0 ? 20 : (innerWidth - row.offsetWidth + travel) / 2;
      row.style.transform = `translateX(${start - travel * (i ? 1 - across : across)}px)`;
    });

    const s = Math.min(3, 1 + Math.floor(prog(story) * 3));
    if (scene.dataset.s != s || !scene.dataset.go) {
      scene.dataset.s = s;
      scene.dataset.go = 1;
      ts.forEach((t, i) => {
        t.classList.toggle("on", i === s - 1);
        t.classList.toggle("gone", i < s - 1);
      });
    }

    const y = prog(yours);
    place(ease(clamp((y - 0.08) / 0.62)));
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
