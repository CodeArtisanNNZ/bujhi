# Class 8 English

Start in `../EnglishStudio.tsx` for lesson selection and URL handling. `LessonActivities.tsx` sets the order of the activities and coordinates review readiness.

- Edit a lesson in `reading/<topic>.ts`. Each object includes its image, reading prompt, journal task and puzzle sentence. Keep the practice script separate from the textbook PDF.
- The order in `reading/index.ts` follows the chapter URLs. Lesson links use one-based positions within a unit.
- Add WebP files under `public/english-scenes/` and update the corresponding `mission.src` and `mission.alt`. Use an unused filename to avoid stale cached images.
- Grammar content lives in `grammar.ts`. Only grammar uses the external photo cache.
- Journal keys use the lesson title. Review keys use book, chapter and position. Migrate existing keys when renaming or reordering lessons to preserve progress.

Run `npm run build`. Check a lesson link with `?lesson=2`, reload a journal entry, try an incorrect puzzle word and complete the sentence. Check that Grammar still opens without reading missions.
