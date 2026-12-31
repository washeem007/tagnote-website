// The card designer. It runs only in the visitor's browser.
(() => {
  const api = window.TAGNOTE && window.TAGNOTE.card;
  const $ = (id) => document.getElementById(id);
  if (!api || !$("cols") || !$("lay") || !$("text")) return;

  const { COLS, LAYS, bad, draw, tint } = api;
  let S = { c: 0, l: "below", t: "Need me to move?" };
  try {
    const o = JSON.parse(localStorage.getItem("tagnote-card"));
    if (
      o &&
      Number.isInteger(o.c) &&
      COLS[o.c] &&
      Object.prototype.hasOwnProperty.call(LAYS, o.l) &&
      typeof o.t === "string" &&
      !bad(o.t)
    ) {
      S = { c: o.c, l: o.l, t: o.t.slice(0, 20) };
    }
  } catch (e) {}

  // When ordering is open, the button takes the chosen design to the app in the link.
  const order = $("order");
  const open = window.TAGNOTE.ORDERS_OPEN === true;
  if (order && open) {
    $("orderText").textContent = "Order now";
    $("orderNote").textContent = "Next, sign in, check your card and enter your address. Delivery is in Colombo 01 to 15 for now.";
  }
  const syncOrder = () => {
    if (!order || !open) return;
    const params = new URLSearchParams();
    params.set("colour", COLS[S.c][0].toLowerCase());
    params.set("layout", S.l);
    const words = S.t.trim();
    if (words) params.set("words", words);
    params.set("from", "website");
    order.href = window.TAGNOTE.APP_URL.replace(/\/+$/, "") + "/card?" + params.toString();
  };

  const keep = () => {
    syncOrder();
    try {
      localStorage.setItem("tagnote-card", JSON.stringify(S));
    } catch (e) {}
  };

  $("cols").innerHTML = COLS.map(
    ([n, c], i) =>
      `<label title="${n}"><input type="radio" name="c" value="${i}" aria-label="${n}"${i === S.c ? " checked" : ""}><i style="background:${c}"></i></label>`
  ).join("");

  const mini = {
    below: '<rect x="9" y="1" width="26" height="36" rx="4"/><rect class="q" x="14" y="12" width="16" height="16"/>',
    right: '<rect x="1" y="6" width="42" height="26" rx="4"/><rect class="q" x="23" y="11" width="16" height="16"/>',
    left: '<rect x="1" y="6" width="42" height="26" rx="4"/><rect class="q" x="5" y="11" width="16" height="16"/>'
  };
  $("lay").innerHTML = Object.keys(LAYS)
    .map(
      (k) =>
        `<label><input type="radio" name="l" value="${k}"${k === S.l ? " checked" : ""}><i><svg width="44" height="38" fill="#0F5C46" aria-hidden="true">${mini[k].replace('class="q"', 'fill="#fff"')}</svg></i>${LAYS[k][0]}</label>`
    )
    .join("");

  $("text").value = S.t;
  tint(S);
  draw(S);
  syncOrder();

  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const live = $("live");

  $("cols").onchange = (e) => {
    S.c = +e.target.value;
    tint(S);
    keep();
  };

  $("lay").onchange = async (e) => {
    S.l = e.target.value;
    keep();
    if (calm || !live.animate) {
      draw(S);
      return;
    }
    try {
      await live.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(90deg)" }], {
        duration: 190,
        easing: "ease-in"
      }).finished;
    } catch (x) {}
    draw(S);
    live.animate([{ transform: "rotateY(-90deg)" }, { transform: "rotateY(0)" }], {
      duration: 420,
      easing: "cubic-bezier(.2,.9,.3,1)"
    });
  };

  $("text").oninput = (e) => {
    const b = bad(e.target.value);
    $("err").textContent = b ? "Leave phone numbers off. Keeping yours private is the point." : "";
    e.target.setAttribute("aria-invalid", b);
    if (!b) {
      S.t = e.target.value;
      draw(S);
      keep();
    }
  };

  $("ideas").onclick = (e) => {
    if (e.target.tagName !== "BUTTON") return;
    $("text").value = e.target.textContent;
    $("text").dispatchEvent(new Event("input"));
  };

  // On a phone only one group of choices shows at a time.
  const tabs = [...document.querySelectorAll("#tabs button")];
  tabs.forEach((b) => {
    b.onclick = () => {
      $("form").dataset.tab = b.dataset.tab;
      tabs.forEach((x) => x.setAttribute("aria-pressed", x === b));
    };
  });
  const maker = $("design");
  $("text").addEventListener("focus", () => {
    if (!matchMedia("(max-width:859px) and (pointer:coarse)").matches) return;
    maker.classList.add("typing");
    setTimeout(() => $("table").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }), 250);
  });
  $("text").addEventListener("blur", () => setTimeout(() => document.activeElement === $("text") || maker.classList.remove("typing"), 300));

  $("form").onsubmit = (e) => e.preventDefault();

  if (!calm && matchMedia("(hover:hover)").matches) {
    $("table").onpointermove = (e) => {
      const r = $("table").getBoundingClientRect();
      live.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 26}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 20}deg)`;
    };
    $("table").onpointerleave = () => {
      live.style.transform = "";
    };
  }
})();
