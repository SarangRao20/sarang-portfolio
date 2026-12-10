const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const easeOut = [.16, 1, .3, 1];
const motionButton = document.querySelector('[data-motion-toggle]');
const engine = window.Motion;

function reducedByChoice() {
  try { return sessionStorage.getItem('portfolio-motion') === 'off'; }
  catch { return false; }
}

let userPaused = reducedByChoice();
let stopEffects = () => {};
let motionEnabled = false;

function setupArchive(filters) {
  const items = [...document.querySelectorAll('.archive-list [data-group]')];
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const status = filters.querySelector('[data-filter-status]');
  filters.hidden = false;
  let animation;

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const group = button.dataset.filter;
      for (const entry of buttons) entry.setAttribute('aria-pressed', String(entry === button));
      const visible = items.filter(item => {
        item.hidden = group !== 'all' && !item.dataset.group.split(' ').includes(group);
        return !item.hidden;
      });
      status.textContent = visible.length + (visible.length === 1 ? ' project shown' : ' projects shown');
      animation?.cancel();
      if (motionEnabled && visible.length) {
        animation = engine.animate(visible, { opacity: [.48, 1], x: [-13, 0] }, {
          duration: .44, delay: engine.stagger(.045), ease: easeOut,
        });
      }
    });
  }
}

function setupTilt(element) {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {};
  let control;

  function turn(event) {
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    control?.stop();
    control = engine.animate(element, { rotateX: y * -12, rotateY: x * 14, scale: 1.025 }, {
      type: 'spring', stiffness: 210, damping: 23,
    });
  }

  function reset() {
    control?.stop();
    control = engine.animate(element, { rotateX: 0, rotateY: 0, scale: 1 }, {
      type: 'spring', stiffness: 205, damping: 18,
    });
  }

  element.addEventListener('pointermove', turn);
  element.addEventListener('pointerleave', reset);
  return () => {
    element.removeEventListener('pointermove', turn);
    element.removeEventListener('pointerleave', reset);
    control?.cancel();
    element.style.removeProperty('transform');
  };
}

function startEffects() {
  const cleanups = [];
  const articleHero = document.querySelector('[data-article-hero]');
  if (articleHero) {
    const entrance = engine.animate(articleHero.children, { y: [28, 0], opacity: [.16, 1] }, {
      duration: .72, delay: engine.stagger(.085), ease: easeOut,
    });
    const cover = engine.animate('.article-cover', { scale: [.89, 1], opacity: [.3, 1] }, { duration: .95, ease: easeOut });
    cleanups.push(() => { entrance.cancel(); cover.cancel(); });
  }

  const seen = new WeakSet();
  const revealAnimations = new Set();
  const unobserve = engine.inView('[data-reveal], .project', element => {
    if (seen.has(element)) return;
    seen.add(element);
    const animation = engine.animate(element, { opacity: [.42, 1], y: [34, 0] }, { duration: .7, ease: easeOut });
    revealAnimations.add(animation);
    animation.then(() => revealAnimations.delete(animation));
  }, { amount: .16 });
  cleanups.push(() => {
    unobserve();
    for (const animation of revealAnimations) animation.cancel();
  });

  const timeline = document.querySelector('[data-timeline]');
  if (timeline) {
    const end = engine.scroll(progress => timeline.style.setProperty('--timeline', progress.toFixed(4)), {
      target: timeline, offset: ['start end', 'end .52'],
    });
    cleanups.push(() => { end(); timeline.style.removeProperty('--timeline'); });
  }

  for (const element of document.querySelectorAll('[data-tilt]')) cleanups.push(setupTilt(element));
  return () => cleanups.forEach(cleanup => cleanup());
}

function syncMotion() {
  motionEnabled = Boolean(engine && !motionPreference.matches && !userPaused);
  document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
  if (motionButton) {
    motionButton.hidden = !engine;
    motionButton.disabled = motionPreference.matches;
    motionButton.setAttribute('aria-pressed', String(motionEnabled));
    motionButton.querySelector('[data-motion-label]').textContent = motionEnabled ? 'Motion on' : 'Motion off';
  }
  stopEffects();
  stopEffects = motionEnabled ? startEffects() : () => {};
  document.dispatchEvent(new Event('portfolio-motion-change'));
}

if (motionButton) {
  motionButton.addEventListener('click', () => {
    userPaused = !userPaused;
    try { sessionStorage.setItem('portfolio-motion', userPaused ? 'off' : 'on'); } catch {}
    syncMotion();
  });
}

const archive = document.querySelector('.filters');
if (archive) setupArchive(archive);

const progress = document.querySelector('.page-progress');
if (engine && progress) engine.scroll(value => {
  progress.style.transform = 'scaleX(' + value.toFixed(4) + ')';
}, { trackContentSize: true });

motionPreference.addEventListener('change', syncMotion);
syncMotion();
