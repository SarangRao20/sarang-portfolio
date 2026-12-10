import {
  ACESFilmicToneMapping, Matrix4, PCFShadowMap, PerspectiveCamera, Raycaster, ShaderMaterial, SRGBColorSpace,
  TextureLoader, Vector2, Vector3, WebGLRenderer,
} from './assets/vendor/three-room.mjs';
import { buildRoom } from './room-model.mjs';

const overview = { eye: [3.48, 3.38, 7.45], target: [.04, 1.85, -.4] };
const focusFrames = {
  elysia: { fov: 22, reach: .84 },
  nbfc: { fov: 22, reach: .79 },
  battery: { fov: 23, reach: .75 },
  first: { fov: 21, reach: .78 },
};

async function projectRoomPlate(scene, url) {
  const texture = await new TextureLoader().loadAsync(url);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;

  const plateCamera = new PerspectiveCamera(39, texture.image.width / texture.image.height, .075, 32);
  plateCamera.position.set(...overview.eye);
  plateCamera.lookAt(...overview.target);
  plateCamera.updateMatrixWorld();
  const projection = new Matrix4().multiplyMatrices(plateCamera.projectionMatrix, plateCamera.matrixWorldInverse);
  // Every static surface samples the same camera plate in world space.
  // The live screens keep their own textures while the visitor moves closer.
  const projected = new ShaderMaterial({
    uniforms: { plate: { value: texture }, reference: { value: projection } },
    vertexShader: `
      uniform mat4 reference;
      varying vec4 platePoint;
      void main() {
        platePoint = reference * modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D plate;
      varying vec4 platePoint;
      void main() {
        vec2 uv = platePoint.xy / platePoint.w * 0.5 + 0.5;
        gl_FragColor = texture2D(plate, clamp(uv, 0.001, 0.999));
        #include <colorspace_fragment>
      }
    `,
  });
  scene.traverse(object => {
    if (object.isMesh && !object.material.userData.liveScreen) object.material = projected;
  });
}

export async function mountRoom(stage, hotspots, motion) {
  const slot = stage.querySelector('.room-canvas');
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.20;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  slot.append(renderer.domElement);

  const camera = new PerspectiveCamera(39, 1, .075, 32);
  const target = new Vector3();
  const projected = new Vector3();
  const room = buildRoom();
  const poster = stage.querySelector('.room-poster');
  try {
    await projectRoomPlate(room.scene, poster.currentSrc || poster.src);
    renderer.shadowMap.enabled = false;
  } catch {
    // Preserve the lit geometry and live screens if the room plate is unavailable.
  }
  let selected = '';
  let transition;
  let visible = false;
  let running = false;
  let lost = false;
  let hasMotion = false;
  let lastFrame = 0;
  let elapsed = 0;

  function render(updateHotspots = false) {
    if (lost) return;
    camera.lookAt(target);
    renderer.render(room.scene, camera);
    if (selected || !updateHotspots) return;
    for (const hotspot of hotspots) {
      const point = room.entryPoints[hotspot.dataset.roomProject];
      projected.copy(point).project(camera);
      hotspot.style.setProperty('--spot-x', ((projected.x + 1) * 50).toFixed(2) + '%');
      hotspot.style.setProperty('--spot-y', ((1 - projected.y) * 50).toFixed(2) + '%');
    }
  }

  function destination() {
    const frame = focusFrames[selected];
    const center = new Vector3(...overview.target);
    const look = frame ? center.lerp(room.entryPoints[selected], frame.reach) : center;
    return { look, fov: frame?.fov ?? 39 };
  }

  function position() {
    const { look, fov } = destination();
    camera.position.set(...overview.eye);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    target.copy(look);
    render(true);
  }

  function draw({ timestamp }) {
    if (lastFrame && timestamp - lastFrame < 47) return;
    elapsed += lastFrame ? Math.min(timestamp - lastFrame, 105) * .001 : 0;
    lastFrame = timestamp;
    room.animateScreen(elapsed, selected === 'elysia');
    render();
  }

  function synchronize() {
    const animate = visible && hasMotion && !document.hidden && !lost;
    if (running === animate) return;
    running = animate;
    lastFrame = 0;
    if (running) motion.frame.render(draw, true);
    else motion.cancelFrame(draw);
  }

  function resize() {
    const width = Math.max(slot.clientWidth, 1);
    const height = Math.max(slot.clientHeight, 1);
    transition?.stop();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    position();
  }

  function choose(id) {
    selected = id;
    room.animateScreen(elapsed, selected === 'elysia');
    transition?.stop();
    if (!hasMotion || !visible) {
      position();
      return;
    }
    // Keep the optical center of the room plate. Panning the camera and
    // changing its lens brings each prop forward without revealing baked silhouettes.
    const fromFov = camera.fov;
    const fromTarget = target.clone();
    const { fov, look } = destination();
    transition = motion.animate(0, 1, {
      duration: id ? .94 : .72,
      ease: [.23, 1, .32, 1],
      onUpdate(progress) {
        camera.fov = fromFov + (fov - fromFov) * progress;
        camera.updateProjectionMatrix();
        target.lerpVectors(fromTarget, look, progress);
        render(true);
      },
    });
  }

  const pointer = new Vector2();
  const ray = new Raycaster();
  const clickable = Object.values(room.targets);

  function findProject(event) {
    if (selected || lost) return;
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      (event.clientX - bounds.left) / bounds.width * 2 - 1,
      1 - (event.clientY - bounds.top) / bounds.height * 2,
    );
    ray.setFromCamera(pointer, camera);
    let target = ray.intersectObjects(clickable, true)[0]?.object;
    while (target && !target.userData.project) target = target.parent;
    return target?.userData.project;
  }

  renderer.domElement.addEventListener('pointermove', event => {
    renderer.domElement.style.cursor = findProject(event) ? 'pointer' : '';
  });
  renderer.domElement.addEventListener('click', event => {
    const project = findProject(event);
    hotspots.find(hotspot => hotspot.dataset.roomProject === project)?.click();
  });

  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    transition?.stop();
    stage.classList.remove('is-live');
    synchronize();
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    lost = false;
    renderer.shadowMap.needsUpdate = true;
    resize();
    stage.classList.add('is-live');
    synchronize();
  });
  new ResizeObserver(resize).observe(slot);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      transition?.stop();
      position();
    }
    synchronize();
  }).observe(stage);
  document.addEventListener('visibilitychange', synchronize);

  resize();
  stage.classList.add('is-live');
  return {
    choose,
    update(id, detail) {
      room.updateDemo(id, detail);
      if (id === 'elysia') room.animateScreen(elapsed, selected === 'elysia');
      if (visible) render();
    },
    setMotion(enabled) {
      hasMotion = enabled;
      if (!enabled) {
        transition?.stop();
        position();
      }
      synchronize();
    },
  };
}
