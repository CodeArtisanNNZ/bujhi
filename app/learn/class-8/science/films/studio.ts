import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export { T };
export type Point = [number, number, number];
export type Stage = { world: T.Scene; camera: T.PerspectiveCamera; random: () => number };
export type Film = (stage: Stage) => (progress: number) => void;
export const { sin, cos, PI } = Math;
export function ramp(time: number, start: number, end: number) {
  return T.MathUtils.smoothstep(time, start, end);
}
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const node = new T.Group();
  parent.add(node);
  node.position.set(x, y, z);
  return node;
}
export function mesh<G extends T.BufferGeometry>(
  parent: T.Object3D,
  geometry: G,
  color: string | T.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const material =
    typeof color === "string" ? new T.MeshStandardMaterial({ color, roughness: 0.52 }) : color;
  const item = new T.Mesh(geometry, material);
  parent.add(item);
  item.position.set(x, y, z);
  return item;
}
export function oval(
  parent: T.Object3D,
  color: string | T.Material,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry = rx,
  rz = rx,
) {
  const item = mesh(parent, new T.SphereGeometry(1, 28, 18), color, x, y, z);
  item.scale.set(rx, ry, rz);
  return item;
}
export function block(
  parent: T.Object3D,
  color: string | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0.06,
) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, r), color, x, y, z);
}
export function path(
  parent: T.Object3D,
  color: string | T.Material,
  points: Point[],
  radius = 0.025,
) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return mesh(
    parent,
    new T.TubeGeometry(curve, Math.max(12, points.length * 3), radius, 8, false),
    color,
  );
}
export function ring(
  parent: T.Object3D,
  color: string | T.Material,
  x: number,
  y: number,
  z: number,
  radius: number,
  width = 0.018,
) {
  return mesh(parent, new T.TorusGeometry(radius, width, 8, 80), color, x, y, z);
}
export function unlit(color: string, opacity = 1) {
  return new T.MeshBasicMaterial({
    color,
    opacity,
    transparent: opacity < 1,
    depthWrite: opacity === 1,
    side: T.DoubleSide,
  });
}
export function glass(color: string, opacity = 0.22) {
  return new T.MeshPhongMaterial({
    color,
    transparent: true,
    opacity,
    shininess: 80,
    depthWrite: false,
    side: T.DoubleSide,
  });
}
export function texture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
function feather() {
  return texture(96, 96, (ctx) => {
    const fill = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    fill.addColorStop(0, "white");
    fill.addColorStop(0.32, "rgba(255,255,255,.46)");
    fill.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 96, 96);
  });
}
export function glow(
  parent: T.Object3D,
  color: string,
  x: number,
  y: number,
  z: number,
  size: number,
  opacity = 0.65,
) {
  const light = new T.Sprite(
    new T.SpriteMaterial({
      map: feather(),
      color,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  light.position.set(x, y, z);
  light.scale.setScalar(size);
  parent.add(light);
  return light;
}
export function shadow(parent: T.Object3D, x: number, y: number, z: number, size: number) {
  const shape = mesh(
    parent,
    new T.PlaneGeometry(size, size * 0.68),
    new T.MeshBasicMaterial({
      map: feather(),
      color: "#130d1c",
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
    }),
    x,
    y,
    z,
  );
  shape.rotation.x = -PI / 2;
  return shape;
}
export function sky({ world, random }: Stage, top: string, base: string, stars = 0) {
  world.background = texture(768, 432, (ctx) => {
    const fill = ctx.createLinearGradient(0, 0, 0, 432);
    fill.addColorStop(0, top);
    fill.addColorStop(1, base);
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 768, 432);
    for (let i = 0; i < stars; i++) {
      ctx.fillStyle = "rgba(255,255,255," + (0.2 + random() * 0.75) + ")";
      ctx.beginPath();
      ctx.arc(random() * 768, random() * 432, random() ** 5 * 1.3 + 0.32, 0, 2 * PI);
      ctx.fill();
    }
  });
}
export function grains(parent: T.Object3D, color: string, count: number, radius: number) {
  const particles = new T.InstancedMesh(
    new T.IcosahedronGeometry(radius, 1),
    new T.MeshStandardMaterial({ color, roughness: 0.42 }),
    count,
  );
  particles.frustumCulled = false;
  parent.add(particles);
  const pose = new T.Object3D();
  return (place: (pose: T.Object3D, index: number) => void) => {
    for (let index = 0; index < count; index++) {
      place(pose, index);
      pose.updateMatrix();
      particles.setMatrixAt(index, pose.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
  };
}
export function look(camera: T.PerspectiveCamera, t: number, distance = 10, elevation = 1) {
  camera.position.set(1.25 * sin((t - 0.5) * 2.4), elevation, distance + 0.38 * cos(PI * t));
  camera.lookAt(0, 0, 0);
}
