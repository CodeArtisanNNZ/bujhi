import { T, oval, texture, glass, glow, type Stage } from "./studio";
import land from "./land.json";
export function earth({ world, random }: Stage, radius: number) {
  const surface = texture(1024, 512, (ctx) => {
    ctx.fillStyle = "#074172";
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = "#559971";
    ctx.beginPath();
    for (const polygon of land) {
      ctx.moveTo(polygon[0][0], polygon[0][1]);
      for (const [x, y] of polygon) ctx.lineTo(x, y);
      ctx.closePath();
    }
    const terrain = ctx.createLinearGradient(0, 0, 0, 512);
    ["#f4f9ff", "#377956", "#b8a867", "#37825e", "#ce9959", "#40775e", "#e6faff"].forEach((c, i) =>
      terrain.addColorStop(i / 6, c),
    );
    ctx.fillStyle = terrain;
    ctx.fill("evenodd");
    for (let i = 0; i < 11000; i++) {
      const x = random() * 1024,
        y = random() * 512;
      ctx.fillStyle = random() < 0.5 ? "#ffffff18" : "#07112820";
      ctx.fillRect(x, y, 3, 2);
    }
    for (let i = 0; i < 85; i++) {
      const x = random() * 1024,
        y = random() * 512;
      for (let j = 0; j < 45; j++) {
        ctx.fillStyle = "#ffffff27";
        ctx.beginPath();
        ctx.ellipse(
          x + j * 1.7,
          y + Math.sin(j / 12) * 10 + random() * 8,
          random() * 9,
          random() * 3,
          -0.23,
          0,
          7,
        );
        ctx.fill();
      }
    }
  });
  const planet = oval(
    world,
    new T.MeshStandardMaterial({ map: surface, roughness: 0.8 }),
    0,
    0,
    0,
    radius,
  );
  oval(planet, glass("#41ccff", 0.095), 0, 0, 0, 1.025);
  glow(planet, "#1b80ff", 0, 0, -0.3, 3.8, 0.58);
  return planet;
}
export function moon({ world, random }: Stage, radius: number) {
  const map = texture(512, 256, (ctx) => {
    ctx.fillStyle = "#a6a4ae";
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 1400; i++) {
      const x = random() * 512,
        y = random() * 256,
        r = 0.4 + random() ** 7 * 19;
      for (let side = 0; side < 2; side++) {
        ctx.fillStyle = side ? "#29293a55" : "#f0e8db75";
        ctx.beginPath();
        ctx.arc(x + side * r * 0.15, y + side * r * 0.13, r, 0, 7);
        ctx.fill();
      }
    }
  });
  return oval(
    world,
    new T.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.09 }),
    0,
    0,
    0,
    radius,
  );
}
