// Baccarat Rouge 540: Write the Home Recipe — an original inspired-by home
// formula from the public notes (saffron, jasmine; amberwood, ambergris;
// fir balsam, cedar, sugar cane, ambroxan, oakmoss). Writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "BR540 AT HOME (inspired-by, 10 ml, ~18% oils — meant to glow)",
  "Need (perfume-supply shops): perfumer's alcohol; ambroxan 10%, ethyl maltol 10% (spun sugar), hedione; saffron/jasmine absolutes, fir balsam, Atlas cedarwood, oakmoss absolute; 10 ml amber spray, pipettes.",
  "Blend in drops (~20 = 1 ml), base first: ambroxan 10% 36, ethyl maltol 10% 10, oakmoss 3, fir balsam 5, cedarwood 8. Heart: hedione 20 (amberwood lift), jasmine 6. Top last: saffron 4 — more turns medicinal. Swirl, cap, rest 24 h.",
  "Dilute: top up with alcohol to 10 ml (~8 ml). Macerate 4 weeks dark/cool, shaking daily week one; week one: candy floss/iodine; week four: warm amber sugar. Rest 48 h before wearing. Too sweet: +4 cedar; too thin: +6 ambroxan; re-macerate 1 week.",
  "Wear/store: patch-test inner elbow 24 h. One spray chest, one wrist, never rub. Blooms in heat, clings to fabric days; keep off white silk — oakmoss stains. Alcohol flammable: ventilate, no flames. Store dark, 15–20°C, use within 12 months.",
].join("\n");

// Gate: 1–1000 chars of non-blank UTF-8. Refuse to write a failing text.
// Also guard the brief's required beats so an edit can't silently drop one.
for (const beat of ["saffron", "jasmine", "ambroxan", "Macerate", "patch-test"]) {
  if (!recipe.toLowerCase().includes(beat.toLowerCase())) {
    throw new Error(`recipe is missing required beat: ${beat}`);
  }
}
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`recipe is ${recipe.length} chars; the gate needs 1–1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
console.log(`(${recipe.length} chars)`);
