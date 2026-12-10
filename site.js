const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const largeReel = window.matchMedia('(min-width: 880px) and (min-height: 620px)');
const easeOut = [.16, 1, .3, 1];
const motionButton = document.querySelector('[data-motion-toggle]');
const engine = window.Motion;

function reducedByChoice() {
  try { return sessionStorage.getItem('portfolio-motion') === 'off'; }
  catch { return false; }
}

let userPaused = reducedByChoice();
let enableScene;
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

function setupProjectVideo() {
  const video = document.querySelector('[data-preview]');
  if (!video) return () => {};

  const card = video.closest('.project');
  const reel = card.closest('[data-reel]');
  let visible = false;

  function refresh() {
    const active = !reel.classList.contains('reel-active') || card.classList.contains('is-active');
    if (motionEnabled && active && visible && !document.hidden) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.classList.remove('is-playing');
    }
  }

  video.addEventListener('playing', () => video.classList.add('is-playing'));
  video.addEventListener('pause', () => video.classList.remove('is-playing'));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }, { threshold: .18 }).observe(video.parentElement);
  document.addEventListener('visibilitychange', refresh);
  return refresh;
}

const refreshPreview = setupProjectVideo();

function setupReel(reel) {
  const rail = reel.querySelector('.reel-nav');
  const steps = reel.querySelector('.reel-steps');
  const cards = [...reel.querySelectorAll('.project')];
  const anchors = [...rail.querySelectorAll('a')];
  const beats = [...steps.querySelectorAll('[data-reel-step]')];
  const animations = [];
  let current = -1;
  let stopScroll;

  function select(index, transition) {
    if (index === current) return;
    const direction = index < current ? -1 : 1;
    current = index;
    while (animations.length) animations.pop().cancel();
    for (const [cardIndex, card] of cards.entries()) {
      const active = index === cardIndex;
      card.classList.toggle('is-active', active);
      card.inert = !active;
      if (active) anchors[cardIndex].setAttribute('aria-current', 'location');
      else anchors[cardIndex].removeAttribute('aria-current');
    }

    if (transition) {
      const art = cards[index].querySelector('.project-visual');
      const copy = cards[index].querySelector('.project-copy');
      animations.push(
        engine.animate(art, {
          scale: [.92, 1], x: [direction * 52, 0], opacity: [.4, 1],
          clipPath: ['inset(7% 5% 9% 5% round 1.25rem)', 'inset(0% 0% 0% 0% round 1.25rem)'],
        }, { duration: .66, ease: easeOut }),
        engine.animate(copy, { y: [direction * 31, 0], opacity: [.25, 1] }, { duration: .52, ease: easeOut }),
      );
    }
    refreshPreview();
  }

  function topOffset() {
    return document.querySelector('.site-header').offsetHeight + 12;
  }

  function update() {
    const offset = topOffset();
    const index = Math.max(0, beats.findLastIndex(beat => beat.getBoundingClientRect().top <= offset + 2));
    select(index, current !== -1);
  }

  function jump(index, behavior) {
    window.scrollTo({ top: scrollY + beats[index].getBoundingClientRect().top - topOffset(), behavior });
  }

  function syncHash() {
    const index = anchors.findIndex(anchor => anchor.hash === location.hash);
    if (index !== -1) jump(index, 'instant');
  }

  function handleLink(event) {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', event.currentTarget.hash);
    jump(anchors.indexOf(event.currentTarget), 'smooth');
  }

  function disable() {
    if (!stopScroll) return;
    stopScroll();
    stopScroll = undefined;
    while (animations.length) animations.pop().cancel();
    for (const [index, card] of cards.entries()) {
      card.inert = false;
      card.classList.remove('is-active');
      anchors[index].removeAttribute('aria-current');
      anchors[index].removeEventListener('click', handleLink);
    }
    window.removeEventListener('hashchange', syncHash);
    reel.classList.remove('reel-active');
    rail.hidden = true;
    steps.hidden = true;
    current = -1;
    refreshPreview();
  }

  let mobileCleanups = [];

  function clearMobileEffects() {
    mobileCleanups.forEach(cleanup => cleanup());
    mobileCleanups = [];
  }

  function sync() {
    if (!largeReel.matches) {
      disable();
      if (mobileCleanups.length) return;
      mobileCleanups = cards.map(card => {
        const visual = card.querySelector('.project-visual');
        const animation = engine.animate(visual, { y: [26, 0, -17], scale: [.95, 1, .97] }, { ease: 'linear' });
        const stop = engine.scroll(animation, { target: card, offset: ['start end', 'end start'] });
        return () => {
          stop();
          animation.cancel();
          visual.style.removeProperty('transform');
        };
      });
      return;
    }
    clearMobileEffects();
    if (stopScroll) return;
    reel.classList.add('reel-active');
    rail.hidden = false;
    steps.hidden = false;
    anchors.forEach(anchor => anchor.addEventListener('click', handleLink));
    window.addEventListener('hashchange', syncHash);
    syncHash();
    update();
    stopScroll = engine.scroll(update, { target: reel, offset: ['start end', 'end start'] });
  }

  largeReel.addEventListener('change', sync);
  sync();
  return () => {
    largeReel.removeEventListener('change', sync);
    clearMobileEffects();
    disable();
  };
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
  const hero = document.querySelector('.hero');
  const articleHero = document.querySelector('[data-article-hero]');

  if (hero) {
    const headline = engine.animate('[data-headline]', { y: ['110%', '0%'], rotate: [6, 0] }, {
      duration: 1.05, delay: engine.stagger(.11, { startDelay: .08 }), ease: easeOut,
    });
    const entrance = engine.animate('[data-hero-enter]', { y: [24, 0], opacity: [.18, 1] }, {
      duration: .72, delay: engine.stagger(.09, { startDelay: .16 }), ease: easeOut,
    });
    const travel = window.innerWidth <= 730 ? 18 : 72;
    const sceneDrift = engine.animate('.hero-visual', { y: [0, travel], scale: [1, 1.06] });
    const parallax = engine.scroll(sceneDrift, { target: hero, offset: ['start start', 'end start'] });
    cleanups.push(() => {
      headline.cancel();
      entrance.cancel();
      parallax();
      sceneDrift.cancel();
      hero.querySelector('.hero-visual').style.removeProperty('transform');
    });
  }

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
    if (seen.has(element) || element.closest('.reel-active')) return;
    seen.add(element);
    const animation = engine.animate(element, { opacity: [.42, 1], y: [34, 0] }, { duration: .7, ease: easeOut });
    revealAnimations.add(animation);
    animation.then(() => revealAnimations.delete(animation));
  }, { amount: .16 });
  cleanups.push(() => {
    unobserve();
    for (const animation of revealAnimations) animation.cancel();
  });

  const track = document.querySelector('.stack-track');
  if (track) {
    let ticker;
    const observeTrack = engine.inView(track.parentElement, () => {
      ticker = engine.animate(track, { x: ['0%', '-50%'] }, { duration: 23, repeat: Infinity, ease: 'linear' });
      return () => { ticker?.cancel(); };
    });
    cleanups.push(() => { observeTrack(); ticker?.cancel(); });
  }

  const timeline = document.querySelector('[data-timeline]');
  if (timeline) {
    const end = engine.scroll(progress => timeline.style.setProperty('--timeline', progress.toFixed(4)), {
      target: timeline, offset: ['start end', 'end .52'],
    });
    cleanups.push(() => { end(); timeline.style.removeProperty('--timeline'); });
  }

  const reel = document.querySelector('[data-reel]');
  if (reel) cleanups.push(setupReel(reel));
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
  enableScene?.(motionEnabled);
  refreshPreview();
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

const scene = document.querySelector('[data-scene]');
if (engine && scene && 'WebGL2RenderingContext' in window) {
  import('./hero-scene.mjs').then(({ mountHero }) => {
    enableScene = mountHero(scene, engine);
    enableScene(motionEnabled);
  }).catch(() => {});
}

motionPreference.addEventListener('change', syncMotion);
syncMotion();
