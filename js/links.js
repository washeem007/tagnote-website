// The phone number and address on the contact page come from config.js.
document.querySelectorAll("[data-contact]").forEach((box) => {
  const text = ((window.TAGNOTE && window.TAGNOTE[box.dataset.contact]) || "").trim();
  if (!text) return;
  const link = box.querySelector("p a");
  (link || box.querySelector("p")).textContent = text;
  if (link) link.href = "tel:" + text.replace(/[^+0-9]/g, "");
  box.hidden = false;
});

// Every link from this website into the TagNote app is set here.
(() => {
  const app = ((window.TAGNOTE && window.TAGNOTE.APP_URL) || "").replace(/\/+$/, "");
  if (!app) return;

  // Opens the connection early, so Sign in feels instant.
  const early = document.createElement("link");
  early.rel = "preconnect";
  early.href = app;
  document.head.append(early);

  const links = [...document.querySelectorAll("[data-app-path]")];
  links.forEach((a) => {
    a.href = app + a.dataset.appPath;
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      a.classList.add("going");
      setTimeout(() => a.classList.remove("going"), 6000);
    });
  });
  // Coming back with the Back button must not leave a button spinning.
  addEventListener("pageshow", () => links.forEach((a) => a.classList.remove("going")));
})();

// The bar leaves when you scroll down, so there is more room to read, and is back as soon as you scroll up.
(() => {
  const bar = document.querySelector(".bar");
  if (!bar) return;
  const show = () => bar.classList.remove("away");
  let last = scrollY;
  addEventListener(
    "scroll",
    () => {
      // A phone bounces at both ends of the page. That is not scrolling.
      const y = Math.min(Math.max(0, scrollY), document.documentElement.scrollHeight - innerHeight);
      if (y < last || y < 80) show();
      else if (y - last < 6) return; // too little to count: wait for more
      else if (!bar.querySelector(":focus-visible")) bar.classList.add("away");
      last = y;
    },
    { passive: true }
  );
  bar.addEventListener("focusin", show);
})();
