import {
  T,
  PI,
  sin,
  cos,
  mesh,
  oval,
  ring,
  group,
  block,
  grains,
  shadow,
  sky,
  ramp,
  type Film,
} from "../studio";
import { leaf } from "../nature";
export const meal: Film = (stage) => {
  const { world, camera, random } = stage;
  sky(stage, "#163838", "#479079");
  block(world, "#73432e", 0, -0.5, 0, 17, 0.4, 13);
  for (let i = -5; i <= 5; i++) block(world, "#48291b", 0, -0.295, i * 1.47, 17, 0.015, 0.021);
  shadow(world, 0, -0.29, 0, 9);
  mesh(world, new T.CylinderGeometry(3.08, 2.65, 0.24, 72), "#edead8", 0, -0.12, 0);
  for (const radius of [2.84, 2.94, 3.04])
    ring(world, radius === 2.94 ? "#b38d45" : "#176969", 0, 0.02, 0, radius, 0.023).rotation.x =
      PI / 2;
  oval(world, "#fff1cd", -0.86, 0.19, 0.32, 1.32, 0.59, 1.3);
  const rice = grains(world, "#fff9df", 900, 0.055);
  rice((p) => {
    const a = random() * PI * 2,
      r = random() ** 0.53;
    p.position.set(
      -0.86 + 1.32 * r * cos(a),
      0.22 + 0.58 * Math.sqrt(1 - r * r),
      0.32 + 1.31 * r * sin(a),
    );
    p.scale.set(1.88, 0.7, 0.78);
    p.rotation.y = random() * 6;
  });
  const bowl = group(world, 1.12, 0, -1.04);
  mesh(bowl, new T.CylinderGeometry(0.99, 0.72, 0.56, 48, 1, true), "#246563", 0, 0.285, 0);
  ring(bowl, "#eddcb3", 0, 0.57, 0, 0.98, 0.04).rotation.x = PI / 2;
  oval(bowl, "#e99916", 0, 0.53, 0, 0.94, 0.048, 0.94);
  grains(
    bowl,
    "#ffd356",
    140,
    0.047,
  )((p) => {
    const a = random() * PI * 2,
      r = random() ** 0.5 * 0.89;
    p.position.set(r * cos(a), 0.577, r * sin(a));
    p.scale.set(1, 0.36, 0.9);
  });
  oval(bowl, "#922410", 0.24, 0.62, 0.09, 0.39, 0.059, 0.084).rotation.y = -0.73;
  const greens = group(world, 1.05, 0.16, 1.02);
  for (let i = 0; i < 18; i++) {
    const joint = group(greens);
    joint.rotation.y = i * 2.4;
    leaf(
      joint,
      0,
      random() * 0.22,
      0,
      0.73 + random() * 0.56,
      1.2 + random() * 0.29,
      i % 2 ? "#45822f" : "#6cb932",
    ).rotation.x = 0.63;
  }
  const egg = group(world, -0.61, 0.14, -1.58);
  oval(egg, "#fff7db", 0, 0, 0, 0.78, 0.16, 0.59);
  oval(egg, "#ffac21", 0, 0.138, 0, 0.35, 0.14, 0.35);
  return (t) => {
    camera.position.set(sin(t * 4) * 1.44, 11.6, 5.75 - 2 * t);
    camera.lookAt(0, 0, 0);
    [bowl, greens, egg].forEach((food, i) => {
      food.scale.setScalar(0.001 + ramp(t, 0.15 + i * 0.22, 0.35 + i * 0.22));
    });
  };
};
