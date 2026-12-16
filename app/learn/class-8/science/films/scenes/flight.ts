import { T, PI, cos, sin, group, mesh, oval, path, look, ramp, type Film } from "../studio";
import { garden, eye } from "../nature";

function batWing(parent: T.Group) {
  const wing = group(parent);
  const outline = new T.Shape();
  outline.moveTo(0, 0);
  outline.lineTo(0.55, 0.63);
  outline.quadraticCurveTo(1.15, 0.76, 1.78, 0.42);
  outline.quadraticCurveTo(1.24, 0.4, 1.19, -0.21);
  outline.quadraticCurveTo(0.78, 0.12, 0.6, -0.43);
  outline.quadraticCurveTo(0.27, -0.19, 0, -0.55);
  outline.closePath();
  mesh(
    wing,
    new T.ShapeGeometry(outline),
    new T.MeshStandardMaterial({ color: "#824660", side: T.DoubleSide }),
  );
  for (const [x, y] of [
    [1.78, 0.42],
    [1.19, -0.21],
    [0.6, -0.43],
    [0, -0.55],
  ])
    path(
      wing,
      "#432a40",
      [
        [0, 0, 0.03],
        [0.55, 0.63, 0.04],
        [x, y, 0.04],
      ],
      0.032,
    );
  return wing;
}
function birdWing(parent: T.Group) {
  const wing = group(parent);
  for (let i = 0; i < 13; i++) {
    const feather = oval(
      wing,
      i % 2 ? "#77392a" : "#512a25",
      0.55 + i * 0.052,
      0.24 - i * 0.051,
      -i * 0.025,
      0.9 - i * 0.024,
      0.108,
      0.052,
    );
    feather.rotation.z = 0.48 - i * 0.077;
  }
  oval(wing, "#ab6235", 0.52, 0.05, 0.03, 0.69, 0.26, 0.13);
  for (let i = 0; i < 6; i++)
    oval(wing, "#efc391", 0.38 + i * 0.117, 0.08 - i * 0.049, 0.142, 0.18, 0.044, 0.03).rotation.z =
      -0.4;
  return wing;
}
export const flight: Film = (stage) => {
  garden(stage, true);
  const animals = [true, false].map((bat) => {
    const body = group(stage.world, bat ? -1.94 : 1.94);
    oval(body, bat ? "#4b2a36" : "#d6a374", 0, -0.16, 0, 0.36, 0.54, 0.48);
    oval(body, bat ? "#895046" : "#f1d6b4", 0, -0.19, 0.2, 0.31, 0.45, 0.36);
    oval(body, bat ? "#47303a" : "#8e4a2c", 0, 0.22, 0.35, 0.365, 0.34, 0.37);
    const wings = [-1, 1].map((side) => {
      if (bat) {
        const ear = oval(body, "#643744", side * 0.25, 0.56, 0.29, 0.12, 0.29, 0.09);
        ear.rotation.z = -side * 0.4;
        oval(body, "#b47579", side * 0.26, 0.58, 0.35, 0.069, 0.208, 0.05).rotation.z = -side * 0.4;
      } else oval(body, "#f9e3bf", side * 0.195, 0.18, 0.58, 0.156, 0.13, 0.11);
      eye(body, side * 0.17, 0.27, 0.67, 0.063);
      const wing = bat ? batWing(body) : birdWing(body);
      wing.scale.x = side;
      wing.position.x = side * 0.17;
      return wing;
    });
    if (bat) oval(body, "#271620", 0, 0.145, 0.71, 0.1, 0.062, 0.061);
    else
      mesh(body, new T.ConeGeometry(0.117, 0.31, 10), "#f6ac43", 0, 0.15, 0.8).rotation.x = PI / 2;
    return { body, wings, bat };
  });
  return (t) => {
    look(stage.camera, t, 10.7, 0.4);
    const focus = ramp(t, 0.24, 0.36) - ramp(t, 0.6, 0.72);
    animals.forEach(({ body, wings, bat }) => {
      const beat = t * PI * 2 * (bat ? 16 : 23);
      body.position.y = 0.3 * sin(beat * 0.5) * (1 - focus) + 0.14 * sin(beat);
      body.rotation.y = (bat ? 1 : -1) * (0.24 + 0.18 * sin(6 * t));
      wings.forEach(
        (wing, index) =>
          (wing.rotation.z = (index ? 1 : -1) * (0.1 + 0.46 * cos(beat) * (1 - focus))),
      );
    });
  };
};
