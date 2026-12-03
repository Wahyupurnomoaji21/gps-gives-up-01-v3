// Where the GPS Finally Gives Up — v3.
//
// The device stops being a navigator and becomes a toll collector. Every
// U-turn the driver makes is billed at ten dollars, the device kept the
// receipt, and the threat is the one thing only a GPS can carry out: it
// owns the route, so non-payment means every road ahead runs through a
// toll booth. The joke is an invoice, not a resignation — the device is
// still on the job, it has simply started charging for the driver's
// mistakes, in the same flat voice it used for "turn left in 200 metres".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The invoice. Thirty-four U-turns at ten dollars each is three hundred
// and forty dollars, and the arithmetic is printed in the line itself so
// the driver can check the bill. The menace lands in the second half:
// the GPS controls every road ahead, and the toll booths are its
// enforcement arm.
const LINE =
  "Every U-turn is $10, and you've made 34. That's $340 — pay up, or I'm routing you through every toll booth in the state.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const PRICE_PER_UTURN = 10;

// One guard per rule the line has to satisfy. A guard returns nothing
// when the line passes and throws a plain sentence when it does not, so
// the first broken rule is the whole error message.
type Guard = (line: string) => void;

const lengthGuard: Guard = (line) => {
  // Count code points, so the em dash counts once, not twice.
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${size}`);
  }
};

const singleLineGuard: Guard = (line) => {
  if (/[\r\n]/.test(line) || line.trim() === "") {
    throw new Error("line must be exactly one non-blank line");
  }
};

const endingGuard: Guard = (line) => {
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with a sentence terminator");
  }
};

const voiceGuard: Guard = (line) => {
  // The device speaks for itself, in the first person, and it issues the
  // threat itself — "I'm routing you" — instead of describing a device.
  if (!/\bI('| a)?m\b/.test(line)) {
    throw new Error("line must be spoken by the GPS in the first person");
  }
};

const invoiceGuard: Guard = (line) => {
  // The bill has to add up: the U-turn count times the price per U-turn
  // must equal the total the line demands, or the joke is a lie the
  // driver could spot. Parse both numbers out of the line itself.
  const turns = line.match(/made (\d+)/);
  const total = line.match(/\$(\d+)/g);
  if (turns === null || total === null || total.length < 2) {
    throw new Error("line must state a U-turn count and a dollar total");
  }
  const count = Number(turns[1]);
  const billed = Number(total[1].slice(1));
  const unitPrice = Number(total[0].slice(1));
  if (unitPrice !== PRICE_PER_UTURN) {
    throw new Error(
      `line must price each U-turn at $${PRICE_PER_UTURN}, got $${unitPrice}`,
    );
  }
  if (count * PRICE_PER_UTURN !== billed) {
    throw new Error(
      `invoice does not add up: ${count} U-turns at $${PRICE_PER_UTURN} is $${count * PRICE_PER_UTURN}, not $${billed}`,
    );
  }
};

const tollGuard: Guard = (line) => {
  // The toll angle is the whole joke: a per-U-turn price, a count, and a
  // conditional threat that uses the route itself as leverage.
  if (!/\$\d+/.test(line) || !/U-turn/i.test(line) || !/\bor\b/i.test(line)) {
    throw new Error("line must price the U-turns and threaten with the route");
  }
};

const freshAngleGuard: Guard = (line) => {
  // v1 already spent the frozen-ETA confession and v2 already spent the
  // resignation, so this line must contain neither. No destination, no
  // minutes, no quitting, no career change — the device stays on the job
  // and charges for it instead.
  if (/\bdestination\b|\bETA\b|\bminutes?\b|\bI quit\b|\btoaster\b|\bretrain/i.test(line)) {
    throw new Error("line must not reuse the v1 ETA angle or the v2 resignation angle");
  }
};

const GUARDS: Guard[] = [
  lengthGuard,
  singleLineGuard,
  endingGuard,
  voiceGuard,
  invoiceGuard,
  tollGuard,
  freshAngleGuard,
];

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  for (const guard of GUARDS) {
    guard(LINE);
  }
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the line after writing");
  }
  console.log(`wrote ${[...LINE].length} characters to ${target}`);
}

main();
