import {
  T,
  cos,
  sin,
  PI,
  block,
  group,
  oval,
  ring,
  sky,
  glow,
  look,
  ramp,
  texture,
  shadow,
  type Film,
} from "../studio";
export const change: Film = (stage) => {
  const { world, camera, random } = stage;
  sky(stage, "#10213d", "#657e84");
  glow(world, "#6beaff", -2, 1, -2, 6, 0.5);
  const rust = texture(256, 256, (ctx) => {
    ctx.fillStyle = "#983816";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 13000; i++) {
      ctx.fillStyle = random() > 0.5 ? "#45170d88" : "#ffa14d80";
      ctx.fillRect(random() * 256, random() * 256, random() * 5, random() * 5);
    }
  });
  const metal = new T.MeshStandardMaterial({ color: "#8d98a8", metalness: 0.5, roughness: 0.3 });
  const patina = new T.MeshStandardMaterial({ map: rust, bumpMap: rust, bumpScale: 0.04 });
  const ice = block(
    world,
    new T.MeshPhysicalMaterial({
      color: "#97eeff",
      transparent: true,
      opacity: 0.76,
      clearcoat: 0.95,
      roughness: 0.11,
    }),
    -1.83,
    0,
    0,
    1.72,
    1.72,
    1.72,
    0.2,
  );
  ice.rotation.y = 0.45;
  for (let i = 0; i < 35; i++)
    oval(
      ice,
      "#defcff",
      random() * 1.4 - 0.7,
      random() * 1.4 - 0.7,
      random() * 1.4 - 0.7,
      random() * 0.048,
    );
  const pool = oval(world, "#53c5dd", -1.83, -1.09, 0, 1, 0.1, 1);
  const iron = group(world, 1.82, 0.09, 0);
  const layers = [metal, patina].map((material, i) => {
    const wheel = group(iron);
    const rim = ring(wheel, material, 0, 0, 0, 0.86, 0.22 + i * 0.005);
    for (let j = 0; j < 14; j++) {
      const angle = (j * PI) / 7;
      block(
        wheel,
        material,
        1.09 * cos(angle),
        1.09 * sin(angle),
        0,
        0.34,
        0.28,
        0.36,
        0.032,
      ).rotation.z = angle;
    }
    wheel.scale.setScalar(1 + i * 0.008);
    return { wheel, rim };
  });
  for (const x of [-1.83, 1.82]) {
    block(world, "#26374d", x, -1.37, 0, 3.35, 0.45, 3.2, 0.14);
    shadow(world, x, -1.13, 0, 3);
  }
  return (t) => {
    look(camera, t, 10.34, 2.58);
    const melt = ramp(t, 0.08, 0.87);
    ice.scale.setScalar(1 - 0.998 * melt);
    ice.position.y = -1.1 + 0.86 * ice.scale.y;
    pool.scale.set(1.47 * melt, 0.088, 1.4 * melt);
    iron.rotation.y = -0.43 + 0.86 * t;
    const progress = ramp(t, 0.18, 0.95);
    const { wheel, rim } = layers[1];
    wheel.visible = progress > 0;
    rim.geometry.setDrawRange(0, Math.floor(progress * 80) * 48);
    wheel.children.slice(1).forEach((tooth, i) => (tooth.visible = i < progress * 14));
  };
};
