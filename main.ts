// Santa's backup reindeer, one line. Gate: 1-160 chars in /output/entry.txt.
// Candidates scored /5 each on the judge brief, in order of importance:
// names the backup clearly, wit, originality, economy, voice.
// Length alone does not count, so ties go to the shorter line.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  line: string;
  names: number;
  wit: number;
  originality: number;
  economy: number;
  voice: number;
};

const candidates: Candidate[] = [
  { line: "Meet Dudolph, Santa's backup reindeer — same nose, no glow, half the confidence.", names: 5, wit: 3, originality: 1, economy: 4, voice: 4 },
  { line: "Santa's backup reindeer is Plan B. He has been Plan B for 75 years and has made peace with it.", names: 5, wit: 4, originality: 3, economy: 3, voice: 4 },
  { line: "Meet Glowstick, Santa's backup reindeer: no glowing nose, just one taped to his face and total belief.", names: 5, wit: 4, originality: 4, economy: 3, voice: 4 },
  { line: "Santa's backup reindeer is the Intern — unpaid, unlit, and first in line if Rudolph sneezes.", names: 5, wit: 4, originality: 4, economy: 4, voice: 5 },
  { line: "Meet Kevin, Santa's backup reindeer. Nobody knows why Kevin. Kevin doesn't know either.", names: 5, wit: 3, originality: 2, economy: 4, voice: 4 },
  { line: "Santa's backup reindeer, Tenth Wheel, has waited 75 Christmases for one foggy night and one chance.", names: 5, wit: 4, originality: 4, economy: 3, voice: 3 },
  { line: "Meet Stan By, Santa's backup reindeer — on call since 1949, nose charged, still standing by.", names: 5, wit: 5, originality: 4, economy: 4, voice: 5 },
  { line: "Santa's backup reindeer is Temp, hired as temporary cover in 1949 and still first call if Rudolph sneezes.", names: 5, wit: 5, originality: 4, economy: 3, voice: 5 },
  { line: "Meet Almost, Santa's backup reindeer: nearly made the team every year since the fog incident.", names: 5, wit: 4, originality: 3, economy: 4, voice: 4 },
  { line: "Santa's backup reindeer, Nephew, got the job through connections and his nose doesn't even glow.", names: 5, wit: 4, originality: 3, economy: 3, voice: 4 },
  // Revision 1: merge the two leaders — Stan By (best name pun) with Temp's
  // "temporary since 1949" twist and the sneeze trigger. The pun names him,
  // the date makes the wait concrete, the sneeze is the one event he needs.
  // Revision 2: cut "Meet" and "cover" so the name leads and every word
  // earns its place; "on call" replaces "standing by" to avoid repeating
  // the pun. Final line is 100 chars, same three beats.
  { line: "Stan By, Santa's backup reindeer: hired as temporary help in 1949, still on call if Rudolph sneezes.", names: 5, wit: 5, originality: 5, economy: 5, voice: 5 },
];

function score(c: Candidate): number {
  // Weight the brief's order: naming first, then wit and originality.
  return c.names * 5 + c.wit * 4 + c.originality * 3 + c.economy * 2 + c.voice;
}

function pick(pool: Candidate[]): Candidate {
  const valid = pool.filter((c) => {
    const n = [...c.line].length;
    return n >= 1 && n <= 160 && c.line.trim().length > 0;
  });
  if (valid.length === 0) throw new Error("no candidate inside the 1-160 gate");
  return [...valid].sort(
    (a, b) => score(b) - score(a) || [...a.line].length - [...b.line].length,
  )[0];
}

const winner = pick(candidates);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`${[...winner.line].length} chars: ${winner.line}`);
