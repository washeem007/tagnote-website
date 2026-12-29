// "Try it" demo. Nothing is sent anywhere. It only changes what these two example phones show.
(() => {
  const demo = document.getElementById("demo");
  const hint = document.getElementById("hint");
  if (!demo || !hint) return;
  // For each kind: what was scanned, the name of the tag, the reasons (the last one is urgent) and the replies.
  // The app must offer the same reasons and replies before the website is published.
  const KINDS = {
    Car: [
      "the tag on a parked car",
      "WP CAB-1234",
      ["Blocking access", "Lights left on", "Window or door open", "Being towed or clamped", "Child or pet inside"],
      ["Coming in 2 mins", "Coming in 10 mins", "I can't come right now", "Thanks, noted"]
    ],
    Bag: [
      "the tag on a lost bag",
      "Black backpack",
      ["I found this", "I have it with me", "Handed it to staff", "It's in the way", "Urgent"],
      ["Thank you! On my way", "Please keep it safe", "Please give it to staff", "Thanks, noted"]
    ],
    Pet: [
      "the tag on a dog's collar",
      "Biscuit",
      ["I found your pet", "Pet is with me, safe", "Pet looks hurt", "Pet is loose nearby", "Urgent"],
      ["Thank you! On my way", "Please stay with my pet", "Please take them to a vet", "Thanks, noted"]
    ],
    Home: [
      "the tag at a front gate",
      "No. 14, front gate",
      ["Parcel or delivery", "Visitor at the door", "Door or gate open", "Water or power problem", "Urgent"],
      ["Coming to the door", "Please leave it at the gate", "Can't come to the door now", "Thanks, noted"]
    ]
  };
  let first = hint.textContent;
  const all = (s) => [...demo.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let timer = 0;

  const go = (step, show, words) => {
    demo.dataset.step = step;
    demo.dataset.show = show;
    hint.textContent = words;
    // Only the screens that can be seen may be reached with the keyboard.
    all(".scr").forEach((s) => (s.inert = !s.classList.contains("s" + step)));
  };
  // On a small screen only one phone fits, so the view moves to the other phone after a moment.
  const later = (show) => {
    clearTimeout(timer);
    timer = setTimeout(() => (demo.dataset.show = show), calm ? 0 : 1100);
  };

  all("#reasons button").forEach((b) => {
    b.onclick = () => {
      all("[data-reason]").forEach((x) => (x.textContent = b.textContent));
      demo.classList.toggle("urgent", b.classList.contains("red"));
      go(2, "them", "You're told at once. Now reply, or ask for their number.");
      later("you");
    };
  });
  all("#replies button").forEach((b) => {
    b.onclick = () => {
      all("[data-reply]").forEach((x) => (x.textContent = b.textContent));
      go(3, "you", "Done. They know, and your number was never shown.");
      later("them");
    };
  });
  document.getElementById("ask").onclick = () => {
    go(4, "you", "Now be the person who scanned. You can share your number, or not.");
    later("them");
  };
  all("#share button").forEach((b, i) => {
    b.onclick = () => {
      const yes = i === 0;
      demo.querySelector("[data-theirs]").textContent = yes ? "Number shared" : "That's fine";
      demo.querySelector("[data-theirs2]").textContent = yes ? "The owner may call you soon." : "Your number was not shared.";
      demo.querySelector("[data-mine]").textContent = yes ? "They shared their number" : "They'd rather not share it";
      demo.querySelector("[data-mine2]").textContent = yes ? "Tap it to call: 07X XXX XXXX" : "You can still send a reply.";
      document.getElementById("gotIcon").className = yes ? "done" : "moon";
      go(5, "them", yes ? "Done. If you call, your number shows, like in any call." : "Done. Nobody has to share a number.");
      later("you");
    };
  });
  const restart = () => {
    clearTimeout(timer);
    demo.classList.remove("urgent");
    go(1, "them", first);
  };
  document.getElementById("again").onclick = restart;

  const picks = [...document.querySelectorAll("#kinds button")];
  picks.forEach((b) => {
    b.onclick = () => {
      const [where, tag, reasons, replies] = KINDS[b.textContent];
      picks.forEach((x) => x.setAttribute("aria-pressed", x === b));
      all("[data-tag]").forEach((x) => (x.textContent = tag));
      all("#reasons button").forEach((x, i) => (x.textContent = reasons[i]));
      all("#replies button").forEach((x, i) => (x.textContent = replies[i]));
      first = `You've just scanned ${where}.`;
      restart();
    };
  });
  go(1, "them", first);
})();
