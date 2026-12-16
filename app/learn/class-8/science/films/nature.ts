import { T, PI, sin, cos, group, mesh, oval, path, sky, glow, type Stage } from "./studio";
export function leaf(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  size: number,
  tilt: number,
  color = "#70b945",
) {
  const joint = group(parent, x, y, z);
  joint.rotation.z = tilt;
  joint.scale.setScalar(size);
  const shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-0.49, 0.45, -0.22, 0.82, 0, 1);
  shape.bezierCurveTo(0.22, 0.82, 0.49, 0.45, 0, 0);
  const blade = mesh(
    joint,
    new T.ShapeGeometry(shape, 14),
    new T.MeshStandardMaterial({ color, side: T.DoubleSide }),
  );
  const positions = blade.geometry.attributes.position;
  for (let i = 0; i < positions.count; i++)
    positions.setZ(i, 0.18 * sin(PI * positions.getY(i)) - 0.35 * Math.abs(positions.getX(i)));
  blade.geometry.computeVertexNormals();
  path(
    joint,
    "#b6df68",
    [
      [0, 0, 0],
      [0, 0.5, 0.18],
      [0, 0.97, 0.02],
    ],
    0.012,
  );
  for (let side of [-1, 1])
    for (let j = 1; j <= 3; j++) {
      const h = j * 0.18;
      path(
        joint,
        "#96cc56",
        [
          [0, h, 0.18 * sin(PI * h)],
          [side * 0.16, h + 0.15, 0.18 * sin(PI * (h + 0.15)) - 0.053],
        ],
        0.006,
      );
    }
  return joint;
}
export function garden(stage: Stage, dusk = false) {
  const { world, random } = stage;
  sky(stage, dusk ? "#283067" : "#186463", dusk ? "#ff9e55" : "#f8e5a8");
  glow(world, "#ffce77", dusk ? 4 : -4, 2, -6, 8);
  for (let i = 0; i < 42; i++) {
    const x = (random() - 0.5) * 19,
      y = random() * 8 - 4;
    glow(
      world,
      i % 2 ? "#ffd870" : "#bcfab8",
      x,
      y,
      -5 - random() * 3,
      0.3 + random() * 1.4,
      0.05 + random() * 0.16,
    );
  }
  for (let side of [-1, 1])
    for (let i = 0; i < 9; i++) {
      const blade = leaf(
        world,
        side * (3.3 + random() * 3),
        -3.4,
        -1 - random() * 3,
        1 + random() * 2.7,
        side * (random() - 0.35),
        dusk ? "#173044" : "#155645",
      );
      blade.rotation.y = cos(i);
    }
}
export function eye(parent: T.Object3D, x: number, y: number, z: number, size: number) {
  oval(parent, "#171522", x, y, z, size);
  oval(parent, "#ffffff", x - 0.23 * size, y + 0.36 * size, z + 0.9 * size, size * 0.22);
}
