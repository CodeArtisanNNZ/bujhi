import { T, PI, sin, cos, sky, glow, block, unlit, glass, mesh, group, type Film } from "../studio";
export const refraction: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#080e28", "#005064");
  block(world, glass("#1cddf5", 0.22), 0, -1.65, -0.6, 12, 3.3, 1.7);
  block(world, unlit("#78f1ff", 0.82), 0, 0, 0.29, 11, 0.019, 0.06);
  for (let i = -10; i < 11; i++)
    block(world, unlit("#c9ebfb", 0.59), 0, i * 0.24, 0.32, 0.012, 0.128, 0.02);
  const junction = glow(world, "#faffe0", 0, 0, 0.45, 1.3);
  const beams = ["#ffdd64", "#a5fff4"].map((color, i) => {
    const arm = group(world, 0, 0, 0.36);
    const streak = block(arm, unlit(color), 0, 0.5, 0, 0.031, 1, 0.03, 0);
    const haze = block(arm, unlit(color, 0.12), 0, 0.5, 0, 0.12, 1, 0.02, 0);
    const pulse = glow(arm, color, 0, 0.5, 0.04, 0.56, 1);
    const arrow = mesh(arm, new T.ConeGeometry(0.086, 0.23, 12), unlit(color), 0, 1, 0);
    arrow.rotation.z = i ? 0 : PI;
    return { arm, pulse, streak, haze, arrow };
  });
  return (t) => {
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);
    const incoming = ((14 + 48 * (0.5 - 0.5 * cos(t * PI * 2))) * PI) / 180;
    const angles = [incoming, Math.asin(sin(incoming) / 1.33)];
    beams.forEach(({ arm, pulse, streak, haze, arrow }, i) => {
      arm.rotation.z = angles[i] + i * PI;
      const length = 2.05 / cos(angles[i]);
      for (const line of [streak, haze]) {
        line.scale.y = length;
        line.position.y = length / 2;
      }
      arrow.position.y = 0.58 * length;
      const phase = (t * 6) % 2;
      pulse.visible = Math.floor(phase) === i;
      pulse.position.y = length * (i ? phase - 1 : 1 - phase);
    });
    junction.material.opacity = 0.59 + 0.3 * cos(t * PI * 12);
  };
};
