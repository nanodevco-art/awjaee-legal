// Progressive visual cue only: no content is hidden, with or without JS.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('entering');
    observer.unobserve(entry.target);
  }), {threshold: 0.16});
  document.querySelectorAll('.chapter').forEach(section => observer.observe(section));
}
