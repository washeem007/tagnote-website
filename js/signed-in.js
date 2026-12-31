// The front page opens the TagNote app at once for people who are signed in there.
// The app leaves a small mark (tn_in) for this, with no personal details. "View the website" in the app adds ?stay=1.
// Someone who clicks here from another page of this website also stays.
(() => {
  const signedIn = /(^|;\s*)tn_in=1(;|$)/.test(document.cookie);
  const stay = new URLSearchParams(location.search).has("stay");
  const fromHere = document.referrer.startsWith(location.origin + "/");
  const app = ((window.TAGNOTE && window.TAGNOTE.APP_URL) || "").replace(/\/+$/, "");
  if (signedIn && !stay && !fromHere && app) location.replace(app + "/");
})();
