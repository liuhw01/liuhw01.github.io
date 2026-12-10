document.querySelectorAll('.paper-demo-play').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const video = document.createElement('video');
    video.src = link.href;
    video.poster = link.querySelector('img').src;
    video.controls = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-label', link.getAttribute('aria-label'));
    link.replaceWith(video);
    video.focus();
    video.play().catch(() => {});
  });
});
