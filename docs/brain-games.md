# Brain Games prototypes

The **Mind playground** in Student Home and the main navigation link to
`/brain-games`. The four playable prototypes use local React state and are
available without a login. They do not record student results, use a backend,
or add new external runtimes.

- **Circuit Master**: close a series loop, use a switch, and check that both lamps share the same loop.
- **Time Traveller**: order space milestones in three short NASA-sourced missions.
- **Survive the Island**: a fictional four-turn resource puzzle, not real survival advice.
- **Code the Bujhi**: queue, step and run a short sequence of grid commands. No code evaluation.

Regenerate the scoped utility CSS if the game components' class names change:

```sh
printf '@tailwind utilities;\n' > /tmp/bujhi-game-utilities.css
npm exec --yes --package=tailwindcss@3.4.17 -- tailwindcss -c scripts/brain-games-tailwind.cjs -i /tmp/bujhi-game-utilities.css -o app/brain-games/prototype-utilities.css --minify
```
