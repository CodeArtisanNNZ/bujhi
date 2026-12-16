import { T, group, oval, block, path, ramp, glow, sin, grains, look, type Film } from "../studio";
import { garden, leaf } from "../nature";
function shoot(parent: T.Group, side: number) {
  const stalk = group(parent);
  path(
    stalk,
    "#96cb48",
    [
      [0, 0, 0],
      [0.16 * side, 0.8, 0],
      [0, 1.5, 0],
    ],
    0.068,
  );
  const blades = [
    leaf(stalk, 0, 1.5, 0, 0.98, 0.99),
    leaf(stalk, 0, 1.5, 0, 1, -1.06),
    leaf(stalk, 0.13 * side, 0.83, 0.04, 0.67, -side * 1.3),
  ];
  return (growth: number) => {
    stalk.scale.y = 0.002 + growth;
    blades.forEach((blade) => blade.scale.setScalar(0.01 + growth * growth * 0.92));
  };
}
export const growth: Film = (stage) => {
  const { world, camera, random } = stage;
  garden(stage);
  block(world, "#563325", 0, -2.03, -0.55, 11, 2.1, 1.55, 0.18);
  const soil = grains(world, "#946244", 370, 0.062);
  soil((p) => {
    p.position.set(random() * 10 - 5, -1.06 - random() * 1.95, 0.24);
    p.scale.setScalar(0.38 + random());
  });
  const plants = [-1, 1].map((side) => {
    const potato = side === -1,
      node = group(world, side * 1.7, -0.96, 0.52);
    if (potato) {
      oval(node, "#cb8c4e", 0, 0.08, 0, 0.92, 0.52, 0.52);
      for (let i = 0; i < 15; i++)
        oval(
          node,
          "#92512c",
          random() * 1.3 - 0.65,
          random() * 0.45 - 0.12,
          0.445,
          0.045,
          0.026,
          0.061,
        );
    } else
      for (let half of [-1, 1])
        oval(node, "#ae593c", half * 0.135, 0.12, 0, 0.21, 0.31, 0.24).rotation.z = half * 0.28;
    const roots = group(node, 0, 0, 0.08);
    for (let i = -2; i <= 2; i++)
      path(
        roots,
        "#f6db96",
        [
          [0, 0, 0],
          [0.19 * i, -0.61, 0.02],
          [i * 0.26 + 0.08, -0.98, 0],
          [0.37 * i, -1.64 + 0.14 * Math.abs(i), 0],
        ],
        0.026,
      );
    const grow = shoot(group(node, 0, potato ? 0.53 : 0.28, 0), side);
    return { grow, roots, potato };
  });
  return (t) => {
    look(camera, t, 10.4, 0.4);
    for (const { grow, roots, potato } of plants) {
      roots.scale.y = 0.02 + ramp(t, potato ? 0.32 : 0.04, 0.8);
      grow(ramp(t, potato ? 0.06 : 0.25, 0.95));
    }
  };
};
export const lightResponse: Film = (stage) => {
  const { world, camera } = stage;
  garden(stage);
  glow(world, "#fff7a2", 2.94, 1.83, 0.35, 3.1, 0.84);
  oval(world, "#fff7bd", 2.94, 1.83, 0, 0.33);
  block(world, "#af5836", -0.65, -1.95, 0, 1.77, 1.3, 1.5, 0.22);
  block(world, "#eb8654", -0.65, -1.35, 0, 2.05, 0.32, 1.73, 0.11);
  let node = group(world, -0.65, -1.25, 0);
  const joints = Array.from({ length: 18 }, (_, i) => {
    node = group(node, 0, i ? 0.15 : 0, 0);
    oval(node, "#70ac38", 0, 0.075, 0, 0.066, 0.14, 0.066);
    if ([4, 8, 12, 16, 17].includes(i))
      leaf(node, 0, 0, 0, i > 15 ? 0.79 : 1.12, i % 8 === 0 ? 1.22 : -1.12);
    return node;
  });
  return (t) => {
    look(camera, t, 10.7, 0.75);
    joints.forEach((joint, i) => {
      joint.rotation.z = -(i > 5 ? 0.081 : 0.009) * ramp(t, 0.12, 0.86);
      joint.rotation.x = 0.004 * sin(t * 9 + i * 0.5);
    });
  };
};
