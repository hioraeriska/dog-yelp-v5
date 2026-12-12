import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact household detail, seen from the floor: Dave's dawn coffee ritual
// sounds, to the dog on guard, like a small animal being ground alive.
// The dog barks at the noise until it stops, Dave drinks the result, and
// the review closes on the dog's own job title in this house.
const review =
  "★★☆☆☆ Dave grinds a squirrel at 6:17 every morning and calls it coffee. I bark until it stops screaming, then he drinks it. I am the only security here.";

if ([...review].length > 199) {
  throw new Error("review exceeds 199 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
