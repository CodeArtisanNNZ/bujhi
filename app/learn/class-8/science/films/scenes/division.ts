import {
  group,
  oval,
  path,
  ring,
  glow,
  unlit,
  glass,
  ramp,
  sky,
  sin,
  PI,
  look,
  type Film,
} from "../studio";
export const division: Film = (stage) => {
  const { world, random, camera } = stage;
  sky(stage, "#040f2b", "#153764", 220);
  const cells = [-1, 1].map((side) => {
    const cell = group(world);
    oval(cell, glass("#36dbdb", 0.24), 0, 0, 0, 1.53, 1.53, 1.14);
    ring(cell, unlit("#7dfaea", 0.7), 0, 0, 0.01, 1.51, 0.016);
    glow(cell, "#04c5ec", 0, 0, -0.9, 4, 0.46);
    const nucleus = oval(cell, glass("#9270ff", 0.4), 0, 0, 0, 0.84, 0.84, 0.76);
    for (let i = 0; i < 32; i++) {
      const angle = i * 2.4,
        r = 0.92 + random() * 0.48;
      oval(
        cell,
        "#46b6c6",
        r * Math.cos(angle),
        r * sin(angle),
        random() * 0.6 - 0.3,
        0.025 + random() * 0.041,
      );
    }
    const strands = [-1, 1].map((direction) => {
      const chromatid = group(world);
      path(
        chromatid,
        direction < 0 ? "#ffad49" : "#ec5da5",
        [
          [side * 0.18, 0.32, 0],
          [0, 0, 0.04],
          [side * 0.23, -0.33, 0],
        ],
        0.083,
      );
      return { chromatid, direction };
    });
    return { side, cell, nucleus, strands };
  });
  return (t) => {
    look(camera, t, 9, 0.4);
    const split = ramp(t, 0.29, 0.72),
      pinch = ramp(t, 0.42, 0.85),
      rest = ramp(t, 0.74, 0.94);
    for (const { side, cell, nucleus, strands } of cells) {
      cell.position.x = side * (0.015 + 1.89 * pinch);
      cell.scale.set(1 + 0.2 * sin(PI * pinch), 1 - 0.14 * sin(PI * pinch), 1);
      nucleus.visible = t < 0.18 || t > 0.76;
      nucleus.scale.setScalar(0.84 * (1 - ramp(t, 0.03, 0.18) + rest));
      for (const { chromatid, direction } of strands) {
        chromatid.position.set(
          side * (0.04 + 1.86 * split) + direction * 0.23 * rest,
          direction * (0.5 - 0.21 * rest),
          0.29,
        );
        chromatid.rotation.z = direction * rest * 0.65;
      }
    }
  };
};
