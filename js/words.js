// Small changing pictures and words: the first screen, and the last line of the page.
(() => {
  const $ = (id) => document.getElementById(id);
  const api = window.TAGNOTE && window.TAGNOTE.card;
  const hero = $("heroCard");
  const roll = $("roll");
  if (!api || !hero || !roll) return;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Colour number, words on the card, what they tap, the tag's name, your reply.
  const SHOW = [
    [0, "Need me to move?", "Blocking access", "WP CAB-1234", "Coming in 2 mins"],
    [2, "Found this?", "I found this", "Black backpack", "Please keep it safe"],
    [6, "Found me?", "I found your pet", "Biscuit", "Thank you! On my way"],
    [3, "Looking for us?", "Parcel or delivery", "No. 14, front gate", "Please leave it at the gate"]
  ];
  let n = 0;
  const show = () => {
    const [c, t, said, tag, reply] = SHOW[n];
    hero.style.setProperty("--card", api.COLS[c][1]);
    hero.style.setProperty("--cardtext", api.COLS[c][2]);
    hero.style.aspectRatio = "240/320";
    hero.innerHTML = api.card({ c, l: "below", t });
    $("heroSay").textContent = said;
    $("heroTag").textContent = tag + ", just now";
    $("heroReply").textContent = reply;
  };
  show();
  if (calm) return;

  // Runs only while that part of the page can be seen.
  const every = (el, ms, fn) => {
    let t = 0;
    new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = setInterval(() => document.hidden || fn(), ms);
    }).observe(el);
  };
  const again = (el, name) => {
    el.classList.remove(name);
    void el.offsetWidth;
    el.classList.add(name);
  };

  every(hero, 4200, () => {
    n = (n + 1) % SHOW.length;
    show();
    [hero, $("heroSay").parentNode, $("heroReply").parentNode].forEach((el) => again(el, "swap"));
  });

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
