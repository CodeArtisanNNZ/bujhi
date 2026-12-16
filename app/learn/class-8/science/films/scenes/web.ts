import { PI, group, oval, path, block, sin, look, ramp, type Film } from "../studio";
import { garden, leaf, eye } from "../nature";
export const foodWeb: Film = (stage) => {
  const { world, camera, random } = stage;
  garden(stage);
  block(world, "#135963", 0, -1.68, 0, 14, 0.38, 7);
  const pad = oval(world, "#56862e", 1.4, -1.31, 0, 1.65, 0.14, 1.54);
  for (let i = 0; i < 20; i++)
    leaf(
      world,
      random() * 10 - 5,
      -1.6,
      -1.7 - random(),
      0.82 + random() * 1.92,
      (random() - 0.5) * 1.1,
      "#6c942e",
    );
  const frog = group(world, 1.35, -1.19, 0);
  oval(frog, "#76ae35", 0, 0.51, 0, 0.79, 0.57, 0.77);
  oval(frog, "#e4cf70", 0, 0.48, 0.38, 0.69, 0.43, 0.49);
  oval(frog, "#86bc34", 0, 0.95, 0.21, 0.88, 0.46, 0.62);
  path(
    frog,
    "#454e23",
    [
      [-0.56, 0.94, 0.67],
      [0, 0.85, 0.82],
      [0.56, 0.94, 0.67],
    ],
    0.016,
  );
  for (const side of [-1, 1]) {
    oval(frog, "#73a832", side * 0.48, 1.24, 0.39, 0.31);
    oval(frog, "#d5bb49", side * 0.49, 1.27, 0.57, 0.21);
    eye(frog, side * 0.49, 1.27, 0.69, 0.126);
    oval(frog, "#548c2a", side * 0.78, 0.28, -0.13, 0.43, 0.3, 0.68);
    path(
      frog,
      "#75a832",
      [
        [side * 0.53, 0.68, 0.48],
        [side * 0.72, 0.3, 0.55],
        [side * 0.56, 0.09, 0.98],
      ],
      0.11,
    );
    for (let i = -1; i <= 1; i++)
      oval(frog, "#b4c74a", side * 0.56 + i * 0.105, 0.065, 1.04, 0.062, 0.046, 0.18).rotation.y =
        i * 0.28;
  }
  const insects = Array.from({ length: 4 }, (_, i) => {
    const body = group(world, -2.8 + (i % 2) * 1.34, -0.75 + Math.floor(i / 2) * 1.39, 0.2);
    leaf(world, body.position.x - 0.1, body.position.y - 0.76, -0.15, 1.25, -0.87);
    oval(body, "#c1d934", 0, 0, 0, 0.48, 0.15, 0.135);
    oval(body, "#779638", -0.12, 0.04, 0.04, 0.45, 0.104, 0.12);
    oval(body, "#bfce3a", 0.35, 0.12, 0, 0.19);
    eye(body, 0.41, 0.16, 0.127, 0.055);
    for (let side of [-1, 1]) {
      path(
        body,
        "#8ea619",
        [
          [0.12, 0, side * 0.11],
          [-0.21, 0.33, side * 0.15],
          [-0.46, -0.22, side * 0.15],
        ],
        0.031,
      );
      path(
        body,
        "#55501f",
        [
          [0.4, 0.21, 0],
          [0.52, 0.37, 0.08 * side],
          [0.66, 0.42 + side * 0.08, 0.14 * side],
        ],
        0.012,
      );
    }
    return body;
  });
  return (t) => {
    look(camera, t, 10.55, 1.19);
    const jump = ramp(t, 0.28, 0.49);
    frog.position.x = 1.35 + jump * 5;
    frog.position.y = -1.19 + 0.036 * sin(28 * t) + 2.52 * sin(PI * jump);
    pad.position.y = -1.31 + 0.05 * sin(24 * t);
    insects.forEach((body, i) => {
      body.scale.setScalar(i === 0 ? 1 : ramp(t, 0.45 + i * 0.09, 0.57 + i * 0.09));
      body.rotation.z = 0.08 * sin(17 * t + i);
    });
  };
};
