import { T, sky, ring, unlit, shadow, block, mesh, look, type Film } from "../studio";
import { earth, moon } from "../space";
export const gravity: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#070e24", "#193354", 510);
  const planets = [earth(stage, 0.58), moon(stage, 0.58)];
  const drops = planets.map((planet, i) => {
    const x = i ? 1.87 : -1.87;
    planet.position.set(x, 1.51, -0.7);
    block(world, i ? "#555467" : "#174461", x, -1.68, 0, 3.1, 0.36, 2, 0.14);
    const color = i ? "#ffbd67" : "#5cfcff";
    ring(world, unlit(color), x, -1.49, 0, 0.79).rotation.x = Math.PI / 2;
    const shade = shadow(world, x, -1.475, 0, 1.6);
    const ball = mesh(
      world,
      new T.IcosahedronGeometry(0.295, 2),
      new T.MeshStandardMaterial({ color: "#ffc54e", metalness: 0.31, roughness: 0.33 }),
      x,
      0.47,
      0,
    );
    for (let tick = 0; tick < 9; tick++)
      block(
        world,
        unlit(color, 0.76),
        x - 0.88,
        0.47 - tick * 0.208,
        0.03,
        tick % 2 ? 0.1 : 0.22,
        0.017,
        0.06,
      );
    return { planet, ball, shade };
  });
  return (t) => {
    look(camera, t, 10.45, 1.36);
    drops.forEach(({ planet, ball, shade }, i) => {
      planet.rotation.y = -2 + t;
      const elapsed = Math.max(0, (t - 0.17) * 3.55);
      const fall = Math.min(1, (elapsed ** 2 * (i ? 1.62 : 9.81)) / 9.81);
      ball.position.y = 0.47 - 1.666 * fall;
      shade.material.opacity = 0.15 + fall * 0.74;
    });
  };
};
