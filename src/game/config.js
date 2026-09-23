export const defaultRules = Object.freeze({
  availableHints: 3,
  score: Object.freeze({ initial: 1000, mistakePenalty: 20, hintPenalty: 50, completionBonus: 500 }),
});

export function rulesFor(level) {
  const availableHints = level.availableHints ?? defaultRules.availableHints;
  const score = { ...defaultRules.score, ...level.score };
  if (!Number.isInteger(availableHints) || availableHints < 0) throw new Error('Invalid availableHints');
  if (Object.values(score).some(value => !Number.isFinite(value) || value < 0)) throw new Error('Invalid score configuration');
  return { availableHints, score };
}
