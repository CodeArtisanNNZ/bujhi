import {
  T,
  block,
  mesh,
  ring,
  glass,
  PI,
  sky,
  look,
  ramp,
  shadow,
  glow,
  type Film,
} from "../studio";
export const indicator: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#10152f", "#376278");
  glow(world, "#6894bd", 0, 0, -2, 8);
  const cups = [-1, 0, 1].map((index) => {
    const x = index * 2.32;
    mesh(
      world,
      new T.CylinderGeometry(0.82, 0.74, 2.25, 48, 1, true),
      glass("#cceef4", 0.22),
      x,
      -0.47,
      0,
    );
    mesh(
      world,
      new T.CylinderGeometry(0.786, 0.726, 1.39, 48),
      glass(["#ffc454", "#8ceeff", "#c697f1"][index + 1], 0.59),
      x,
      -0.875,
      0,
    );
    for (let h of [0.665, -1.59])
      ring(world, glass("#d1f5ff", 0.9), x, h, 0, h > 0 ? 0.82 : 0.74, 0.036).rotation.x = PI / 2;
    for (let j = 0; j < 6; j++)
      block(world, "#e1f7ff", x - 0.48, -1.31 + j * 0.3, 0.58, j % 2 ? 0.14 : 0.21, 0.018, 0.035);
    shadow(world, x, -1.625, 0, 2.85);
    return [-1, 1].map((side) => {
      const color = side === -1 ? "#ff354f" : "#2254ff";
      const strip = block(world, color, x + side * 0.195, 1.53, 0, 0.292, 1.59, 0.065, 0.018);
      const tip = block(
        strip,
        index === 0 ? color : index < 0 ? "#ff354f" : "#2254ff",
        0,
        -0.8,
        0,
        0.3,
        1,
        0.074,
        0.015,
      );
      return { strip, tip };
    });
  });
  return (t) => {
    look(camera, t, 10.8, 1.28);
    const dip = ramp(t, 0.11, 0.45) - ramp(t, 0.61, 0.91);
    for (const { strip, tip } of cups.flat()) {
      strip.position.y = 1.5 - dip * 1.78;
      const wet = 0.87 * ramp(t, 0.32, 0.47);
      tip.visible = wet > 0;
      tip.position.y = -0.795 + wet / 2;
      tip.scale.y = wet;
    }
  };
};
