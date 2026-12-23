(() => {
  const QR = "M0 0.5h7m2 0h2m1 0h2m4 0h7m-25 1h1m5 0h1m2 0h2m2 0h1m2 0h1m1 0h1m5 0h1m-25 1h1m1 0h3m1 0h1m2 0h1m1 0h6m1 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m1 0h1m4 0h2m3 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m3 0h1m1 0h3m3 0h1m1 0h3m1 0h1m-25 1h1m5 0h1m1 0h1m5 0h1m1 0h1m1 0h1m5 0h1m-25 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-17 1h2m5 0h1m-15 1h2m3 0h1m2 0h1m1 0h1m1 0h4m1 0h2m1 0h1m-22 1h1m1 0h1m2 0h1m1 0h1m1 0h1m1 0h2m2 0h2m1 0h2m1 0h1m2 0h1m-25 1h1m3 0h6m1 0h8m5 0h1m-25 1h1m3 0h2m1 0h2m1 0h1m6 0h1m3 0h1m1 0h1m-24 1h3m2 0h2m1 0h1m1 0h1m2 0h4m1 0h1m2 0h4m-22 1h1m4 0h1m3 0h1m2 0h1m2 0h2m1 0h2m1 0h1m-25 1h3m3 0h1m1 0h2m2 0h2m1 0h1m3 0h3m2 0h1m-21 1h1m5 0h1m1 0h2m2 0h2m3 0h1m-22 1h2m2 0h1m1 0h3m2 0h1m3 0h7m2 0h1m-17 1h1m2 0h1m1 0h2m1 0h1m3 0h4m-24 1h7m2 0h1m1 0h1m2 0h1m1 0h1m1 0h1m1 0h1m3 0h1m-25 1h1m5 0h1m4 0h1m1 0h1m1 0h2m3 0h2m1 0h2m-25 1h1m1 0h3m1 0h1m2 0h4m2 0h6m2 0h2m-25 1h1m1 0h3m1 0h1m6 0h1m3 0h1m2 0h2m1 0h1m-24 1h1m1 0h3m1 0h1m1 0h1m3 0h1m6 0h6m-25 1h1m5 0h1m1 0h1m7 0h1m2 0h1m1 0h1m-22 1h7m2 0h1m1 0h1m1 0h1m2 0h3m1 0h2m2 0h1";
  const N = 25;
  const COLS = [
    ["Emerald", "#0F5C46", "#fff"],
    ["Ink", "#14161A", "#fff"],
    ["Navy", "#1E3A5F", "#fff"],
    ["Burgundy", "#6E1F2B", "#fff"],
    ["Sky", "#BCD7E6", "#14161A"],
    ["Sand", "#E6D8BD", "#14161A"],
    ["Yellow", "#F2C230", "#14161A"],
    ["White", "#FFFFFF", "#14161A"]
  ];
  const LAYS = {
    below: ["Below", 240, 320],
    right: ["Right", 380, 214],
    left: ["Left", 380, 214],
    round: ["Round", 300, 300]
  };
  const CX = 352;
  const CY = 346;

  const esc = (s) => s.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const bad = (t) => (t.match(/\d/g) || []).length >= 7;

  // One function draws the card everywhere, so every preview always matches.
  const FF = 'font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif"';
  const txt = (x, y, s, w, t, a = "middle") =>
    `<text class="ctx" x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" ${FF}>${esc(t)}</text>`;
  const qr = (x, y, s) =>
    `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="10" fill="#fff"/><svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="-4 -4 ${N + 8} ${N + 8}" shape-rendering="crispEdges"><path d="${QR}" stroke="#14161A" fill="none"/></svg>`;

  const pen = document.createElement("canvas").getContext("2d");
  pen.font = "700 100px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const fit = (t, max, w) => Math.min(max, (w / (Math.max(pen.measureText(t).width, 1) / 100)) * 0.97);

  function lines(t) {
    const o = [];
    for (const w of t.split(/\s+/)) {
      const l = o[o.length - 1];
      if (l !== undefined && (l + " " + w).length <= 10) {
        o[o.length - 1] = l + " " + w;
      } else {
        o.push(w);
      }
    }
    return o;
  }

  function labelFor(state) {
    const t = state.t.trim();
    return (t || "Blank") + ", " + COLS[state.c][0] + " card, QR " + LAYS[state.l][0].toLowerCase();
  }

  function card(state, attr = "") {
    const [, w, h] = LAYS[state.l];
    const t = state.t.trim();
    let b;
    if (state.l === "round") {
      b =
        `<circle class="cbg" cx="150" cy="150" r="150"/><circle cx="150" cy="150" r="149" fill="none" stroke="#14161A" stroke-opacity=".12"/>` +
        txt(150, 64, fit(t, 24, 188), 700, t) +
        qr(74, 80, 152) +
        txt(150, 257, 13, 500, "Scan to send a note") +
        txt(150, 277, 12, 700, "TagNote");
    } else {
      b = `<rect class="cbg" width="${w}" height="${h}" rx="20"/><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="19.5" fill="none" stroke="#14161A" stroke-opacity=".12"/>`;
      if (state.l === "below") {
        b +=
          txt(120, 45, fit(t, 24, 204), 700, t) +
          qr(24, 64, 192) +
          txt(120, 281, 14, 500, "Scan to send me a note") +
          txt(120, 303, 12, 700, "TagNote");
      } else {
        const q = state.l === "right" ? 188 : 18;
        const x = state.l === "right" ? 20 : 212;
        const L = lines(t);
        const f = Math.min(27, ...L.map((l) => fit(l, 27, 148)));
        b +=
          qr(q, 20, 174) +
          L.map((l, i) => txt(x, 24 + f * 0.8 + i * f * 1.12, f, 700, l, "start")).join("") +
          txt(x, 172, 13, 500, "Scan to send a note", "start") +
          txt(x, 192, 12, 700, "TagNote", "start");
      }
    }
    return `<svg class="cardsvg" viewBox="0 0 ${w} ${h}" ${attr} role="img" aria-label="${esc(labelFor(state))}">${b}</svg>`;
  }

  function draw(state) {
    document.querySelectorAll("[data-card]").forEach((e) => {
      e.innerHTML = card(state);
      e.dataset.l = state.l;
      e.style.aspectRatio = LAYS[state.l][1] + "/" + LAYS[state.l][2];
      if (e.closest(".scene")) {
        e.style.marginTop = (-105 * LAYS[state.l][2]) / LAYS[state.l][1] + "px";
      }
    });
    const carCard = document.getElementById("carcard");
    if (carCard) {
      const [, w, h] = LAYS[state.l];
      const k = state.l === "below" ? 0.21 : 0.2;
      carCard.innerHTML = card(
        state,
        `x="${CX - (w * k) / 2}" y="${CY - (h * k) / 2}" width="${w * k}" height="${h * k}"`
      ).replace('class="cardsvg"', 'overflow="visible"');
    }
    const count = document.getElementById("count");
    if (count) {
      count.textContent = state.t.length + " of 20";
    }
  }

  function tint(state) {
    const [n, c, t] = COLS[state.c];
    const r = document.documentElement.style;
    r.setProperty("--card", c);
    r.setProperty("--cardtext", t);
    const cname = document.getElementById("cname");
    if (cname) cname.textContent = n;
    const label = labelFor(state);
    document.querySelectorAll("[data-card] > svg").forEach((e) => e.setAttribute("aria-label", label));
  }

  window.TAGNOTE = window.TAGNOTE || {};
  window.TAGNOTE.card = { COLS, LAYS, CX, CY, bad, card, draw, tint };
})();
