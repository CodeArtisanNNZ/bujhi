import {
  PI,
  group,
  ring,
  unlit,
  glow,
  oval,
  sky,
  sin,
  cos,
  ramp,
  look,
  type Film,
} from "../studio";
export const atom: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#070924", "#272047", 530);
  glow(world, "#f34b77", 0, 0, -1, 4.1, 0.65);
  const nucleus = group(world);
  for (let i = 0; i < 4; i++)
    oval(
      nucleus,
      i % 2 === 0 ? "#ff4c51" : "#ffc974",
      i < 2 ? -0.28 : 0.28,
      i % 2 ? 0.28 : -0.28,
      i === 0 || i === 3 ? 0.23 : -0.23,
      0.4,
    );
  const shell = ring(world, unlit("#51bff9", 0.6), 0, 0, 0, 2.37, 0.014);
  shell.rotation.x = 0.76;
  shell.rotation.z = 0.6;
  const electrons = [0, 1].map(() => {
    const node = group(world);
    oval(node, unlit("#c4ffff"), 0, 0, 0, 0.138);
    glow(node, "#02deff", 0, 0, 0, 1.24, 1);
    return node;
  });
  return (t) => {
    look(camera, t, 9.3, 0.64);
    nucleus.rotation.y = t * 5;
    electrons.forEach((electron, i) => {
      const angle = PI * (i + 4 * (i ? t : Math.min(t, 0.5)));
      const escape = i ? 0 : ramp(t, 0.5, 0.79);
      electron.position.set(2.37 * cos(angle), 2.37 * sin(angle), 0).applyEuler(shell.rotation);
      electron.position.x += escape * 5;
      electron.position.y += escape * 3;
    });
  };
};
