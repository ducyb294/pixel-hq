const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

async function run() {
  const src = fs.readFileSync(path.resolve(__dirname, "../mods/company-spaces/height.js"), "utf8");
  const { spacesHeight } = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));

  // The mod's own resize is not a drag, before or after the app applies it.
  assert.deepStrictEqual(spacesHeight({ have: 104, seen: 104, applied: 250, fit: 250 }), { pin: undefined, want: 250 });
  assert.deepStrictEqual(spacesHeight({ have: 250, seen: 104, applied: 250, fit: 250 }), { pin: undefined, want: 250 });
  // A dragged height stays when the number of spaces changes.
  assert.deepStrictEqual(spacesHeight({ have: 120, seen: 250, applied: 250, fit: 318 }), { pin: 120, want: 120 });
  assert.deepStrictEqual(spacesHeight({ have: 120, seen: 120, applied: 120, pinned: 120, fit: 380 }), { pin: 120, want: 120 });
  console.log("PASS: a dragged Spaces height is not overridden");
}

run().catch((e) => { console.error(e); process.exit(1); });
