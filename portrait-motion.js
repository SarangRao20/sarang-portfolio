// Coordinates measured on the 1254-square illustrations:
// [leftEyeX, leftEyeY, rightEyeX, rightEyeY, eyeHalfW, eyeHalfH, irisRadius, neckPivotY]
const portraitRig = {
    blue: [501, 499, 732, 494, 47, 13, 19, 0.89],
    kurta: [532, 394, 720, 390, 37, 9, 15, 0.68],
    hoodie: [550, 291, 693, 285, 27, 7, 11, 0.485],
    plaid: [503, 398, 695, 390, 36, 11, 15, 0.69],
    stripes: [518, 439, 709, 433, 37, 11, 16, 0.72],
    garden: [541, 410, 743, 412, 38, 10, 17, 0.74],
    thumbnail: [526, 368, 700, 364, 33, 10, 14, 0.64]
};

function attachPortrait(image, rig) {
    const stage = image.closest('.hero, .study-stage');
    if (!stage) return;

    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1254;
    canvas.className = 'hero-portrait hero-portrait-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Offscreen buffer containing the static portrait + dynamic eyeballs
    const srcBuf = document.createElement('canvas');
    srcBuf.width = srcBuf.height = 1254;
    const srcCtx = srcBuf.getContext('2d');
    if (!srcCtx) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const eyeX = (rig[0] + rig[2]) / 2;
    const eyeY = (rig[1] + rig[3]) / 2;
    const faceX = eyeX;
    const faceY = eyeY + 48; // center of facial volume (nose bridge / upper cheek)
    const neckY = rig[7] * 1254;
    const radiusX = Math.abs(rig[2] - rig[0]) * 1.45;
    const radiusY = (neckY - eyeY) * 1.05;

    // 2.5D depth-warp grid covering the head volume (zero cardboard rotateY, zero silhouette distortion)
    const COLS = 18;
    const ROWS = 18;
    const cellW = 1254 / COLS;
    const cellH = 1254 / ROWS;

    let ex = 0, ey = 0;
    let hx = 0, hy = 0;
    let targetX = 0, targetY = 0;
    let frame = 0, last = 0;

    function clamp(v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
    }

    // Smooth falloff: 1.0 at center of face (nose/eyes/glasses), 0.0 at ears/hairline/neck
    function depthWeight(px, py) {
        if (py > neckY) return 0;
        const nx = (px - faceX) / radiusX;
        const ny = (py - faceY) / radiusY;
        const d2 = nx * nx + ny * ny;
        if (d2 >= 1) return 0;
        const w = 1 - d2;
        return w * w;
    }

    function drawEye(cx, cy) {
        const [width, height, radius] = rig.slice(4, 7);
        srcCtx.save();
        srcCtx.translate(cx, cy);
        srcCtx.beginPath();
        srcCtx.moveTo(-width, 2);
        srcCtx.quadraticCurveTo(0, -height * 2.1, width, 2);
        srcCtx.quadraticCurveTo(0, height * 1.85, -width, 2);
        srcCtx.clip();

        const white = srcCtx.createLinearGradient(0, -height, 0, height);
        white.addColorStop(0, '#bca7a0');
        white.addColorStop(1, '#eadcd4');
        srcCtx.fillStyle = white;
        srcCtx.fillRect(-width, -height * 2, width * 2, height * 4);

        srcCtx.translate(ex * radius * 0.56, ey * radius * 0.28);
        for (const [r, color] of [[radius, '#33251f'], [radius * 0.84, '#54392c'], [radius * 0.45, '#211c1b']]) {
            srcCtx.beginPath();
            srcCtx.arc(0, 0, r, 0, Math.PI * 2);
            srcCtx.fillStyle = color;
            srcCtx.fill();
        }
        srcCtx.beginPath();
        srcCtx.arc(-radius * 0.22, -radius * 0.30, radius * 0.12, 0, Math.PI * 2);
        srcCtx.fillStyle = '#efe8dd';
        srcCtx.fill();
        srcCtx.restore();
    }

    function drawTriangle(sx0, sy0, sx1, sy1, sx2, sy2, dx0, dy0, dx1, dy1, dx2, dy2) {
        const denom = (sx1 - sx0) * (sy2 - sy0) - (sx2 - sx0) * (sy1 - sy0);
        if (Math.abs(denom) < 1e-4) return;

        // Expand clip polygon 0.75px from centroid so anti-aliased triangle edges never show seams
        const cx = (dx0 + dx1 + dx2) / 3;
        const cy = (dy0 + dy1 + dy2) / 3;
        const pad = (x, y) => {
            const d = Math.hypot(x - cx, y - cy) || 1;
            return [x + ((x - cx) / d) * 0.75, y + ((y - cy) / d) * 0.75];
        };
        const [p0x, p0y] = pad(dx0, dy0);
        const [p1x, p1y] = pad(dx1, dy1);
        const [p2x, p2y] = pad(dx2, dy2);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0x, p0y);
        ctx.lineTo(p1x, p1y);
        ctx.lineTo(p2x, p2y);
        ctx.closePath();
        ctx.clip();

        const a = ((dx1 - dx0) * (sy2 - sy0) - (dx2 - dx0) * (sy1 - sy0)) / denom;
        const b = ((dy1 - dy0) * (sy2 - sy0) - (dy2 - dy0) * (sy1 - sy0)) / denom;
        const c = ((dx2 - dx0) * (sx1 - sx0) - (dx1 - dx0) * (sx2 - sx0)) / denom;
        const d = ((dy2 - dy0) * (sx1 - sx0) - (dy1 - dy0) * (sx2 - sx0)) / denom;
        const e = dx0 - a * sx0 - c * sy0;
        const f = dy0 - b * sx0 - d * sy0;

        ctx.transform(a, b, c, d, e, f);
        ctx.drawImage(srcBuf, 0, 0);
        ctx.restore();
    }

    function render25D() {
        // 1) Paint crisp portrait + eyeballs into source buffer
        srcCtx.clearRect(0, 0, 1254, 1254);
        srcCtx.drawImage(image, 0, 0, 1254, 1254);
        drawEye(rig[0], rig[1]);
        drawEye(rig[2], rig[3]);

        // 2) Displace inner facial volume in 2.5D while keeping ears, hair edge & shoulders pinned
        const shiftX = hx * 11.5;
        const shiftY = hy * 7.5;

        ctx.clearRect(0, 0, 1254, 1254);

        // Compute displaced grid vertices
        const vx = new Float32Array((ROWS + 1) * (COLS + 1));
        const vy = new Float32Array((ROWS + 1) * (COLS + 1));
        for (let r = 0; r <= ROWS; r++) {
            const py = r * cellH;
            for (let c = 0; c <= COLS; c++) {
                const px = c * cellW;
                const w = depthWeight(px, py);
                const idx = r * (COLS + 1) + c;
                vx[idx] = px + shiftX * w;
                vy[idx] = py + shiftY * w;
            }
        }

        for (let r = 0; r < ROWS; r++) {
            const sy0 = r * cellH;
            const sy1 = (r + 1) * cellH;
            for (let c = 0; c < COLS; c++) {
                const sx0 = c * cellW;
                const sx1 = (c + 1) * cellW;

                const i00 = r * (COLS + 1) + c;
                const i10 = i00 + 1;
                const i01 = i00 + (COLS + 1);
                const i11 = i01 + 1;

                // If none of the 4 corners displace, fast-copy the cell untouched
                if (
                    vx[i00] === sx0 && vy[i00] === sy0 &&
                    vx[i10] === sx1 && vy[i10] === sy0 &&
                    vx[i01] === sx0 && vy[i01] === sy1 &&
                    vx[i11] === sx1 && vy[i11] === sy1
                ) {
                    ctx.drawImage(srcBuf, sx0, sy0, cellW, cellH, sx0, sy0, cellW, cellH);
                } else {
                    // Slight 0.35px bleed prevents hairline seams between triangles
                    drawTriangle(
                        sx0, sy0, sx1, sy0, sx0, sy1,
                        vx[i00], vy[i00], vx[i10], vy[i10], vx[i01], vy[i01]
                    );
                    drawTriangle(
                        sx1, sy0, sx1, sy1, sx0, sy1,
                        vx[i10], vy[i10], vx[i11], vy[i11], vx[i01], vy[i01]
                    );
                }
            }
        }
    }

    function draw(time) {
        const dt = Math.min(50, time - last || 16);
        last = time;
        const eyeFollow = 1 - Math.exp(-dt / 55);
        const headFollow = 1 - Math.exp(-dt / 115);

        ex += (targetX - ex) * eyeFollow;
        ey += (targetY - ey) * eyeFollow;
        hx += (targetX - hx) * headFollow;
        hy += (targetY - hy) * headFollow;

        render25D();

        const moving = Math.max(
            Math.abs(targetX - ex), Math.abs(targetY - ey),
            Math.abs(targetX - hx), Math.abs(targetY - hy)
        ) > 0.002;
        frame = moving ? requestAnimationFrame(draw) : 0;
    }

    function schedule() {
        if (!frame) {
            last = performance.now();
            frame = requestAnimationFrame(draw);
        }
    }

    function settle() {
        targetX = targetY = 0;
        if (canvas.isConnected) schedule();
    }

    window.addEventListener('pointermove', e => {
        if (reduce.matches || !image.complete || !image.naturalWidth) return;
        const rect = image.getBoundingClientRect();
        if (!canvas.isConnected) {
            image.after(canvas);
            image.style.opacity = '0';
        }

        targetX = clamp(((e.clientX - rect.left) / rect.width - eyeX / 1254) * 1.6, -1, 1);
        targetY = clamp(((e.clientY - rect.top) / rect.height - eyeY / 1254) * 1.8, -1, 1);
        schedule();
    }, { passive: true });

    document.addEventListener('pointerleave', settle);
    window.addEventListener('blur', settle);
    stage.addEventListener('pointercancel', settle);
    stage.addEventListener('pointerup', e => { if (e.pointerType === 'touch') settle(); });
    reduce.addEventListener('change', () => {
        cancelAnimationFrame(frame);
        frame = ex = ey = hx = hy = targetX = targetY = 0;
        image.style.opacity = '';
        canvas.remove();
    });
}

for (const image of document.querySelectorAll('[data-portrait]')) {
    const query = new URLSearchParams(location.search).get('portrait');
    const key = image.id === 'hero-portrait' && Object.hasOwn(portraitRig, query) ? query : image.dataset.portrait;
    image.src = 'Images/portrait-studies/' + key + '.webp';
    if (portraitRig[key]) attachPortrait(image, portraitRig[key]);
}
