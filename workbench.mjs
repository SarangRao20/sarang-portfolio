import { mountLabs } from './labs.mjs';

const bench = document.querySelector('[data-workbench]');
const stage = bench.querySelector('[data-room-visual]');
const intro = bench.querySelector('[data-bench-intro]');
const panel = bench.querySelector('[data-bench-panel]');
const heading = bench.querySelector('[data-preview-title]');
const status = bench.querySelector('[data-preview-status]');
const demo = bench.querySelector('[data-preview-demo]');
const read = bench.querySelector('[data-preview-link]');
const hotspots = [...bench.querySelectorAll('[data-room-project]')];

const projects = {
  elysia: { title: 'Elysia-AI', page: 'work/elysia.html' },
  nbfc: { title: 'FinServe NBFC', page: 'work/nbfc.html' },
  battery: { title: 'Battery Charge Limiter', page: 'work/battery.html' },
  first: { title: 'First Principles', page: 'work/first-principles.html' },
};

let room;
let trigger;
let request;
let active = '';
let activeDetail;
const fragments = new Map();
const motionOn = () => document.documentElement.dataset.motion === 'on';

async function getDemo(id, signal) {
  if (!fragments.has(id)) {
    const response = await fetch(projects[id].page, { signal });
    if (!response.ok) throw new Error('Case study unavailable');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const section = page.querySelector('#walkthrough');
    if (!section) throw new Error('Walkthrough unavailable');
    section.removeAttribute('id');
    fragments.set(id, section);
  }
  return fragments.get(id).cloneNode(true);
}

function show(id, link) {
  const project = projects[id];
  if (!project) return;
  request?.abort();
  request = new AbortController();
  const { signal } = request;
  trigger = link;
  active = id;
  activeDetail = undefined;
  bench.dataset.activeProject = id;
  for (const hotspot of hotspots) {
    if (hotspot.dataset.roomProject === id) hotspot.setAttribute('aria-current', 'true');
    else hotspot.removeAttribute('aria-current');
  }
  heading.textContent = project.title;
  read.href = project.page;
  demo.replaceChildren();
  status.textContent = 'Loading project preview';
  intro.hidden = true;
  panel.hidden = false;
  heading.focus({ preventScroll: true });
  if (window.matchMedia('(max-width: 740px)').matches) panel.scrollIntoView({ block: 'nearest', behavior: motionOn() ? 'smooth' : 'instant' });
  room?.choose(id);
  if (motionOn()) window.Motion?.animate(panel, { opacity: [.55, 1], y: [15, 0] }, { duration: .44, ease: [.22, 1, .36, 1] });
  getDemo(id, signal).then(section => {
    if (signal.aborted) return;
    demo.append(section);
    mountLabs(demo);
    status.textContent = 'Project preview ready';
  }).catch(() => {
    if (signal.aborted) return;
    const message = document.createElement('p');
    message.textContent = 'Open the full case study to view this walkthrough.';
    demo.append(message);
    status.textContent = 'Project preview unavailable';
  });
}

function close() {
  if (!active) return;
  request?.abort();
  active = '';
  delete bench.dataset.activeProject;
  panel.hidden = true;
  intro.hidden = false;
  demo.replaceChildren();
  for (const hotspot of hotspots) hotspot.removeAttribute('aria-current');
  room?.choose('');
  trigger?.focus();
}

for (const link of bench.querySelectorAll('[data-room-launch]')) {
  link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(link.dataset.roomLaunch, link);
  });
}
bench.querySelector('[data-room-close]').addEventListener('click', close);
bench.addEventListener('keydown', event => {
  if (event.key === 'Escape' && active) close();
});
demo.addEventListener('labchange', event => {
  activeDetail = event.detail;
  room?.update(active, activeDetail);
});

document.addEventListener('portfolio-motion-change', () => room?.setMotion(motionOn()));

function startRoom() {
  if (!window.Motion || !('WebGL2RenderingContext' in window)) return;
  import('./room-scene.mjs').then(async ({ mountRoom }) => {
    room = await mountRoom(stage, hotspots, window.Motion);
    room.setMotion(motionOn());
    if (active) {
      room.choose(active);
      if (activeDetail) room.update(active, activeDetail);
    }
  }).catch(error => {
    console.warn('Workbench scene unavailable', error);
    stage.dataset.roomStatus = 'unavailable';
  });
}

if ('requestIdleCallback' in window) requestIdleCallback(startRoom, { timeout: 900 });
else setTimeout(startRoom, 0);
