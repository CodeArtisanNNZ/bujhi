# Class 8 science films

The regular feed and the cell division feed both render ScienceFilm in guided mode. Each chapter number selects one renderer and a matching pair of Bangla and English captions. The original book-only feed remains separate.

- Create meshes once in a scene factory. Its returned function draws any point from 0 to 1, including backwards seeks.
- Edit lighting and disposal in render.ts. The playback clock, reduced motion and visibility controls are in useFilm.ts.
- For a changed animation, refresh its fallback under public/science-films. The three equal-width frames are ordered start, change, result. Check the seek fractions in ScienceFilm before capturing.
- The globe uses simplified Natural Earth public-domain land outlines via world-atlas land-110m. Coordinates in land.json are equirectangular pixels on a 1024 by 512 texture. Cloud patterns are illustrative.

Check reduced motion, normal playback, seek, view reset, half speed, WebGL fallback and the return to the textbook. Chapter 11 keeps the camera perpendicular to the ray diagram to preserve the displayed angles.
