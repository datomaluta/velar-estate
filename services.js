/* ---------- services on the main page ----------
   Four services and the way to all of them. Every card is a link to the page of the services; how they come in and move is in lines.js */
(() => {
  const cards = $$('.cards .card'), wide = matchMedia('(min-width: 900px)');
  lines.watch(cards, lines.enter);
  cards.forEach(card => card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) lines.move(card); }));
})();
