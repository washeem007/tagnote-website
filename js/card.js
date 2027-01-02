// The cards on the page. js/tagcard.js draws them: it is the same file as in the app, so a change there is copied here.
(() => {
  const SIZE = { vertical: [201, 320], horizontal: [380, 239] };

  // The front of a card with its middle at 0, 0, for the drawings of the car, the luggage and so on
  function front(colour, layout = "vertical") {
    const [w, h] = SIZE[layout];
    return TNCard.draw({ colour, layout }, "front", { attr: `overflow="visible" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"` });
  }

  function draw(state) {
    document.querySelectorAll("[data-card]").forEach((e) => {
      e.innerHTML = TNCard.draw(state, "front") + TNCard.draw(state, "back");
      e.dataset.l = state.layout;
    });
    const carCard = document.getElementById("carcard");
    // js/scroll.js puts it on the car, the luggage and so on.
    if (carCard) carCard.innerHTML = front(state.colour, state.layout);
  }

  window.TAGNOTE = window.TAGNOTE || {};
  window.TAGNOTE.card = { front, draw };
})();
