(() => {
  const nav = document.querySelector('.eph-nav');
  const mobile = matchMedia('(max-width: 850px)');
  const updateMenu = () => { nav.open = !mobile.matches; };
  updateMenu();
  mobile.addEventListener('change', updateMenu);

  const wide = matchMedia('(min-width: 120rem) and (min-height: 40rem)');
  let badge;
  let dismissed = false;
  try {
    dismissed = sessionStorage.getItem('eph.favorites.dismissed') === 'yes';
  } catch {}
  function updateBadge() {
    if (!wide.matches || dismissed) {
      badge?.remove();
      badge = undefined;
      return;
    }
    if (badge) return;
    const footerLink = document.querySelector('.eph-footer .eph-favorite');
    if (!footerLink) return;
    badge = document.createElement('div');
    badge.className = 'eph-favorite-badge';
    const link = footerLink.cloneNode(false);
    link.textContent = footerLink.textContent.trim();
    const dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.textContent = '×';
    dismiss.setAttribute('aria-label', 'Dismiss Google Favorites badge');
    dismiss.addEventListener('click', () => {
      dismissed = true;
      try { sessionStorage.setItem('eph.favorites.dismissed', 'yes'); } catch {}
      updateBadge();
      footerLink.focus({ preventScroll: true });
    });
    badge.append(link, dismiss);
    document.body.append(badge);
  }
  updateBadge();
  wide.addEventListener('change', updateBadge);
})();
