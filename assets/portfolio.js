const inquiry = document.querySelector('.investigation');
const links = Array.from(inquiry.querySelectorAll('.steps a'));
const panels = links.map(link => document.querySelector(link.hash));

function showStage(selected) {
  for (const [index, link] of links.entries()) {
    const active = link === selected;
    panels[index].hidden = !active;
    if (active) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
}

for (const link of links) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showStage(link);
  });
}

function syncHash() {
  const selected = links.find(link => link.hash === window.location.hash);
  if (selected) showStage(selected);
}
showStage(links[0]);
inquiry.classList.add('enhanced');
syncHash();
window.addEventListener('hashchange', syncHash);
