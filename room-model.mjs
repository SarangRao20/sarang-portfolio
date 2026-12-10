import {
  AmbientLight, BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry,
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Scene, Shape,
  SphereGeometry, SpotLight, SRGBColorSpace, TorusGeometry, Vector3,
} from './assets/vendor/three-room.mjs';

const halfPi = Math.PI / 2;

function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function texture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  paint(context, width, height);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return { map, context };
}

function timber() {
  return texture(768, 384, (ctx, width, height) => {
    const rand = randomSource(191);
    ctx.fillStyle = '#674932';
    ctx.fillRect(0, 0, width, height);
    for (let line = 0; line < 960; line += 1) {
      const y = rand() * height;
      const tone = rand() < .52 ? '31,18,12' : '205,158,110';
      ctx.strokeStyle = 'rgba(' + tone + ',' + (rand() * .23 + .025) + ')';
      ctx.lineWidth = .25 + rand() * 2.7;
      ctx.beginPath();
      ctx.moveTo(-15, y);
      ctx.bezierCurveTo(width * .28, y + Math.sin(y * .016) * 8, width * .61, y - Math.cos(y * .009) * 10, width + 15, y - 3);
      ctx.stroke();
    }
    for (const y of [height * .34, height * .72]) {
      ctx.fillStyle = '#35231933';
      ctx.fillRect(0, y, width, 1);
    }
  }).map;
}

function skyline() {
  return texture(768, 512, (ctx, width, height) => {
    const rand = randomSource(512);
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#101d38');
    sky.addColorStop(.72, '#344864');
    sky.addColorStop(1, '#1d263a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#b8cafa4a';
    for (let point = 0; point < 75; point += 1) ctx.fillRect(rand() * width, rand() * height * .6, 1, 1);
    for (let layer = 0; layer < 3; layer += 1) {
      let x = -8;
      while (x < width) {
        const size = 14 + rand() * (38 + layer * 13);
        const roof = height * (.63 + layer * .08) - rand() * (72 - layer * 8);
        ctx.fillStyle = ['#273449', '#1d293d', '#151e2e'][layer];
        ctx.fillRect(x, roof, size, height - roof);
        for (let y = roof + 9; y < height; y += 13) {
          for (let column = x + 5; column < x + size - 3; column += 8) {
            if (rand() > .24) continue;
            ctx.fillStyle = rand() > .55 ? '#b2b7a16b' : '#e4af6784';
            ctx.fillRect(column, y, 2 + layer, 4);
          }
        }
        x += size + 3 + rand() * 7;
      }
    }
  }).map;
}

function paperTexture(title, subtitle, ruled = true) {
  return texture(384, 512, (ctx, width, height) => {
    ctx.fillStyle = '#d9c9aa';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#53463a';
    ctx.font = '700 29px monospace';
    ctx.fillText(title, 31, 70);
    ctx.font = '15px monospace';
    ctx.fillText(subtitle, 32, 105);
    for (let row = 145; row < height - 35; row += 25) {
      ctx.fillStyle = ruled ? '#655b4833' : '#5743294f';
      ctx.fillRect(32, row, ruled ? width - 63 : (width - 76) * (.5 + Math.sin(row) * .39), 1.5);
    }
    if (ruled) {
      ctx.strokeStyle = '#31537a';
      ctx.lineWidth = 3;
      ctx.strokeRect(61, 193, 90, 58);
      ctx.strokeRect(205, 193, 96, 58);
      ctx.beginPath();
      ctx.moveTo(151, 222);
      ctx.lineTo(205, 222);
      ctx.lineTo(195, 215);
      ctx.moveTo(205, 222);
      ctx.lineTo(195, 228);
      ctx.stroke();
    }
  }).map;
}

const standard = (color, options = {}) => new MeshStandardMaterial({ color, roughness: .69, ...options });
const basic = (color, options = {}) => new MeshBasicMaterial({ color, ...options });

function add(parent, geometry, material, x, y, z, shadow = true) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function box(parent, material, w, h, d, x, y, z, shadow) {
  return add(parent, new BoxGeometry(w, h, d), material, x, y, z, shadow);
}

function plane(parent, material, w, h, x, y, z) {
  return add(parent, new PlaneGeometry(w, h), material, x, y, z, false);
}

function cylinder(parent, material, radius, depth, x, y, z, radiusBottom = radius) {
  return add(parent, new CylinderGeometry(radius, radiusBottom, depth, 24), material, x, y, z);
}

function softBox(parent, material, w, h, d, r, x, y, z) {
  const shape = new Shape();
  const a = -w / 2;
  const b = -h / 2;
  shape.moveTo(a + r, b);
  shape.lineTo(a + w - r, b);
  shape.quadraticCurveTo(a + w, b, a + w, b + r);
  shape.lineTo(a + w, b + h - r);
  shape.quadraticCurveTo(a + w, b + h, a + w - r, b + h);
  shape.lineTo(a + r, b + h);
  shape.quadraticCurveTo(a, b + h, a, b + h - r);
  shape.lineTo(a, b + r);
  shape.quadraticCurveTo(a, b, a + r, b);
  const geometry = new ExtrudeGeometry(shape, { depth: d - r * .48, bevelEnabled: true, bevelThickness: r * .24, bevelSize: r * .24, bevelSegments: 2, curveSegments: 6 });
  geometry.translate(0, 0, -(d - r * .48) / 2);
  return add(parent, geometry, material, x, y, z);
}

function rod(parent, material, radius, start, end) {
  const direction = end.clone().sub(start);
  const mesh = cylinder(parent, material, radius, direction.length(), 0, 0, 0);
  mesh.position.copy(start).lerp(end, .5);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

function place(parent, x, y, z, angle = 0) {
  const group = new Group();
  group.position.set(x, y, z);
  group.rotation.y = angle;
  parent.add(group);
  return group;
}

function drawDisplay(ctx, width, height, label, detail, time, trace) {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0c182a');
  bg.addColorStop(1, '#151d31');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#20334b';
  ctx.fillRect(0, 0, width, 36);
  ctx.fillStyle = '#a9cce6';
  ctx.font = '600 15px monospace';
  ctx.fillText(label, 16, 23);
  ctx.font = '13px monospace';
  ctx.fillStyle = '#bbd6e7';
  ctx.fillText(detail, 17, height - 20);

  if (trace) {
    const labels = ['Browser', 'Node', 'Python'];
    const currentIndex = trace.scenario === 'Desktop action' ? [0, 1, 2, 1][trace.step] :
      trace.scenario === 'Voice turn' ? [0, 0, 1, 0, 1][trace.step] : [0, 1, 0][trace.step];
    const lineY = height * .46;
    const x = [width * .20, width * .5, width * .80];
    ctx.strokeStyle = '#456784';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x[0], lineY);
    ctx.lineTo(x[2], lineY);
    ctx.stroke();
    const distance = (time * .75) % 1;
    const packet = currentIndex === 0 ? x[0] : x[currentIndex - 1] + (x[currentIndex] - x[currentIndex - 1]) * distance;
    ctx.fillStyle = '#b5ecff';
    ctx.fillRect(packet - 4, lineY - 4, 8, 8);
    labels.forEach((name, index) => {
      ctx.font = '600 18px monospace';
      ctx.fillStyle = index === currentIndex ? '#356a89' : '#243a51';
      ctx.fillRect(x[index] - 51, lineY - 18, 102, 36);
      ctx.fillStyle = '#dcf5ff';
      ctx.fillText(name, x[index] - ctx.measureText(name).width / 2, lineY + 6);
    });
    ctx.fillStyle = '#9bc6e0';
    ctx.font = '14px monospace';
    ctx.fillText(trace.scenario, 17, height - 54);
    return;
  }

  const center = height * .53;
  ctx.strokeStyle = '#648fba55';
  ctx.lineWidth = 1;
  for (let x = 24; x < width - 10; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 47);
    ctx.lineTo(x, height - 45);
    ctx.stroke();
  }
  for (let y = 49; y < height - 45; y += 24) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
  }
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#8cdcf8';
  ctx.shadowColor = '#56a8ff';
  ctx.shadowBlur = 11;
  ctx.beginPath();
  for (let x = 14; x < width - 13; x += 2) {
    const envelope = Math.sin((x - 14) / (width - 27) * Math.PI) ** 1.3;
    const y = center + (Math.sin(x * .055 + time * 2.5) * 28 + Math.sin(x * .12 - time * 3.2) * 15) * envelope;
    if (x === 14) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function drawCharge(ctx, width, height, detail = { percentage: 74, mode: 'charging', title: 'Charging allowed' }) {
  ctx.fillStyle = '#0d1724';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#264158';
  ctx.fillRect(0, 0, width, 36);
  ctx.fillStyle = '#bfdfeb';
  ctx.font = '600 15px monospace';
  ctx.fillText('BATTERY CHARGE LIMITER', 15, 23);
  const color = detail.mode === 'hold' ? '#ebbd86' : '#a9d7b5';
  ctx.fillStyle = '#274055';
  ctx.fillRect(29, 125, width - 58, 14);
  ctx.fillStyle = color;
  ctx.fillRect(29, 125, (width - 58) * detail.percentage / 100, 14);
  ctx.font = '700 43px monospace';
  ctx.fillText(detail.percentage + '%', 27, 108);
  ctx.font = '15px monospace';
  ctx.fillText(detail.title, 29, 179);
  ctx.fillStyle = '#9db9cc';
  ctx.fillText('RESUME 75%   ·   HOLD 80%', 29, 217);
}

export function buildRoom() {
  const scene = new Scene();
  scene.background = new Color('#12141e');
  const materials = {
    wall: standard('#545464'),
    ceiling: standard('#5e5860'),
    trim: standard('#2c2831'),
    metal: standard('#242a34', { roughness: .36, metalness: .45 }),
    dark: standard('#141822', { roughness: .55 }),
    wood: standard('#d1a986', { map: timber(), roughness: .48 }),
    cream: standard('#d8c3a4'),
    silver: standard('#969da8', { metalness: .43, roughness: .4 }),
    key: standard('#3a4355'),
    paleKey: standard('#788190'),
    accentKey: standard('#c29067'),
  };
  const m = materials;

  box(scene, m.wall, 13, 6.5, .18, .5, 3, -2.05, false);
  box(scene, standard('#423d45'), .16, 6.5, 8.7, -5.45, 3, 2.1, false);
  box(scene, m.ceiling, 12, .16, 9, .2, 6.12, 2.0, false);
  box(scene, standard('#403632', { map: timber() }), 15, .12, 12, .5, -.08, 3.0, false);
  box(scene, m.trim, 13, .19, .08, .5, .1, -1.92, false);

  const windowFrame = place(scene, 2.3, 3.25, -1.91);
  const glass = plane(windowFrame, basic('#ffffff', { map: skyline() }), 3.1, 2.47, 0, 0, -.012);
  glass.material.toneMapped = false;
  for (const x of [-1.57, 0, 1.57]) box(windowFrame, m.trim, .095, 2.59, .085, x, 0, .035);
  for (const y of [-1.25, -.03, 1.25]) box(windowFrame, m.trim, 3.23, .082, .09, 0, y, .035);
  box(windowFrame, m.wood, 3.45, .092, .27, 0, -1.30, .075);

  const shelf = place(scene, -2.28, 3.54, -1.81);
  box(shelf, m.wood, 3.35, .115, .46, 0, -.011, .09);
  const bookColors = ['#3b4b5b', '#775248', '#908167', '#3e5150', '#835b46', '#5f6176', '#ac8969'];
  bookColors.forEach((color, index) => {
    const height = .39 + Math.sin(index * 1.8) * .07;
    const x = -1.39 + index * .17;
    box(shelf, standard(color), .14, height, .24, x, height / 2 + .05, .09);
    box(shelf, m.cream, .088, .012, .002, x, height * .71, .213, false);
  });
  box(shelf, m.dark, .58, .18, .22, .95, .14, .09);
  box(shelf, m.silver, .44, .023, .18, .95, .245, .09);

  const desk = place(scene, 0, 0, -.28);
  box(desk, m.wood, 5.52, .155, 2.35, 0, 1.23, .10);
  box(desk, m.metal, 5.27, .12, .075, 0, 1.08, 1.17);
  for (const x of [-2.47, 2.47]) {
    for (const z of [-.87, 1.06]) box(desk, m.metal, .14, 1.18, .14, x, .57, z);
    box(desk, m.metal, .12, .11, 1.98, x, .25, .09);
  }
  box(desk, standard('#394154'), 2.23, .016, .78, -.4, 1.319, .48, false);
  const entryPoints = {};
  const targets = {};

  const monitor = place(desk, -.68, 1.31, -.64, .035);
  softBox(monitor, m.dark, .86, .055, .38, .024, 0, .042, .05);
  box(monitor, m.metal, .16, .46, .12, 0, .28, -.038);
  softBox(monitor, m.dark, 2.08, 1.24, .153, .043, 0, 1.02, 0);
  const monitorTexture = texture(576, 320, draw => drawDisplay(draw, 576, 320, 'ELYSIA / LIVE AUDIO', 'Sample request • desktop tools', 0));
  const monitorMaterial = basic('#ffffff', { map: monitorTexture.map, toneMapped: false });
  monitorMaterial.userData.liveScreen = true;
  plane(monitor, monitorMaterial, 1.83, 1.015, 0, 1.038, .104);
  box(monitor, basic('#98eaf8'), .033, .009, .006, .88, .456, .093, false);
  monitor.userData.project = 'elysia';
  targets.elysia = monitor;
  entryPoints.elysia = monitor.localToWorld(new Vector3(0, 1.05, .1));

  const lamp = place(desk, -2.20, 1.31, -.44, .03);
  const bronze = standard('#92806f', { metalness: .54, roughness: .33 });
  cylinder(lamp, m.dark, .27, .062, 0, .03, 0);
  const joint = new Vector3(-.19, 1.11, -.17);
  const head = new Vector3(.32, 1.54, -.06);
  rod(lamp, bronze, .027, new Vector3(0, .06, 0), joint);
  rod(lamp, bronze, .027, joint, head);
  add(lamp, new SphereGeometry(.062, 16, 10), bronze, joint.x, joint.y, joint.z);
  const shade = place(lamp, head.x, head.y, head.z);
  shade.rotation.set(-.17, 0, .31);
  cylinder(shade, m.metal, .073, .235, 0, 0, 0, .244);
  cylinder(shade, basic('#f8da9b', { toneMapped: false }), .226, .008, 0, -.121, 0);
  const task = new SpotLight('#ffd3a2', 31, 6.3, .75, .69, 1.8);
  task.position.set(-1.87, 2.72, -.76);
  task.target.position.set(-.53, 1.25, .32);
  task.castShadow = true;
  task.shadow.mapSize.set(1024, 1024);
  task.shadow.bias = -.0004;
  task.shadow.normalBias = .022;
  scene.add(task, task.target);

  const mic = place(desk, .65, 1.31, -.45, -.15);
  cylinder(mic, m.dark, .146, .048, 0, .023, 0);
  cylinder(mic, m.metal, .032, .31, 0, .17, 0);
  cylinder(mic, m.dark, .086, .246, 0, .425, 0);
  add(mic, new SphereGeometry(.086, 20, 10), m.dark, 0, .548, 0);
  for (let ring = 0; ring < 10; ring += 1) {
    const groove = add(mic, new TorusGeometry(.086, .0028, 6, 24), m.silver, 0, .354 + ring * .018, 0, false);
    groove.rotation.x = halfPi;
  }

  const keyboard = place(desk, -.43, 1.36, .46, .038);
  softBox(keyboard, m.dark, 1.45, .49, .048, .026, 0, 0, 0).rotation.x = -halfPi;
  const cap = new BoxGeometry(.084, .023, .066);
  for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 14; column += 1) {
      if (row === 4 && column > 3 && column < 10) continue;
      add(keyboard, cap, column === 0 ? m.accentKey : row === 0 ? m.paleKey : m.key, -.632 + column * .096, .034, -.166 + row * .082, false);
    }
  }
  box(keyboard, m.paleKey, .551, .025, .065, -.007, .034, .163, false);
  const mouse = add(desk, new SphereGeometry(.14, 18, 11), m.dark, .52, 1.35, .52);
  mouse.scale.set(.67, .4, 1.08);

  const laptop = place(desk, 1.68, 1.328, -.05, -.31);
  softBox(laptop, m.silver, 1.62, 1.04, .043, .045, 0, .021, .212).rotation.x = -halfPi;
  box(laptop, m.dark, 1.32, .014, .39, 0, .048, .049, false);
  for (let i = 0; i < 5; i += 1) box(laptop, m.key, 1.25, .003, .014, 0, .057, -.105 + .075 * i, false);
  box(laptop, m.key, .43, .007, .27, 0, .046, .534, false);
  const lid = place(laptop, 0, .065, -.301);
  lid.rotation.x = -.18;
  softBox(lid, m.silver, 1.64, 1, .045, .036, 0, .50, 0);
  softBox(lid, m.dark, 1.59, .95, .024, .025, 0, .50, .026);
  const batteryTexture = texture(448, 264, context => drawCharge(context, 448, 264));
  const batteryMaterial = basic('#ffffff', { map: batteryTexture.map, toneMapped: false });
  batteryMaterial.userData.liveScreen = true;
  plane(lid, batteryMaterial, 1.37, .75, 0, .527, .052);
  laptop.userData.project = 'battery';
  targets.battery = laptop;
  entryPoints.battery = lid.localToWorld(new Vector3(.06, .49, .07));
  const cableStart = laptop.localToWorld(new Vector3(.81, .035, .095));
  rod(scene, m.dark, .018, cableStart, new Vector3(2.72, 1.33, -.12));
  rod(scene, m.dark, .018, new Vector3(2.72, 1.33, -.12), new Vector3(2.83, .95, -.15));

  const docs = place(desk, -1.64, 1.323, .742, .28);
  for (let index = 0; index < 5; index += 1) box(docs, index % 2 ? m.cream : standard('#baaa95'), .59 - index * .013, .009, .77, index * .009, .005 + index * .009, -index * .008);
  plane(docs, standard('#ffffff', { map: paperTexture('FINSERVE', 'Sample application', false) }), .55, .74, .045, .046, -.028).rotation.x = -halfPi;
  box(docs, m.metal, .17, .018, .049, .01, .058, -.34);
  docs.userData.project = 'nbfc';
  targets.nbfc = docs;
  entryPoints.nbfc = docs.localToWorld(new Vector3(.015, .052, .01));

  const notebook = place(desk, .79, 1.325, .84, -.19);
  box(notebook, standard('#675246'), .84, .047, .61, 0, .01, 0);
  for (const side of [-1, 1]) {
    box(notebook, m.cream, .39, .024, .568, side * .201, .038, 0);
    plane(notebook, standard('#ffffff', { map: paperTexture(side < 0 ? 'FIRST' : 'PRINCIPLES', side < 0 ? 'Algorithms' : 'Stack notes') }), .37, .55, side * .201, .052, 0).rotation.x = -halfPi;
  }
  rod(notebook, m.metal, .016, new Vector3(-.07, .074, .234), new Vector3(.32, .074, -.186));
  notebook.userData.project = 'first';
  targets.first = notebook;
  entryPoints.first = notebook.localToWorld(new Vector3(.04, .054, .06));

  const mug = place(desk, -2.14, 1.33, .54);
  cylinder(mug, standard('#91694d'), .135, .24, 0, .12, 0);
  cylinder(mug, standard('#302521'), .112, .009, 0, .243, 0);
  add(mug, new TorusGeometry(.079, .024, 8, 24), m.cream, .137, .145, 0);

  const drawers = place(scene, 3.46, 0, -.58);
  box(drawers, m.wood, 1.05, 1.12, 1.0, 0, .56, 0);
  for (const y of [.22, .56, .9]) {
    box(drawers, standard('#665042'), .98, .305, .038, 0, y, .519);
    box(drawers, m.metal, .25, .036, .04, 0, y + .04, .552);
  }
  box(drawers, m.cream, .56, .048, .37, -.042, 1.16, .03);
  box(drawers, standard('#424856'), .61, .054, .4, .02, 1.21, -.04);

  const moon = new DirectionalLight('#a5baff', 1.40);
  moon.position.set(4.9, 5.7, -1.3);
  const bounce = new DirectionalLight('#d8c2b4', 1.02);
  bounce.position.set(-3.9, 3.5, 5.6);
  scene.add(moon, bounce, new AmbientLight('#acb6d4', .77));
  scene.updateMatrixWorld(true);

  let voice;
  return {
    scene, entryPoints, targets,
    updateDemo(id, detail) {
      if (id === 'elysia') voice = detail;
      if (id === 'battery' && detail.percentage !== undefined) {
        drawCharge(batteryTexture.context, 448, 264, detail);
        batteryTexture.map.needsUpdate = true;
      }
    },
    animateScreen(time, focused) {
      drawDisplay(monitorTexture.context, 576, 320, 'ELYSIA / LIVE AUDIO', focused && voice ? voice.title : 'Sample request • desktop tools', time, focused && voice);
      monitorTexture.map.needsUpdate = true;
    },
  };
}
