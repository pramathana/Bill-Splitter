// Menyusun adegan, merendernya berkali-kali dengan posisi cahaya yang digeser
// sedikit (sehingga bayangannya lembut), lalu menaruh teks iklan di atasnya.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ball, clay, coin, FONT, INK, PAPER, paper, phone, plate, texture, torn, zigzag } from "./bentuk.js";

const W = 1080;
const H = 1920;
const X = (px) => (px - W / 2) / 100;
const Y = (px) => (H / 2 - px) / 100;
const ORANGE = "#f37338";

// Kedua format memakai adegan yang sama. Format feed adalah jendela setinggi 1350 px
// di adegan 1920 px, dengan teks dan hiasan pojok yang ditata ulang.
const FORMATS = {
  story: {
    h: 1920,
    top: 0,
    dishes: [[1040, 55, 2.5], [20, 1850, 2.3]],
    coins: [
      [150, 165, -1.3, 0.52, -0.25, -0.35, -0.3],
      [905, 1745, -0.6, 0.52, -0.3, -0.4, 0.25],
      [765, 1832, -1.2, 0.36, -0.4, 0.2, -0.2],
    ],
    title: { lines: ["Siapa bayar", "berapa?"], y: 392, size: 134, step: 124 },
    foot: 1440,
  },
  feed: {
    h: 1350,
    top: 342,
    dishes: [[1120, 325, 1.2], [5, 1682, 1.95]],
    coins: [
      [962, 1512, -0.6, 0.48, -0.3, -0.4, 0.25],
      [900, 1622, -1.2, 0.34, -0.4, 0.2, -0.2],
    ],
    title: { lines: ["Siapa bayar berapa?"], y: 154, size: 100, step: 0 },
    foot: 1120,
  },
};

// Angka yang sama dengan video dan aplikasi (lihat RENCANA-GAMBAR-IKLAN.md, bagian 4).
const TOTAL = 369600;
const PEOPLE = [
  { name: "Dimas", color: "#b4480f", share: 88600 },
  { name: "Rani", color: "#3f66c9", share: 103000 },
  { name: "Bayu", color: "#2b7a66", share: 89000 },
  { name: "Sari", color: "#a3406a", share: 89000 },
];
const rp = (n) => "Rp " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
if (PEOPLE.reduce((s, p) => s + p.share, 0) !== TOTAL)
  throw new Error("Bagian tiap orang tidak sama dengan total struk");

const MONO = "Consolas, 'Courier New', monospace";

function receiptTexture(w, h) {
  return texture(w * 400, h * 400, (c, cw, ch) => {
    c.fillStyle = PAPER;
    c.fillRect(0, 0, cw, ch);
    c.fillStyle = "#1d1c1a";
    const line = (text, x, y, size, weight = 400, align = "left") => {
      c.font = `${weight} ${size}px ${MONO}`;
      c.textAlign = align;
      c.fillText(text, x, y);
    };
    line("WARUNG MEJA EMPAT", cw / 2, 130, 92, 700, "center");
    c.setLineDash([22, 14]);
    c.lineWidth = 6;
    c.strokeStyle = "#8d8a85";
    c.beginPath();
    c.moveTo(80, 185);
    c.lineTo(cw - 80, 185);
    c.stroke();
    line("TOTAL", 80, 320, 118, 700);
    line("369.600", cw - 80, 320, 118, 700, "right");
  });
}

function shareTexture(w, h, p, shift) {
  return texture(w * 400, h * 400, (c, cw, ch) => {
    c.fillStyle = PAPER;
    c.fillRect(0, 0, cw, ch);
    c.textAlign = "center";
    c.fillStyle = "#4d4a45";
    c.font = `700 160px ${FONT}`;
    c.fillText(p.name, cw / 2 + shift * 400, ch * 0.45);
    c.fillStyle = p.color;
    c.font = `800 180px ${FONT}`;
    c.fillText(rp(p.share), cw / 2, ch * 0.45 + 215);
  });
}

function build(scene, screen, format) {
  // Meja oranye dilihat dari atas, HP "disajikan" di atas piring
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.95 }));
  table.position.z = -2.3;
  table.receiveShadow = true;
  scene.add(table);
  const dish = (x, y, r, color, line, shine) => {
    const d = plate(r, color, line, shine);
    d.rotation.x = Math.PI / 2;
    d.position.set(X(x), Y(y), -2.28);
    scene.add(d);
  };
  dish(540, 985, 4.3, "#c04a12", "#fbe3cf", 0.05);
  // Dua piring di pojok hanya hiasan, boleh terpotong
  for (const [x, y, size] of format.dishes) dish(x, y, size, "#fbf3e8", ORANGE, 0.5);

  // Struk utama, keluar dari belakang bagian atas HP
  const rw = 3.1;
  const rh = 3;
  const receipt = paper({
    w: rw,
    h: rh,
    map: receiptTexture(rw, rh),
    edge: { top: zigzag(16, -0.09) },
    bend: (x, y) => 0.1 * Math.cos(x * 1.4) + 0.12 * Math.max(0, y) ** 2,
    nu: 320,
  });
  receipt.position.set(X(540), Y(706), -0.75);
  receipt.rotation.set(-0.08, -0.08, 0.03);
  scene.add(receipt);

  const ph = phone({ w: 3.9, h: 6.58, screen });
  ph.position.set(X(540), Y(1018), 0);
  ph.rotation.set(-0.1, -0.2, 0.035);
  scene.add(ph);

  // Empat potongan struk dengan bola inisial
  const spots = [
    { x: 216, y: 832, r: [0.05, 0.28, 0.1], ball: [-0.86, 0.74] },
    { x: 864, y: 800, r: [0.05, -0.28, -0.09], ball: [0.86, 0.76] },
    { x: 214, y: 1168, r: [-0.04, 0.26, -0.08], ball: [-0.86, 0.76] },
    { x: 866, y: 1146, r: [-0.04, -0.28, 0.08], ball: [0.86, 0.76] },
  ];
  PEOPLE.forEach((p, i) => {
    const s = spots[i];
    const w = 2.65;
    const h = 1.75;
    const g = new THREE.Group();
    g.add(
      paper({
        w,
        h,
        map: shareTexture(w, h, p, i % 2 ? -0.42 : 0.42),
        edge: {
          top: torn(i * 3 + 1, 0.06),
          bottom: i < 2 ? torn(i * 5 + 2, 0.06) : zigzag(14, 0.09),
          left: torn(i * 7 + 3, 0.05),
          right: torn(i * 2 + 4, 0.05),
        },
        bend: (x, y) => -0.1 * x * x + 0.1 * y * y,
        nu: 280,
        nv: 180,
      }),
    );
    const b = ball({ r: 0.5, color: p.color, letter: p.name[0] });
    b.position.set(s.ball[0], s.ball[1], 0.3);
    // Huruf menghadap kamera, bukan lurus ke depan
    b.rotation.set(-s.r[0], -s.r[1] - Math.atan(X(s.x) / 28), -s.r[2]);
    g.add(b);
    g.position.set(X(s.x), Y(s.y), 0.9);
    g.rotation.set(...s.r);
    scene.add(g);
  });

  // Serpihan kertas dari struk yang terbagi
  [
    [330, 640, 0.3, 0.34, 0.5], [292, 706, 0.6, 0.22, 1.4], [745, 622, 0.3, 0.3, 2.2],
    [706, 668, 0.7, 0.2, 3.1], [800, 676, 0.5, 0.24, 4.4], [225, 1010, 0.7, 0.24, 5.2],
    [292, 1032, 0.4, 0.32, 0.9], [812, 985, 0.5, 0.32, 3.7], [872, 1012, 0.7, 0.2, 1.9],
  ].forEach(([x, y, z, size, seed]) => {
    const rip = (k) => (t) => size * (0.09 * Math.sin(t * 5 + seed * k) + 0.025 * Math.sin(t * 24 + seed * k * 3));
    const bit = paper({
      w: size,
      h: size * 0.75,
      map: null,
      edge: { top: rip(1), bottom: rip(2), left: rip(3), right: rip(5) },
      bend: (u, v) => (0.45 * u * u + 0.3 * u * v) / size,
      nu: 40,
      nv: 40,
      thick: 0.03,
    });
    bit.position.set(X(x), Y(y), z);
    bit.rotation.set(Math.sin(seed * 3) * 0.6, Math.cos(seed * 5) * 0.6, seed);
    scene.add(bit);
  });

  // Koin
  for (const [x, y, z, r, rx, ry, rz] of [
    [312, 1330, 0.9, 0.42, -0.4, 0.45, 0.2],
    [772, 1322, 0.9, 0.46, -0.3, -0.45, -0.15],
    [852, 1362, 0.3, 0.32, -0.5, -0.2, 0.3],
    [105, 610, -0.6, 0.42, -0.3, -0.4, 0.2],
    ...format.coins,
  ]) {
    const c = coin(r);
    c.position.set(X(x), Y(y), z);
    c.rotation.set(rx, ry, rz);
    scene.add(c);
  }
}

// Deret angka yang menyebar merata dan selalu sama di setiap render
const seq = (i, k) => (0.5 + i * Math.sqrt([2, 3, 5, 7, 11, 13][k])) % 1;

function render3d({ scale, samples, screen, log, format }) {
  const w = W * scale;
  const h = format.h * scale;
  const renderer = new THREE.WebGLRenderer({ preserveDrawingBuffer: true });
  const gl = renderer.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  log("GPU: " + (info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "?"));
  if (!gl.getExtension("EXT_color_buffer_float") || !gl.getExtension("EXT_float_blend"))
    throw new Error("Chrome tidak mendukung render float");
  renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.22;
  build(scene, screen, format);

  const dist = 30;
  const camera = new THREE.PerspectiveCamera(
    THREE.MathUtils.radToDeg(2 * Math.atan(H / 200 / dist)), W / H, 1, 60);
  camera.position.z = dist;

  const light = (color, intensity) => {
    const l = new THREE.DirectionalLight(color, intensity);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 60 });
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.03;
    scene.add(l);
    return l;
  };
  const key = light("#fff2e6", 1.92);
  const sky = light("#fff8f2", 1.18);

  const opts = { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
  const one = new THREE.WebGLRenderTarget(w, h, opts);
  const sum = new THREE.WebGLRenderTarget(w, h, { ...opts, type: THREE.FloatType, depthBuffer: false });
  const quad = (fragmentShader, uniforms, extra = {}) => {
    const s = new THREE.Scene();
    s.add(
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          uniforms,
          depthTest: false,
          depthWrite: false,
          vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",
          fragmentShader,
          ...extra,
        }),
      ),
    );
    return s;
  };
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const add = quad(
    "varying vec2 v; uniform sampler2D t; uniform float k; void main(){ gl_FragColor = vec4(min(texture2D(t, v).rgb, vec3(4.)) * k, 1.); }",
    { t: { value: one.texture }, k: { value: 1 / samples } },
    { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true },
  );
  // Warna dibiarkan apa adanya; hanya bagian yang sangat terang dilandaikan
  const show = quad(
    `varying vec2 v; uniform sampler2D t;
     void main(){
       vec3 c = texture2D(t, v).rgb;
       vec3 hi = .85 + .15 * (1. - exp(-(c - .85) / .15));
       c = mix(c, hi, step(vec3(.85), c));
       gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)), 1.);
     }`,
    { t: { value: sum.texture } },
  );

  renderer.setRenderTarget(sum);
  renderer.setClearColor(0, 1);
  renderer.clear();
  const dir = new THREE.Vector3();
  for (let i = 0; i < samples; i++) {
    // Cahaya utama: lampu bundar besar di kiri atas
    let ang = seq(i, 0) * Math.PI * 2;
    key.position.set(-9, 13, 21).addScaledVector(dir.set(Math.cos(ang), Math.sin(ang), 0), 5 * Math.sqrt(seq(i, 1)));
    // Cahaya sekitar: setengah bola menghadap kamera, memberi bayangan di celah
    ang = seq(i, 2) * Math.PI * 2;
    const rad = Math.sqrt(seq(i, 3)) * 0.97;
    sky.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, Math.sqrt(1 - rad * rad)).multiplyScalar(28);
    camera.setViewOffset(w, H * scale, seq(i, 4) - 0.5, format.top * scale + seq(i, 5) - 0.5, w, h);
    renderer.autoClear = true;
    renderer.setRenderTarget(one);
    renderer.render(scene, camera);
    renderer.autoClear = false;
    renderer.setRenderTarget(sum);
    renderer.render(add, flat);
    if (i % 16 === 15) gl.finish();
  }
  renderer.autoClear = true;
  renderer.setRenderTarget(null);
  renderer.render(show, flat);
  return renderer.domElement;
}

function drawText(c, { title, foot }) {
  c.textAlign = "center";
  c.fillStyle = INK;
  const text = (t, y, size, weight, spacing = 0) => {
    c.font = `${weight} ${size}px ${FONT}`;
    c.letterSpacing = spacing + "px";
    c.fillText(t, W / 2, y);
  };
  title.lines.forEach((t, i) => text(t, title.y + i * title.step, title.size, 800, -title.size / 45));
  text("Dinner Bill Splitter", foot, 68, 800, -1);
  text("Satu struk, semua bayar bagiannya", foot + 50, 41, 650);
  const url = "pramathana.github.io/Bill-Splitter";
  c.font = `650 34px ${FONT}`;
  c.letterSpacing = "0px";
  const w = c.measureText(url).width + 72;
  c.beginPath();
  c.roundRect(W / 2 - w / 2, foot + 76, w, 62, 31);
  c.fill();
  c.fillStyle = "#fff";
  c.fillText(url, W / 2, foot + 118);
}

export async function gambar({ scale, samples, log, format: name }) {
  await Promise.all([600, 650, 800].map((x) => document.fonts.load(`${x} 40px ${FONT}`)));
  const screen = await new THREE.TextureLoader().loadAsync("/public/layar.png");
  screen.colorSpace = THREE.SRGBColorSpace;
  screen.anisotropy = 16;
  const format = FORMATS[name];
  if (!format) throw new Error("Format tidak dikenal: " + name);
  const t0 = performance.now();
  const three = render3d({ scale, samples, screen, log, format });
  const out = document.createElement("canvas");
  out.width = W * scale;
  out.height = format.h * scale;
  const c = out.getContext("2d", { willReadFrequently: true });
  c.drawImage(three, 0, 0);
  const px = c.getImageData(40 * scale, 450 * scale, 1, 1).data;
  log(`warna meja: ${[...px].slice(0, 3)} (target 243,115,56), ${Math.round(performance.now() - t0)} ms`);
  c.scale(scale, scale);
  drawText(c, format);
  return out;
}
