// Prices for the number of tags you choose. The app must charge the same.
(() => {
  const EXTRA = 100; // Rs, for each tag after the first
  const MOST = 10; // where the + button stops
  const $ = (id) => document.getElementById(id);
  const out = $("tags");
  if (!out) return;
  let n = 1;
  const show = () => {
    const words = n === 1 ? "1 tag" : n + " tags";
    out.textContent = words;
    document.querySelectorAll("[data-tags]").forEach((e) => (e.textContent = words));
    const price = {};
    document.querySelectorAll("[data-plan]").forEach((e) => {
      price[e.dataset.plan] = +e.dataset.plan + (n - 1) * EXTRA;
      e.textContent = price[e.dataset.plan].toLocaleString("en-US");
    });
    // The price a month, so nobody takes the whole price for a monthly one.
    document.querySelectorAll("[data-month]").forEach((e) => {
      const k = e.dataset.month;
      const month = price[k] / (k === "800" ? 12 : 24);
      e.textContent = Math.round(month);
      document.querySelector(`[data-about="${k}"]`).textContent = Number.isInteger(month) ? "" : "about ";
    });
    $("save").textContent = (price[800] * 2 - price[1200]).toLocaleString("en-US");
    $("fewer").disabled = n === 1;
    $("more-tags").disabled = n === MOST;
  };
  $("fewer").onclick = () => { n = Math.max(1, n - 1); show(); };
  $("more-tags").onclick = () => { n = Math.min(MOST, n + 1); show(); };
})();
