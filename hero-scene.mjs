import {
  ACESFilmicToneMapping, AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute,
  Group, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Points, PointsMaterial, Scene,
  SphereGeometry, TorusKnotGeometry, WebGLRenderer,
} from './assets/vendor/three-hero.mjs';

const turn = Math.PI * 2;

function reflectionStudio(renderer) {
  const studio = new Scene();
  studio.background = new Color(0x100c26);
  const panels = [
    { position: [-4, 3, 2], size: [5, 1.5], color: 0xeee9ff, power: 3.8 },
    { position: [2, 2, 4], size: [1.3, 4.2], color: 0xb7abff, power: 2.6 },
    { position: [-1, -3, 3], size: [5, 1.2], color: 0x6e59ff, power: 1.8 },
    { position: [4, .6, -2], size: [2.2, 4.9], color: 0x8a72ff, power: 3.0 },
    { position: [0, 4, -2], size: [5, 1.4], color: 0xc4b5ff, power: 3.1 },
    { position: [1, -3.8, -3], size: [3, 2.4], color: 0xecff81, power: 1.45 },
  ];

  for (const panel of panels) {
    const surface = new Mesh(
      new PlaneGeometry(...panel.size),
      new MeshBasicMaterial({ color: new Color(panel.color).multiplyScalar(panel.power) }),
    );
    surface.position.set(...panel.position);
    surface.lookAt(0, 0, 0);
    studio.add(surface);
  }

  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, 0.065);
  for (const surface of studio.children) {
    surface.geometry.dispose();
    surface.material.dispose();
  }
  generator.dispose();
  return environment;
}

function orbit(radiusX, radiusY, depth, opacity) {
  const points = [];
  for (let index = 0; index < 144; index += 1) {
    const angle = index / 144 * turn;
    points.push(Math.cos(angle) * radiusX, Math.sin(angle) * radiusY, Math.sin(angle) * depth);
  }
  const path = new BufferGeometry();
  path.setAttribute('position', new Float32BufferAttribute(points, 3));
  return new LineLoop(path, new LineBasicMaterial({ color: 0xb8aaff, transparent: true, opacity }));
}

function makeDust() {
  const positions = [];
  const distribution = seed => ((Math.sin(seed * 127.1 + 311.7) * 43758.5453123) % 1 + 1) % 1;
  for (let index = 0; index < 175; index += 1) {
    const angle = distribution(index + 3) * turn;
    const radius = 1.38 + distribution(index + 180) * 1.02;
    positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, (distribution(index + 350) - .5) * 2.2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  return new Points(geometry, new PointsMaterial({
    color: 0xd8cdff, size: 0.014, transparent: true, opacity: .62, blending: AdditiveBlending, depthWrite: false,
  }));
}

export function mountHero(host, { frame, cancelFrame }) {
  const slot = host.querySelector('.scene-canvas');
  const hint = host.querySelector('[data-scene-hint]');
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  renderer.setClearColor(0x000000, 0);
  slot.append(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(39, 1, .1, 30);
  const environment = reflectionStudio(renderer);
  scene.environment = environment.texture;

  const object = new Group();
  scene.add(object);

  const knot = new Mesh(
    new TorusKnotGeometry(.94, .235, 224, 36, 2, 3),
    new MeshPhysicalMaterial({
      color: 0xc5b6ff, roughness: .21, metalness: .94, clearcoat: .9, clearcoatRoughness: .23,
      envMapIntensity: 1.25,
    }),
  );
  object.add(knot);

  const innerPath = orbit(1.91, 1.79, .58, .38);
  const outerPath = orbit(2.15, 1.96, -.55, .24);
  innerPath.rotation.z = -.43;
  outerPath.rotation.z = .38;
  const dust = makeDust();
  scene.add(innerPath, outerPath, dust);

  const satelliteMaterial = new MeshBasicMaterial({ color: 0xe6fc72 });
  const satelliteGeometry = new SphereGeometry(.021, 9, 7);
  const satellites = Array.from({ length: 4 }, () => new Mesh(satelliteGeometry, satelliteMaterial));
  scene.add(...satellites);

  let pointerX = 0;
  let pointerY = 0;
  let dragX = 0;
  let dragY = 0;
  let previousPointer;
  let nextDragX = 0;
  let nextDragY = 0;
  let active = false;
  let visible = false;
  let running = false;
  let lastFrame = 0;
  let clock = 0;

  function render(time) {
    knot.rotation.set(-.41 + pointerY * .35 + dragY + time * .17, -.48 + pointerX * .52 + dragX + time * .34, -.38 + time * .17);
    object.position.y = Math.sin(time * 1.2) * .09;
    innerPath.rotation.y = time * .125;
    outerPath.rotation.x = -.22 + time * -.14;
    dust.rotation.z = time * .05;
    satellites.forEach((satellite, index) => {
      const angle = time * (index % 2 === 0 ? .42 : -.35) + index * turn / satellites.length;
      satellite.position.set(Math.cos(angle) * 1.99, Math.sin(angle) * 1.84, Math.sin(angle + index) * .52);
    });
    renderer.render(scene, camera);
  }

  function draw({ timestamp }) {
    if (lastFrame && timestamp - lastFrame < 24) return;
    clock += lastFrame ? Math.min(timestamp - lastFrame, 65) * .001 : 0;
    lastFrame = timestamp;
    dragX += (nextDragX - dragX) * .15;
    dragY += (nextDragY - dragY) * .15;
    render(clock);
  }

  function sync() {
    const shouldRun = active && visible && !document.hidden;
    if (running === shouldRun) return;
    running = shouldRun;
    lastFrame = 0;
    if (running) frame.render(draw, true);
    else cancelFrame(draw);
  }

  function resize() {
    const width = Math.max(slot.clientWidth, 1);
    const height = Math.max(slot.clientHeight, 1);
    camera.aspect = width / height;
    camera.position.z = camera.aspect < 1.18 ? 6.05 / camera.aspect : 6.05;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render(clock);
  }

  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', event => {
    if (!active || !event.isPrimary) return;
    previousPointer = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!active || !event.isPrimary) return;
    if (previousPointer) {
      nextDragX += (event.clientX - previousPointer.x) * .009;
      nextDragY += (event.clientY - previousPointer.y) * .009;
      previousPointer = { x: event.clientX, y: event.clientY };
    } else if (event.pointerType === 'mouse') {
      const bounds = canvas.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - .5;
      pointerY = (event.clientY - bounds.top) / bounds.height - .5;
    }
  });
  canvas.addEventListener('lostpointercapture', () => { previousPointer = undefined; });
  canvas.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    visible = false;
    sync();
    host.classList.remove('scene-ready');
    hint.hidden = true;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    host.classList.add('scene-ready');
    hint.hidden = !active;
    resize();
    visible = true;
    sync();
  });

  new ResizeObserver(resize).observe(slot);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(host);
  document.addEventListener('visibilitychange', sync);

  resize();
  host.classList.add('scene-ready');

  return enabled => {
    active = enabled;
    hint.hidden = !enabled;
    sync();
  };
}
