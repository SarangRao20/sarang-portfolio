const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function observeReveals() {
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.14 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add('will-reveal');
    observer.observe(element);
  }
}

function setupArchive(filters) {
  const items = [...document.querySelectorAll('.archive-list [data-group]')];
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const status = filters.querySelector('[data-filter-status]');
  filters.hidden = false;

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const group = button.dataset.filter;
      for (const entry of buttons) entry.setAttribute('aria-pressed', String(entry === button));
      let count = 0;
      for (const item of items) {
        item.hidden = group !== 'all' && !item.dataset.group.split(' ').includes(group);
        if (!item.hidden) count += 1;
      }
      status.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
    });
  }
}

function setupSignal(visual) {
  const canvas = visual.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const turn = Math.PI * 2;
  const arcs = [
    { radius: 0.43, start: 0.12, length: 0.66, offset: 0.4 },
    { radius: 0.58, start: 0.58, length: 0.76, offset: 1.4 },
    { radius: 0.73, start: 0.2, length: 0.88, offset: 2.4 },
    { radius: 0.88, start: 0.08, length: 0.91, offset: 3.4 },
    { radius: 1.02, start: 0.72, length: 0.71, offset: 4.4 },
  ];
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let width = 1;
  let height = 1;
  let visible = false;
  let frame = 0;
  let previousTime = 0;
  let elapsed = 0;

  function draw(time) {
    context.clearRect(0, 0, width, height);
    const centerX = width * 0.5 + pointer.x * 21;
    const centerY = height * 0.47 + pointer.y * 14;
    const radiusX = Math.min(width * 0.48, height * 0.82);
    const radiusY = Math.min(height * 0.43, width * 0.54);

    context.fillStyle = 'rgba(176, 201, 132, .22)';
    for (let y = 12; y < height - 10; y += 18) {
      for (let x = 12; x < width - 9; x += 18) context.fillRect(x, y, 1, 1);
    }

    context.strokeStyle = 'rgba(174, 208, 124, .20)';
    context.beginPath();
    context.moveTo(0, centerY);
    context.lineTo(width, centerY);
    context.moveTo(centerX, 0);
    context.lineTo(centerX, height * 0.92);
    context.stroke();

    for (const orbit of arcs) {
      const start = (orbit.start + time * 0.000012) * turn;
      const end = start + orbit.length * turn;
      context.strokeStyle = 'rgba(174, 208, 124, .31)';
      context.beginPath();
      context.ellipse(centerX, centerY, radiusX * orbit.radius, radiusY * orbit.radius, 0, start, end);
      context.stroke();

      const point = start + (0.5 + Math.sin(time * 0.00045 + orbit.offset) * 0.33) * (end - start);
      const x = centerX + Math.cos(point) * radiusX * orbit.radius;
      const y = centerY + Math.sin(point) * radiusY * orbit.radius;
      context.fillStyle = '#cbe882';
      context.beginPath();
      context.arc(x, y, 2.4, 0, turn);
      context.fill();
    }
  }

  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || motion.matches) return;
    if (!previousTime) previousTime = time;
    if (time - previousTime >= 30) {
      elapsed += Math.min(time - previousTime, 65);
      previousTime = time;
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      draw(elapsed);
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
    else if (motion.matches) {
      pointer.x = 0;
      pointer.y = 0;
      draw(0);
    }
  }

  function resize() {
    width = Math.max(visual.clientWidth, 1);
    height = Math.max(visual.clientHeight, 1);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(motion.matches ? 0 : elapsed);
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(visual);
  else window.addEventListener('resize', resize, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(visual);
  }

  visual.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    const box = visual.getBoundingClientRect();
    pointer.targetX = ((event.clientX - box.left) / box.width - 0.5) * 2;
    pointer.targetY = ((event.clientY - box.top) / box.height - 0.5) * 2;
  }, { passive: true });
  visual.addEventListener('pointerleave', () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  resize();
}

observeReveals();
const archive = document.querySelector('.filters');
if (archive) setupArchive(archive);
const signal = document.querySelector('[data-signal]');
if (signal) setupSignal(signal);
