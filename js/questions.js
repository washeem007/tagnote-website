// Questions: one group at a time. Without this file, all groups simply stand below each other.
(() => {
  const box = document.getElementById("groups");
  if (!box) return;
  const groups = [...box.children];
  const pick = document.createElement("div");
  pick.className = "kindpick";
  pick.setAttribute("role", "group");
  pick.setAttribute("aria-label", "What is your question about?");
  const open = (n) => {
    groups.forEach((g, i) => (g.hidden = i !== n));
    [...pick.children].forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  };
  groups.forEach((g, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = g.dataset.group;
    b.onclick = () => open(i);
    pick.append(b);
  });
  box.classList.add("picked");
  box.before(pick);
  open(0);
})();
