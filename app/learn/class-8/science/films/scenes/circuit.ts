import {
  T,
  block,
  group,
  glow,
  oval,
  path,
  ring,
  sky,
  look,
  ramp,
  unlit,
  type Film,
} from "../studio";
export const circuit: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#071426", "#0b4843");
  const board = group(world);
  board.rotation.x = -0.22;
  block(board, "#124040", 0, 0, -0.44, 7.2, 4.28, 0.3, 0.2);
  for (const x of [-3.3, 3.3])
    for (const y of [-1.88, 1.88]) oval(board, "#9eafb0", x, y, -0.25, 0.093);
  const copper = "#efa454";
  for (const side of [-1, 1]) {
    block(board, copper, side * 2.85, 0, -0.21, 0.081, 3.1, 0.08);
    block(board, copper, side * 1.85, -1.51, -0.21, 2.05, 0.081, 0.08);
  }
  block(board, "#183446", 0, -1.51, -0.13, 1.71, 0.56, 0.53, 0.12);
  block(board, "#ff982e", 0.59, -1.51, -0.1, 0.53, 0.57, 0.54);
  block(board, "#ebfff3", 0.56, -1.51, 0.18, 0.23, 0.042, 0.035);
  block(board, "#ebfff3", 0.56, -1.51, 0.18, 0.042, 0.23, 0.035);
  block(board, "#ebfff3", -0.58, -1.51, 0.17, 0.23, 0.042, 0.035);
  const bulbs = [1.19, -0.42].map((y) => {
    for (const side of [-1, 1]) {
      block(board, copper, side * 1.61, y, -0.21, 2.5, 0.075, 0.077);
      oval(board, copper, side * 2.85, y, -0.17, 0.1);
    }
    oval(board, "#172530", 0, y, -0.08, 0.48, 0.48, 0.19);
    ring(board, "#c39054", 0, y, 0.06, 0.376, 0.052);
    const lamp = group(board, 0, y, 0.22);
    const shell = new T.MeshPhongMaterial({
      color: "#fff3bb",
      transparent: true,
      opacity: 0.46,
      shininess: 90,
    });
    oval(lamp, shell, 0, 0, 0.37, 0.49, 0.49, 0.61);
    const filament = unlit("#ffed9b");
    path(
      lamp,
      filament,
      [
        [-0.2, -0.12, 0.73],
        [-0.09, 0.095, 0.79],
        [0, -0.04, 0.81],
        [0.09, 0.095, 0.79],
        [0.2, -0.12, 0.73],
      ],
      0.026,
    );
    const halo = glow(lamp, "#ffb941", 0, 0, 0.86, 2.55, 0.95);
    const light = new T.PointLight("#ffa431", 4, 3);
    light.position.set(0, 0, 0.74);
    lamp.add(light);
    const dots = Array.from({ length: 10 }, () =>
      oval(board, unlit("#aaffdc"), 0, y, -0.14, 0.058),
    );
    return { lamp, light, filament, dots, halo };
  });
  return (t) => {
    look(camera, t, 10.97, 0.42);
    const lift = ramp(t, 0.22, 0.44) - ramp(t, 0.78, 0.94);
    bulbs.forEach(({ lamp, light, filament, dots, halo }, i) => {
      const active = i === 1 || lift < 0.035;
      lamp.position.z = 0.22 + (i ? 0 : lift * 1.05);
      lamp.position.x = i ? 0 : lift * 1.52;
      light.visible = halo.visible = active;
      filament.color.set(active ? "#fffbbc" : "#634e3f");
      dots.forEach((dot, j) => {
        dot.position.x = 2.82 - 5.64 * ((j / 10 + 2 * t) % 1);
        dot.visible = active && Math.abs(dot.position.x) > 0.46;
      });
    });
  };
};
