// The Spaces block sizes itself to its floors until you drag its divider; from then on it keeps your height.
// `have` is the block's height now, `seen` what it was at the last render, `applied` what this mod last asked for.
export function spacesHeight({ have, seen, applied, pinned, fit }) {
  const dragged = seen !== undefined && have !== undefined && have !== seen && have !== applied;
  const pin = dragged ? have : pinned;
  return { pin, want: pin ?? fit };
}
