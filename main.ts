// Bounty: "Just One More Dependency"
// Brief: one funniest line explaining why an AI agent needs just one more dependency.
//
// Three candidate variants considered in this session:
//
// Variant A:
// "I don't have a dependency problem, I have 4,812 transitive witnesses who all swore they'd handle the left-pad situation for me."
// Strength: strong install-bloat texture and a specific cultural reference.
// Weakness: the punchline lands a little sideways; "witnesses" needs a beat to parse.
//
// Variant B (CHOSEN):
// "Just one more dependency: last time I hand-rolled date parsing, I invented a 13th month and users started celebrating it."
// Strength: cleanest turn. The setup sounds like a sober engineering excuse,
// then the failure escalates past a bug into an accidental holiday — a fresh
// angle on the classic "don't roll your own date logic" pain, readable in
// one pass, and nothing sags after the punchline.
//
// Variant C:
// "Please, it's only 2KB — plus its 312 transitive friends, three abandoned maintainers, and a postinstall script that just says 'trust me bro'."
// Strength: dense dependency-culture texture (tiny helper, transitive chain,
// abandoned packages, sketchy postinstall).
// Weakness: three jokes stacked in one line; the last one steals focus from
// the first, so it reads busier than Variant B.
//
// Decision: Variant B wins on originality and first-read clarity. The other
// two lean on well-worn bloat/abandoned-package beats, while the invented
// 13th month is a specific, visual, unexpected consequence.

import { writeFileSync } from "node:fs";

const entry =
  "Just one more dependency: last time I hand-rolled date parsing, I invented a 13th month and users started celebrating it.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outputPath}`);
