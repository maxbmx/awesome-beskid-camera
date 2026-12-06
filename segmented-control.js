// ScrollableSegmentedControl – pojedynczy wybór w kapsule, wzorowany na zachowaniu tabnav z apple.com.
//
// Stany są rozdzielone:
//  • wybór (selected)  – która opcja ma aria-checked; zmienia go tylko select(),
//  • przesunięcie (offset) – położenie listy; wynika z wyboru i geometrii (layout()),
//  • nadmiar (overflow, canPrev, canNext) – liczony z przesunięcia, steruje strzałkami i maską,
//  • interakcja – klik, strzałki, klawiatura; każda kończy się wywołaniem select(),
//  • animacja – w całości po stronie CSS (transition), JS tylko wyłącza ją przy pomiarach.
//
// Jak u Apple: lista nie przewija się gestem ani kółkiem. Wybrana opcja jest centrowana, a przy krańcach
// lista dosuwa się do brzegu. Strzałki wybierają poprzednią/następną opcję i znikają, gdy lista dojdzie do brzegu.
// biome-ignore lint/correctness/noUnusedVariables: klasa globalna, tworzona w app.js
class ScrollableSegmentedControl {
  constructor(root, { onSelect } = {}) {
    this.root = root;
    this.onSelect = onSelect;
    this.mask = root.querySelector('.seg-mask');
    this.list = root.querySelector('.seg-items');
    this.indicator = root.querySelector('.seg-indicator');
    this.prev = root.querySelector('.seg-prev');
    this.next = root.querySelector('.seg-next');
    this.offset = 0;
    this.max = 0;
    this.readItems();

    this.handleClick = e => {
      const item = e.target.closest('.chip');
      if (item && this.list.contains(item)) this.choose(this.items.indexOf(item), false);
    };
    this.handleKey = e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      this.choose(this.selectedIndex + step, true);
    };
    // Silniki bez overflow: clip przewijają kontener przy fokusie – cofamy to, położenie zależy tylko od transformacji
    this.handleScroll = () => { this.mask.scrollLeft = 0; };
    this.handlePrev = () => this.choose(this.selectedIndex - 1, false);
    this.handleNext = () => this.choose(this.selectedIndex + 1, false);
    this.list.addEventListener('click', this.handleClick);
    this.list.addEventListener('keydown', this.handleKey);
    this.prev.addEventListener('click', this.handlePrev);
    this.next.addEventListener('click', this.handleNext);
    this.mask.addEventListener('scroll', this.handleScroll);

    // Zmiana szerokości okna, obrót, powiększenie tekstu, doładowanie czcionki – pomiar od nowa, bez animacji
    this.resizeObserver = new ResizeObserver(() => this.layout(false));
    this.resizeObserver.observe(this.root);
    this.resizeObserver.observe(this.list);
    // Dodanie lub usunięcie opcji
    this.mutationObserver = new MutationObserver(() => { this.readItems(); this.layout(false); });
    this.mutationObserver.observe(this.list, { childList: true });

    this.layout(false);
    this.root.classList.add('is-ready');
  }

  readItems() {
    this.items = [...this.list.querySelectorAll('.chip')];
    if (this.items.length && this.selectedIndex === -1) this.mark(this.items[0]);
    else this.mark(this.items[this.selectedIndex]);
  }

  get selectedIndex() {
    return this.items.findIndex(item => item.getAttribute('aria-checked') === 'true');
  }

  // Wybór przez użytkownika: zmienia stan i powiadamia aplikację
  choose(index, moveFocus) {
    const item = this.items[index];
    if (!item) return;
    if (moveFocus) item.focus({ preventScroll: true });
    if (index === this.selectedIndex) return;
    this.select(item);
    if (this.onSelect) this.onSelect(item);
  }

  // Wybór programowy (np. przywrócenie zapisanego filtra): bez powiadomienia
  select(item, { animate = true } = {}) {
    if (!item || !this.items.includes(item)) return;
    this.mark(item);
    this.layout(animate);
  }

  mark(selected) {
    this.items.forEach(item => {
      const on = item === selected;
      item.classList.toggle('active', on);
      item.setAttribute('aria-checked', on ? 'true' : 'false');
      item.tabIndex = on ? 0 : -1; // jeden przystanek Tab na grupę, dalej strzałki
    });
  }

  layout(animate = true) {
    const item = this.items[this.selectedIndex];
    if (!item) return;
    if (!animate) this.root.classList.add('is-instant');
    const inner = this.mask.clientWidth;
    // Prostokąty: przesunięcie listy nie zmienia ich szerokości ani różnicy położeń
    const listRect = this.list.getBoundingClientRect();
    this.max = Math.max(0, listRect.width - inner);
    const overflow = this.max > 0.5;
    const rect = item.getBoundingClientRect();
    const left = rect.left - listRect.left;
    const center = left + rect.width / 2 - inner / 2;
    this.offset = overflow ? Math.min(this.max, Math.max(0, center)) : 0;

    this.list.style.transform = `translateX(${-this.offset}px)`;
    this.indicator.style.width = `${rect.width}px`;
    this.indicator.style.transform = `translateX(${left - this.offset}px)`;
    this.root.classList.toggle('is-overflowing', overflow);
    this.root.classList.toggle('can-prev', overflow && this.offset > 0.5);
    this.root.classList.toggle('can-next', overflow && this.offset < this.max - 0.5);
    if (!animate) {
      void this.root.offsetWidth; // zatwierdź położenie bez przejścia
      this.root.classList.remove('is-instant');
    }
  }

  destroy() {
    this.list.removeEventListener('click', this.handleClick);
    this.list.removeEventListener('keydown', this.handleKey);
    this.prev.removeEventListener('click', this.handlePrev);
    this.next.removeEventListener('click', this.handleNext);
    this.mask.removeEventListener('scroll', this.handleScroll);
    this.resizeObserver.disconnect();
    this.mutationObserver.disconnect();
  }
}
