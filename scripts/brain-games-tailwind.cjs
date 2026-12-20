// Optional generator for the checked-in, scoped prototype utilities.
// The live app has no Tailwind runtime or build-time dependency.
const path = require("node:path");
module.exports = {
  content: [path.resolve(__dirname, "../app/brain-games/prototypes/*.tsx")],
  important: ".bujhi-prototypes",
  corePlugins: { preflight: false },
};
