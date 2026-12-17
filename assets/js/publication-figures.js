const viewer = document.getElementById('figure-viewer');

if (viewer?.showModal) {
  const image = new Image();
  viewer.querySelector('.figure-panel').append(image);
  const title = viewer.querySelector('h3');
  for (const link of document.querySelectorAll('.publication-figure')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.paper + ' framework';
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}
