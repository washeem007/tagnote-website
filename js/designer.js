// The card designer. It runs only in the visitor's browser.
(() => {
  const api = window.TAGNOTE && window.TAGNOTE.card;
  const $ = (id) => document.getElementById(id);
  if (!api || !window.TNCard || !$("cols") || !$("lay") || !$("kind")) return;
  const { draw } = api;

  const MOST = { kind: 16, name: 18 };
  const tidy = (v) => v.replace(/\s+/g, " ").trim();
  const size = (v) => (Intl.Segmenter ? [...new Intl.Segmenter().segment(v)].length : [...v].length);
  const problem = (v, most) =>
    (v.match(/\p{Nd}/gu) || []).length >= 7
      ? "Leave phone numbers off. Keeping yours private is the point."
      : size(v) > most
        ? `Keep it to ${most} characters or less.`
        : "";

  // The name is never remembered and never put in a link.
  let S = { colour: "emerald", layout: "vertical", kind: "Vehicle", name: "" };
  try {
    const o = JSON.parse(localStorage.getItem("tagnote-card"));
    if (TNCard.colours[o.colour]) S.colour = o.colour;
    if (o.layout === "horizontal") S.layout = o.layout;
    if (typeof o.kind === "string" && !problem(tidy(o.kind), MOST.kind)) S.kind = tidy(o.kind);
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
    const params = new URLSearchParams({ colour: S.colour, layout: S.layout });
    if (S.kind) params.set("kind", S.kind);
    params.set("from", "website");
    order.href = window.TAGNOTE.APP_URL.replace(/\/+$/, "") + "/card?" + params.toString();
  };

  const keep = () => {
    syncOrder();
    try {
      localStorage.setItem("tagnote-card", JSON.stringify({ colour: S.colour, layout: S.layout, kind: S.kind }));
    } catch (e) {}
  };
  const colourName = () => ($("cname").textContent = TNCard.colours[S.colour].name);

  $("cols").innerHTML = TNCard.order
    .map((k) => {
      const n = TNCard.colours[k].name;
      return `<label title="${n}"><input type="radio" name="c" value="${k}" aria-label="${n}"${k === S.colour ? " checked" : ""}><i style="background:${TNCard.dot(k)}"></i></label>`;
    })
    .join("");
  $("lay").innerHTML = [["vertical", "Vertical", 'x="11" y="2" width="22" height="34"'], ["horizontal", "Horizontal", 'x="4" y="8" width="36" height="22"']]
    .map(
      ([k, n, r]) =>
        `<label><input type="radio" name="l" value="${k}"${k === S.layout ? " checked" : ""}><i><svg width="44" height="38" fill="#04372F" aria-hidden="true"><rect ${r} rx="4"/></svg></i>${n}</label>`
    )
    .join("");

  $("kind").value = S.kind;
  colourName();
  draw(S);
  syncOrder();

  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const live = $("live");

  $("cols").onchange = (e) => {
    S.colour = e.target.value;
    colourName();
    draw(S);
    keep();
  };

  $("lay").onchange = async (e) => {
    S.layout = e.target.value;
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

  const check = (input) => {
    const v = tidy(input.value);
    const err = problem(v, MOST[input.id]);
    input.setAttribute("aria-invalid", !!err);
    return err ? { err } : { v };
  };
  const words = () => {
    const k = check($("kind"));
    const n = check($("name"));
    $("err").textContent = k.err || n.err || "";
    if (!k.err) S.kind = k.v;
    if (!n.err) S.name = n.v;
    draw(S);
    keep();
  };
  $("kind").oninput = $("name").oninput = words;

  $("ideas").onclick = (e) => {
    if (e.target.tagName !== "BUTTON") return;
    $("kind").value = e.target.textContent;
    words();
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
  [$("kind"), $("name")].forEach((input) => {
    input.addEventListener("focus", () => {
      if (!matchMedia("(max-width:859px) and (pointer:coarse)").matches) return;
      maker.classList.add("typing");
      setTimeout(() => $("table").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }), 250);
    });
    input.addEventListener("blur", () => setTimeout(() => $("form").contains(document.activeElement) && document.activeElement.tagName === "INPUT" && document.activeElement.type === "text" || maker.classList.remove("typing"), 300));
  });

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
