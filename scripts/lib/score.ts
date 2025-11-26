export function computeScores(cast: number[]): Array<{
  score: number;
  die: number[];
  rest: number[];
}> {
  const die = cast.slice().sort();
  const scores: Array<{
    score: number;
    die: number[];
    rest: number[];
  }> = [];
  const addScore = (score: number, die: number[], rest: number[]) => {
    die.sort();
    const signature = JSON.stringify(die);
    for (const { die: item } of scores) {
      if (signature === JSON.stringify(item)) return;
    }
    scores.push({ score, die, rest });
  };
  let count = 1;
  let last = 0;
  let index = 0;
  if (die.join("") === "123456") addScore(2000, die, []);
  if (die[0] === die[1] && die[2] === die[3] && die[4] === die[5]) {
    addScore(1500, die, []);
  }
  for (const dice of die) {
    if (dice === 1)
      addScore(100, [1], [...die.slice(0, index), ...die.slice(index + 1)]);
    else if (dice === 5)
      addScore(50, [5], [...die.slice(0, index), ...die.slice(index + 1)]);
    if (dice === last) {
      count++;
      if (count === 3) {
        addScore(
          dice === 1 ? 1000 : dice * 100,
          [dice, dice, dice],
          [...die.slice(0, index - 2), ...die.slice(index + 1)],
        );
        count = 1;
      }
    } else {
      count = 1;
    }
    last = dice;
    index++;
  }
  return scores.sort((a, b) => {
    return b.score - a.score;
  });
}
