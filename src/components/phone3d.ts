import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/** x and y are fractions of the half screen, so a pose holds at any screen size. */
export interface Pose {
  x: number; y: number;
  rx: number; ry: number; rz: number;
  s: number;
  /** where the far end of the cord is pinned */
  ax: number; ay: number;
  /** 0 = black handset, 1 = yellow handset */
  tone: number;
}

const INK = new THREE.Color('#0b0b0d');
const SUN = new THREE.Color('#ffcf00');
const FOV = 28;
const DIST = 13;
const HALF_H = Math.tan((FOV / 2) * (Math.PI / 180)) * DIST;

/** The bar between the two cups: one oval section swept along a flat arch. */
function handle() {
  const S = 90, R = 40;
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= S; i++) {
    const s = (i / S) * 2 - 1, k = Math.abs(s) ** 3;
    const cx = 1.52 * s, cy = 0.62 - 0.74 * Math.abs(s) ** 3.4;
    const slope = -0.74 * 3.4 * Math.abs(s) ** 2.4 * Math.sign(s) / 1.52;
    const l = Math.hypot(1, slope), nx = -slope / l, ny = 1 / l;
    const w = 0.33 + 0.07 * k, h = 0.19 + 0.1 * k;
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * Math.PI * 2, c = Math.cos(a), d = Math.sin(a);
      const e = 0.78;
      const u = Math.sign(c) * Math.abs(c) ** e * h, v = Math.sign(d) * Math.abs(d) ** e * w;
      pos.push(cx + nx * u, cy + ny * u, v);
      if (i < S && j < R) {
        const b = i * (R + 1) + j;
        idx.push(b, b + 1, b + R + 1, b + 1, b + R + 2, b + R + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function cup() {
  const outer = new THREE.SplineCurve(
    [[0.001, 0.36], [0.24, 0.345], [0.45, 0.25], [0.57, 0.08], [0.6, -0.1], [0.59, -0.24], [0.53, -0.31], [0.47, -0.3]].map(([x, y]) => new THREE.Vector2(x, y))
  ).getPoints(48);
  return new THREE.LatheGeometry([...outer, new THREE.Vector2(0.43, -0.25), new THREE.Vector2(0.001, -0.22)], 72);
}

export function createPhone(canvas: HTMLCanvasElement, hang: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = env;
  pm.dispose();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 40);
  camera.position.z = DIST;
  const key = new THREE.DirectionalLight('#fff', 2.2);
  key.position.set(-3, 6, 6);
  scene.add(key);

  const shell = new THREE.MeshPhysicalMaterial({ roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide });
  const cordMat = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3 });
  const holeMat = new THREE.MeshBasicMaterial();

  const phone = new THREE.Group();
  phone.add(new THREE.Mesh(handle(), shell));
  const cupGeo = cup();
  const dot = new THREE.CircleGeometry(0.036, 14);
  [-1, 1].forEach((side) => {
    const g = new THREE.Group();
    g.position.set(1.56 * side, -0.14, 0);
    g.rotation.z = -0.2 * side;
    g.add(new THREE.Mesh(cupGeo, shell));
    const spots: [number, number][] = [[0, 0]];
    [6, 12, 18].forEach((n, r) => {
      for (let i = 0; i < n; i++) spots.push([(r + 1) * 0.115, (i / n) * Math.PI * 2]);
    });
    const holes = new THREE.InstancedMesh(dot, holeMat, spots.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), one = new THREE.Vector3(1, 1, 1);
    spots.forEach(([r, a], i) => holes.setMatrixAt(i, m.compose(new THREE.Vector3(Math.cos(a) * r, -0.262, Math.sin(a) * r), q, one)));
    g.add(holes);
    phone.add(g);
  });
  const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.24, 8, 20), shell);
  boot.position.set(2.14, -0.02, 0);
  boot.rotation.z = Math.PI / 2 + 0.2;
  phone.add(boot);
  const exit = new THREE.Vector3(2.3, 0.02, 0);
  scene.add(phone);

  // ---- cord: a small rope simulation, with a coil wound around it ----
  const small = window.innerWidth < 821;
  const N = 18, COILS = hang ? 34 : 46, PER = small ? 11 : 14, SEG = COILS * PER, RAD = 7;
  const pts = Array.from({ length: N }, () => new THREE.Vector3());
  const old = Array.from({ length: N }, () => new THREE.Vector3());
  const cordGeo = new THREE.BufferGeometry();
  const P = new Float32Array((SEG + 1) * (RAD + 1) * 3), Nn = new Float32Array(P.length);
  cordGeo.setAttribute('position', new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage));
  cordGeo.setAttribute('normal', new THREE.BufferAttribute(Nn, 3).setUsage(THREE.DynamicDrawUsage));
  const ci: number[] = [];
  for (let i = 0; i < SEG; i++) for (let j = 0; j < RAD; j++) {
    const b = i * (RAD + 1) + j;
    ci.push(b, b + RAD + 1, b + 1, b + 1, b + RAD + 1, b + RAD + 2);
  }
  cordGeo.setIndex(ci);
  const cord = new THREE.Mesh(cordGeo, cordMat);
  cord.frustumCulled = false;
  scene.add(cord);

  let W = HALF_H, H = HALF_H, ready = false, swing = 0, vel = 0, time = 0;
  const start = new THREE.Vector3(), end = new THREE.Vector3(), d = new THREE.Vector3();
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const C = Array.from({ length: SEG + 1 }, () => new THREE.Vector3());
  const O = Array.from({ length: SEG + 1 }, () => new THREE.Vector3());
  const T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3();

  const rope = (dt: number) => {
    const span = start.distanceTo(end);
    const rest = (span * (hang ? 1.0 : 1.16)) / (N - 1);
    if (!ready) {
      pts.forEach((p, i) => { p.lerpVectors(start, end, i / (N - 1)); old[i].copy(p); });
      ready = true;
    }
    const g = 9 * dt * dt;
    for (let i = 1; i < N - 1; i++) {
      X.copy(pts[i]);
      d.subVectors(pts[i], old[i]).multiplyScalar(0.955).clampLength(0, 0.4);
      pts[i].add(d); pts[i].y -= g;
      old[i].copy(X);
    }
    for (let k = 0; k < 14; k++) {
      pts[0].copy(start); pts[N - 1].copy(end);
      for (let i = 0; i < N - 1; i++) {
        d.subVectors(pts[i + 1], pts[i]);
        const l = d.length() || 1e-4;
        d.multiplyScalar(((l - rest) / l) * 0.5);
        if (i > 0) pts[i].add(d);
        if (i < N - 2) pts[i + 1].sub(d);
      }
    }
    pts[0].copy(start); pts[N - 1].copy(end);
  };

  const coil = (scale: number) => {
    const R = 0.17 * scale, r = 0.047 * scale;
    A.set(0, 0, 1);
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      curve.getPoint(t, O[i]);
      curve.getTangent(t, T);
      A.addScaledVector(T, -A.dot(T)).normalize();
      B.crossVectors(T, A);
      const a = t * COILS * Math.PI * 2, e = R * Math.min(1, t * 26);
      C[i].copy(O[i]).addScaledVector(A, Math.cos(a) * e).addScaledVector(B, Math.sin(a) * e);
    }
    let o = 0;
    for (let i = 0; i <= SEG; i++) {
      T.subVectors(C[Math.min(SEG, i + 1)], C[Math.max(0, i - 1)]).normalize();
      X.subVectors(C[i], O[i]);
      if (X.lengthSq() < 1e-8) X.set(0, 0, 1);
      X.addScaledVector(T, -X.dot(T)).normalize();
      Y.crossVectors(T, X);
      for (let j = 0; j <= RAD; j++) {
        const a = (j / RAD) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        const nx = X.x * c + Y.x * s, ny = X.y * c + Y.y * s, nz = X.z * c + Y.z * s;
        P[o] = C[i].x + nx * r; P[o + 1] = C[i].y + ny * r; P[o + 2] = C[i].z + nz * r;
        Nn[o] = nx; Nn[o + 1] = ny; Nn[o + 2] = nz;
        o += 3;
      }
    }
    cordGeo.attributes.position.needsUpdate = true;
    cordGeo.attributes.normal.needsUpdate = true;
  };

  return {
    resize(w: number, h: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      W = HALF_H * camera.aspect;
      ready = false;
    },
    push(v: number) { vel += v; },
    frame(p: Pose, dt: number, ptr: { x: number; y: number }) {
      time += dt;
      const fit = p.s * Math.min(1, 0.34 + W / 7.6);
      phone.scale.setScalar(fit);
      if (hang) {
        // a pendulum hung from the top edge
        vel += (-swing * 7 - vel * 0.55) * dt;
        swing += vel * dt;
        const a = swing + Math.sin(time * 0.9) * 0.025;
        end.set(p.ax * W, H * 1.25, 0);
        const L = H * 1.25 - p.y * H;
        phone.position.set(end.x + Math.sin(a) * L, end.y - Math.cos(a) * L, 0);
        phone.rotation.set(p.rx + ptr.y * 0.12, p.ry + ptr.x * 0.35 + Math.sin(time * 0.5) * 0.18, p.rz + a * 1.2, 'ZYX');
      } else {
        phone.position.set(p.x * W, p.y * H + Math.sin(time * 1.1) * 0.06, 0);
        phone.rotation.set(p.rx + ptr.y * 0.16, p.ry + ptr.x * 0.26, p.rz + Math.sin(time * 0.8) * 0.02, 'ZXY');
        end.set(p.ax * W, p.ay * H, -0.6);
      }
      shell.color.copy(INK).lerp(SUN, p.tone);
      cordMat.color.copy(shell.color);
      cordMat.envMapIntensity = 0.45 + p.tone * 0.5;
      holeMat.color.copy(SUN).lerp(INK, p.tone);
      phone.updateMatrixWorld();
      start.copy(exit).applyMatrix4(phone.matrixWorld);
      const first = !ready;
      for (let i = 0; i < (first ? 90 : 1); i++) rope(first ? 1 / 60 : dt);
      coil(fit);
      renderer.render(scene, camera);
    },
    dispose() {
      cordGeo.dispose(); cupGeo.dispose(); dot.dispose(); env.dispose();
      [shell, cordMat, holeMat].forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
