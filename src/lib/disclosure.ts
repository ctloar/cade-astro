/**
 * Wires up the expand/collapse cards used by the Writing and Projects
 * sections.
 *
 * The whole card stays clickable for mouse users, but the accessible control
 * is a real <button> inside the card heading: activating it with Enter or
 * Space fires a click that bubbles up to the same handler, so there is only
 * one code path and `aria-expanded` can never drift out of sync.
 *
 * While collapsed the panel is `inert`, which keeps links inside it out of
 * the tab order — otherwise keyboard users would land on controls they
 * cannot see.
 */
export function wireDisclosures(options: {
  card: string;
  toggle: string;
  panel: string;
}) {
  document.querySelectorAll<HTMLElement>(options.card).forEach((card) => {
    const toggle = card.querySelector<HTMLButtonElement>(options.toggle);
    const panel = card.querySelector<HTMLElement>(options.panel);

    const setOpen = (open: boolean) => {
      card.dataset.open = open ? '1' : '0';
      toggle?.setAttribute('aria-expanded', String(open));
      if (open) panel?.removeAttribute('inert');
      else panel?.setAttribute('inert', '');
    };

    card.addEventListener('click', (event) => {
      // let links inside the panel behave like links
      if ((event.target as Element | null)?.closest('a')) return;
      setOpen(card.dataset.open !== '1');
    });
  });
}
