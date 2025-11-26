export function cast(howMany = 6): number[] {
  const die: number[] = [];
  for (let i = 0; i < howMany; i++) {
    die.push(1 + Math.floor(Math.random() * 6));
  }
  return die.sort();
}
