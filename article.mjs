import { mountLabs } from './labs.mjs';

function setupReadingProgress() {
  const bar = document.querySelector('.article-progress');
  const links = [...document.querySelectorAll('.article-aside a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;

  function render() {
    frame = 0;
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = limit > 0 ? window.scrollY / limit : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, fraction)) + ')';
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 120);
    for (const [index, link] of links.entries()) {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  render();
}

function setupCodeCopy() {
  if (!navigator.clipboard?.writeText) return;
  for (const pre of document.querySelectorAll('pre')) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const block = document.createElement('div');
    const button = document.createElement('button');
    let reset;
    block.className = 'code-block';
    button.className = 'copy-code';
    button.type = 'button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code block');
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy unavailable';
      }
      reset = setTimeout(() => { button.textContent = 'Copy'; }, 1800);
    });
    pre.before(block);
    block.append(pre, button);
  }
}

setupReadingProgress();
mountLabs(document);
setupCodeCopy();
