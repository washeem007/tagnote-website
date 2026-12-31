// The short film on the first screen, and the switch that lets drawings move only while you can see them.
(() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const film = document.getElementById("film");
  const api = window.TAGNOTE && window.TAGNOTE.card;

  if (film && api) {
    const $ = (id) => document.getElementById(id);
    // A card with its middle at x, y: size, tilt, colour number, words, where the QR is.
    const card = (x, y, s, r, c, t, l = "below") => {
      const [, w, h] = api.LAYS[l];
      return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" style="--card:${api.COLS[c][1]};--cardtext:${api.COLS[c][2]}">${api.card({ c, l, t }, `x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"`)}</g>`;
    };

    // First a suitcase is scanned, and its owner answers.
    $("fThing").innerHTML = `<g transform="translate(-1464 -17) scale(.79)"><use href="#luggage"/>${card(2130, 398, 0.5, 7, 0, "Found this?")}</g>`;
    $("fCard").innerHTML = card(445, 322, 0.625, 0, 0, "Found this?");
    const words = { tag: "Blue suitcase", reply: "On my way, thanks!", r1: "I found this", r2: "I have it with me", r3: "It's in the way" };
    film.querySelectorAll("[data-f]").forEach((e) => (e.textContent = words[e.dataset.f]));

    // Then the other places a tag can go, one after the other.
    const floor = (y, w) => `<ellipse cx="300" cy="${y}" rx="${w}" ry="13" style="fill:var(--floor)"/>`;
    const KEY = '<circle r="34" fill="none" stroke="#E3C27A" stroke-width="17"/><path d="M0 40V178M0 128H34M0 164H26" fill="none" stroke="#E3C27A" stroke-width="17" stroke-linecap="round"/>';
    const MORE = [
      ["Your car", `<g transform="translate(-24 90) scale(.54)"><use href="#wholecar"/>${card(352, 346, 0.36, 0, 0, "Need me to move?")}</g>`],
      ["Your keys", `<circle cx="300" cy="120" r="62" fill="none" stroke="#D5DBDE" stroke-width="13"/><g transform="translate(205 206) rotate(24)">${KEY}</g><path d="M326 180Q344 196 352 214" fill="none" stroke="#D5DBDE" stroke-width="9" stroke-linecap="round"/>${card(382, 332, 0.76, -8, 6, "Found these?")}`],
      ["Your helmet", `${floor(462, 190)}<path d="M112 330Q96 116 300 100Q492 104 500 296Q502 344 486 380Q478 398 452 398H400L372 446H190Q146 446 132 414Q116 376 112 330Z" fill="#C4351F"/><path d="M300 100Q492 104 500 296H352Q318 290 318 252Q320 196 362 150Q336 108 300 100Z" fill="#E14F36" opacity=".55"/><path d="M492 236Q502 262 501 312Q500 334 482 334H372Q338 330 338 292Q340 252 382 238Q440 222 492 236Z" fill="#101B20"/><path d="M382 254Q430 242 480 250" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="8" stroke-linecap="round"/><path d="M190 446H372L384 426H178Z" fill="#7C1B0E"/>${card(218, 292, 0.52, -5, 7, "Found this?")}`],
      ["Your wallet", `${floor(438, 200)}${card(312, 216, 0.86, -4, 2, "Found this?", "right")}<path d="M110 250Q110 226 134 226H466Q490 226 490 250V402Q490 426 466 426H134Q110 426 110 402Z" fill="#8A5230"/><path d="M110 262Q110 240 134 240H466Q490 240 490 262V402Q490 426 466 426H134Q110 426 110 402Z" fill="#A5673F"/><path d="M126 258H474V410H126Z" fill="none" stroke="#E9C39B" stroke-width="3" stroke-dasharray="10 8"/><path d="M490 300H428Q402 300 402 328T428 356H490Z" fill="#7A4526"/><circle cx="432" cy="328" r="10" fill="#E3C27A"/>`],
      ["Your laptop", `<g transform="translate(-1716 100) scale(.56)"><use href="#laptop"/>${card(3600, 348, 0.68, 0, 3, "Found this?")}</g>`],
      ["Your hotel door", `${floor(488, 170)}<rect x="152" y="44" width="296" height="444" rx="10" fill="#D8C7A6"/><rect x="172" y="64" width="256" height="424" rx="4" fill="#5B3A26"/><path d="M196 96H404V236H196ZM196 266H404V462H196Z" fill="none" stroke="#432816" stroke-width="7"/><rect x="262" y="118" width="76" height="40" rx="8" fill="#E3C27A"/><text x="300" y="147" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#3A2212">214</text><rect x="374" y="244" width="34" height="84" rx="12" fill="#C9CED1"/><path d="M391 282H326" stroke="#EDF0F1" stroke-width="15" stroke-linecap="round"/><path d="M330 284L300 318M330 284L344 318" stroke="#E9E3D6" stroke-width="5"/>${card(322, 388, 0.46, 0, 5, "Looking for me?")}`]
    ];
    $("fMore").innerHTML = MORE.map(([name, art], i) => `<g class="fm" style="--i:${i}">${art}<text class="fword" x="300" y="556" text-anchor="middle">${name}</text></g>`).join("");

    const stop = $("filmStop");
    stop.hidden = calm;
    stop.onclick = () => stop.setAttribute("aria-label", film.classList.toggle("stopped") ? "Play the film" : "Pause the film");
  }

  const see = new IntersectionObserver((list) => list.forEach((x) => x.target.classList.toggle("live", x.isIntersecting)));
  document.querySelectorAll("[data-live]").forEach((e) => see.observe(e));

  // Safe from spam: tap a picture to read why.
  const safe = document.getElementById("safe");
  if (safe) {
    safe.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      [...safe.children].forEach((x) => x.setAttribute("aria-pressed", x === b));
      document.getElementById("why").textContent = b.dataset.why;
    };
  }
})();
