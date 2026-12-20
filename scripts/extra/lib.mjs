import fs from 'node:fs';

export function q(prompt, correct, wrong, explanation, wrongExp) {
  const texts = [correct, ...wrong];
  return {
    prompt,
    options: texts.map((text, i) => ({ key: 'ABCD'[i], text })),
    correctKey: 'A',
    explanation,
    optionExplanations: { B: wrongExp[0], C: wrongExp[1], D: wrongExp[2] },
  };
}

export function writeShard(relPath, list) {
  fs.writeFileSync(new URL(`../../data/${relPath}`, import.meta.url), `${JSON.stringify(list, null, 2)}\n`);
  console.log(relPath, list.length);
}
