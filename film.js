(() => {
  const trigger = document.querySelector('#video');
  const modal = document.querySelector('#film-dialog');
  if (!modal || typeof modal.showModal !== 'function') return;
  const movie = modal.querySelector('video');
  const error = document.querySelector('#film-error');
  const close = document.querySelector('#film-close');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', modal.id);

  function openMovie(play) {
    if (modal.open) return;
    const portrait = matchMedia('(orientation: portrait)').matches;
    modal.classList.toggle('portrait', portrait);
    const src = portrait ? movie.dataset.portrait : trigger.getAttribute('href');
    error.hidden = true;
    error.querySelector('a').href = src;
    movie.preload = play ? 'auto' : 'metadata';
    if (movie.getAttribute('src') !== src || movie.error) movie.src = src;
    modal.showModal();
    if (movie.ended) movie.currentTime = 0;
    if (play) movie.play().catch(() => {
      // Browser autoplay settings may require another tap on the native controls.
      if (movie.error) error.hidden = false;
    });
  }

  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openMovie(true);
  });
  movie.addEventListener('error', () => { error.hidden = false; });
  close.addEventListener('click', () => modal.close());
  error.querySelector('a[href="#guide"]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    movie.pause();
    movie.preload = 'none';
    if (location.hash === '#video') history.replaceState(null, '', location.pathname + location.search);
    trigger.focus({preventScroll:true});
  });
  const openFromLink = () => {
    if (location.hash === '#video') openMovie(false);
  };
  window.addEventListener('hashchange', openFromLink);
  openFromLink();
})();
