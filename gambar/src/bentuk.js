// Bentuk 3D dan tekstur. Satuan dunia: 1 = 100 px di gambar akhir (pada z = 0).
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

export const FONT = '"Sofia Sans App"';
export const INK = "#141413";
export const PAPER = "#fdfaf4";

export const clay = (color, extra = {}) =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.55,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
    ...extra,
  });

export function texture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

export function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

const shadowed = (mesh) => {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

// HP: bodi membulat, bingkai, tombol samping, dan layar dengan warna persis aslinya.
export function phone({ w, h, screen }) {
  const g = new THREE.Group();
  const depth = 0.34;
  const bevel = 0.1;
  const body = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, 0.5), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 12,
    curveSegments: 40,
  });
  body.translate(0, 0, -depth - bevel);
  g.add(
    shadowed(
      new THREE.Mesh(toCreasedNormals(body, 0.6), clay("#23211f", { roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 })),
    ),
  );
  const pad = 0.13;
  const sw = w - pad * 2;
  const sh = h - pad * 2;
  const geo = new THREE.ShapeGeometry(roundedRect(sw, sh, 0.42), 40);
  const p = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++)
    uv.setXY(i, p.getX(i) / sw + 0.5, p.getY(i) / sh + 0.5);
  const s = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: screen }));
  s.position.z = 0.004;
  g.add(s);
  for (const [y, len] of [[1.5, 0.7], [0.5, 0.45]]) {
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, len, 8, 20), clay("#3a3734"));
    b.position.set(w / 2 + 0.0, y, -depth / 2 - bevel / 2);
    g.add(shadowed(b));
  }
  return g;
}

// Lembar kertas tebal. edge.{top,bottom,left,right}(t) memberi geseran tepi untuk
// efek sobek atau bergerigi, bend(x, y) memberi lengkungan.
export function paper({ w, h, map, edge = {}, bend = () => 0, nu = 160, nv = 120, thick = 0.05 }) {
  const zero = () => 0;
  const { top = zero, bottom = zero, left = zero, right = zero } = edge;
  const pos = [];
  const uvs = [];
  for (const side of [0, 1])
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        const v = j / nv;
        const x = -w / 2 + u * w + (1 - u) * left(v) + u * right(v);
        const y = -h / 2 + v * h + (1 - v) * bottom(u) + v * top(u);
        pos.push(x, y, bend(x, y) - side * thick);
        uvs.push(x / w + 0.5, y / h + 0.5);
      }
  const row = nu + 1;
  const n = row * (nv + 1);
  const front = [];
  const rest = [];
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * row + i;
      front.push(a, a + 1, a + row + 1, a, a + row + 1, a + row);
      const b = a + n;
      rest.push(b, b + row + 1, b + 1, b, b + row, b + row + 1);
    }
  const wall = (a, b) => rest.push(a, a + n, b + n, a, b + n, b);
  for (let i = 0; i < nu; i++) {
    wall(i, i + 1);
    wall(nv * row + i + 1, nv * row + i);
  }
  for (let j = 0; j < nv; j++) {
    wall((j + 1) * row, j * row);
    wall(j * row + nu, (j + 1) * row + nu);
  }
  const make = (index, material) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return shadowed(new THREE.Mesh(geo, material));
  };
  const g = new THREE.Group();
  g.add(
    make(front, new THREE.MeshStandardMaterial({ map, roughness: 0.85 })),
    make(rest, new THREE.MeshStandardMaterial({ color: "#efe8dc", roughness: 0.9, side: THREE.DoubleSide })),
  );
  return g;
}

export const zigzag = (teeth, depth) => (t) =>
  depth * Math.abs(((t * teeth) % 1) * 2 - 1);

// Tepi sobek yang tidak beraturan, tetapi selalu sama di setiap render.
export const torn = (seed, depth) => (t) =>
  depth *
  (0.5 * Math.sin(t * 9 + seed) +
    0.3 * Math.sin(t * 23 + seed * 2.3) +
    0.22 * Math.sin(t * 61 + seed * 4.1) +
    0.14 * Math.sin(t * 131 + seed * 1.7));

export function ball({ r, color, letter }) {
  const map = texture(2048, 1024, (c, w, h) => {
    c.fillStyle = color;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff";
    c.font = `800 330px ${FONT}`;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    c.fillText(letter, w * 0.25, h * 0.5 + 118);
  });
  return shadowed(
    new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), clay("#ffffff", { map, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 })),
  );
}

export function coin(r = 0.42) {
  const g = new THREE.Group();
  const gold = clay("#f6bd45", { roughness: 0.38, clearcoat: 0.5 });
  const t = r * 0.3;
  const b = r * 0.08;
  const pts = [
    [0, -t / 2], [r - b, -t / 2], [r - b * 0.3, -t / 2 + b * 0.3], [r, -t / 2 + b],
    [r, t / 2 - b], [r - b * 0.3, t / 2 - b * 0.3], [r - b, t / 2], [r * 0.84, t / 2],
    [r * 0.78, t / 2 - b * 0.9], [0, t / 2 - b * 0.9],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const body = shadowed(new THREE.Mesh(new THREE.LatheGeometry(pts, 96), gold));
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const label = texture(512, 512, (c) => {
    c.fillStyle = "#f6bd45";
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = "#b8741a";
    c.font = `800 270px ${FONT}`;
    c.textAlign = "center";
    c.fillText("Rp", 256, 345);
  });
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(r * 0.77, 64),
    clay("#ffffff", { map: label, roughness: 0.38 }),
  );
  face.position.z = t / 2 - b * 0.9 + 0.004;
  face.receiveShadow = true;
  g.add(face);
  return g;
}

export function plate(r, color, line, shine) {
  const pts = [
    [0, 0], [r * 0.6, 0], [r * 0.66, 0.02], [r * 0.72, 0.12], [r * 0.8, 0.2], [r * 0.97, 0.3],
    [r, 0.34], [r * 0.99, 0.39], [r * 0.95, 0.39], [r * 0.78, 0.29], [r * 0.7, 0.21],
    [r * 0.64, 0.12], [r * 0.58, 0.09], [0, 0.09],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const smooth = new THREE.SplineCurve(pts).getPoints(120);
  const g = new THREE.Group();
  g.add(
    shadowed(
      new THREE.Mesh(
        new THREE.LatheGeometry(smooth, 200),
        clay(color, { roughness: 0.6, specularIntensity: shine, clearcoat: shine, clearcoatRoughness: 0.35, side: THREE.DoubleSide }),
      ),
    ),
  );
  // Garis glasir tipis di bibir piring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.875, 0.035, 12, 240), clay(line));
  ring.rotation.x = Math.PI / 2;
  ring.scale.z = 0.5;
  ring.position.y = 0.36;
  ring.receiveShadow = true;
  g.add(ring);
  return g;
}
