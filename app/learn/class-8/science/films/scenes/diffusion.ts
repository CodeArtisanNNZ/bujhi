import {
  T,
  sky,
  cos,
  sin,
  grains,
  mesh,
  glass,
  ring,
  PI,
  look,
  shadow,
  glow,
  type Film,
} from "../studio";
export const diffusion: Film = (stage) => {
  const { world, camera, random } = stage;
  sky(stage, "#07152e", "#277c91");
  glow(world, "#50d9fd", -2, 1, -3, 7, 0.52);
  const radius = 2.55;
  mesh(world, new T.CylinderGeometry(radius, radius, 3.64, 80), glass("#60dbff", 0.14));
  for (const y of [-1.83, 1.8, 2.09])
    ring(world, glass("#acf4ff", 0.8), 0, y, 0, radius, 0.032).rotation.x = PI / 2;
  mesh(
    world,
    new T.CylinderGeometry(radius, radius, 3.9, 80, 1, true),
    glass("#a5efff", 0.09),
    0,
    0.13,
  );
  shadow(world, 0, -1.89, 0, 8);
  const points = Array.from({ length: 580 }, (_, i) => {
    const angle = random() * 6.28,
      r = Math.sqrt(random()) * 2.34;
    return {
      x: r * cos(angle),
      z: r * sin(angle),
      y: random() * 3.25 - 1.62,
      phase: i * 13.51,
      rate: random() * 0.4 + 0.24,
    };
  });
  const update = grains(world, "#519aff", points.length, 0.068);
  return (t) => {
    look(camera, t, 10.3, 1.75);
    update((pose, i) => {
      const { x, y, z, phase, rate } = points[i],
        spread = 1 - Math.exp(-t * 4.5),
        jitter = 0.12 + sin(t * PI) * 0.19;
      const wave = t * 47 + phase;
      pose.position.set(
        x * (0.1 + 0.9 * spread) + jitter * sin(wave) * cos(wave * rate),
        1.29 * (1 - spread) + y * spread + jitter * cos(wave * 0.78),
        z * (0.11 + 0.89 * spread) + jitter * sin(wave * 0.58),
      );
      pose.scale.setScalar(0.6 + rate * 0.7);
    });
  };
};
