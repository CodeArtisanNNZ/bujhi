import { PI, group, block, ring, unlit, sky, cos, sin, look, oval, type Film } from "../studio";
import { earth, moon } from "../space";
export const orbit: Film = (stage) => {
  const { world, camera } = stage;
  sky(stage, "#01061a", "#0c1833", 850);
  const globe = earth(stage, 1.25),
    luna = moon(stage, 0.4),
    satellite = group(world);
  block(satellite, "#ecc46e", 0, 0, 0, 0.36, 0.38, 0.34);
  for (const side of [-1, 1]) {
    block(satellite, "#d2ddde", 0.5 * side, 0, 0, 0.72, 0.052, 0.055);
    for (let i = 0; i < 4; i++)
      for (let j of [-1, 1])
        block(
          satellite,
          "#315aa4",
          side * (0.32 + i * 0.175),
          j * 0.095,
          0,
          0.157,
          0.17,
          0.045,
          0.012,
        );
  }
  oval(satellite, "#eeeefc", 0, 0.225, 0, 0.21, 0.06, 0.22).rotation.z = 0.44;
  const tracks = [2.18, 3.42].map((r, i) => {
    const track = ring(world, unlit(i ? "#ffdaa2" : "#7aebff", 0.4), 0, 0, 0, r, 0.009);
    track.rotation.x = i ? 1.1 : 0.76;
    track.rotation.y = i ? 0.24 : -0.28;
    return track;
  });
  return (t) => {
    look(camera, t, 10.9, 1.22);
    globe.rotation.y = -2.64 + t * 1.3;
    luna.rotation.y = t;
    [satellite, luna].forEach((body, i) => {
      const angle = (i ? PI : 0) + t * PI * (i ? 2 : 4);
      const radius = i ? 3.42 : 2.18;
      body.position.set(radius * cos(angle), radius * sin(angle), 0).applyEuler(tracks[i].rotation);
    });
    satellite.rotation.z = t * PI * 2;
  };
};
