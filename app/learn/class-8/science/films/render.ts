import { T, type Film } from "./studio";
import { flight } from "./scenes/flight";
import { division } from "./scenes/division";
import { diffusion } from "./scenes/diffusion";
import { growth } from "./scenes/growth";
import { lightResponse } from "./scenes/growth";
import { atom } from "./scenes/atom";
import { gravity } from "./scenes/gravity";
import { change } from "./scenes/change";
import { circuit } from "./scenes/circuit";
import { indicator } from "./scenes/indicator";
import { refraction } from "./scenes/refraction";
import { orbit } from "./scenes/orbit";
import { meal } from "./scenes/meal";
import { foodWeb } from "./scenes/web";
const films: Film[] = [
  flight,
  division,
  diffusion,
  growth,
  lightResponse,
  atom,
  gravity,
  change,
  circuit,
  indicator,
  refraction,
  orbit,
  meal,
  foodWeb,
];
export function mountFilm(canvas: HTMLCanvasElement, chapter: number) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "default",
  });
  renderer.resetState();
  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 16 / 9, 0.1, 60);
  const key = new T.DirectionalLight("#ffedd3", 2.44);
  key.position.set(-4, 6, 4);
  const rim = new T.DirectionalLight("#9eeaff", 2.15);
  rim.position.set(2, 3, -4);
  world.add(key, rim, new T.HemisphereLight("#fffaff", "#b19ab0", 1.34));
  let seed = chapter;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const frame = films[chapter - 1]({ world, camera, random });
  let width = 0;
  return {
    draw(progress: number, orbit = 0) {
      const pixels = Math.min(
        1280,
        Math.max(480, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2))),
      );
      if (width !== pixels) {
        width = pixels;
        renderer.setSize(width, Math.round((width * 9) / 16), false);
      }
      frame(progress);
      camera.position.applyAxisAngle(new T.Vector3(0, 1, 0), orbit);
      camera.lookAt(0, 0, 0);
      renderer.render(world, camera);
    },
    dispose() {
      const materials = new Set<T.Material>();
      world.traverse((object) => {
        if (object instanceof T.Mesh || object instanceof T.Sprite) {
          object.geometry.dispose();
          materials.add(object.material);
          if (object instanceof T.InstancedMesh) object.dispose();
        }
      });
      materials.forEach((material) => {
        Object.values(material).forEach((value) => {
          if (value instanceof T.Texture) value.dispose();
        });
        material.dispose();
      });
      if (world.background instanceof T.Texture) world.background.dispose();
      renderer.dispose();
    },
  };
}
