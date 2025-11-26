import Chalk from "chalk";
import { computeScores } from "./lib/score";

const PASS = Chalk.bgGreenBright.black("PASS");
const FAIL = Chalk.bgRedBright.black("FAIL");

function testComputeScrore() {
  const cases: Array<
    [number[], Array<{ score: number; die: number[]; rest: number[] }>]
  > = [
    [[1], [{ score: 100, die: [1], rest: [] }]],
    [[1, 1], [{ score: 100, die: [1], rest: [1] }]],
    [[1, 2], [{ score: 100, die: [1], rest: [2] }]],
    [
      [1, 5],
      [
        { score: 100, die: [1], rest: [5] },
        { score: 50, die: [5], rest: [1] },
      ],
    ],
    [
      [1, 1, 1],
      [
        { score: 100, die: [1], rest: [1, 1] },
        { score: 1000, die: [1, 1, 1], rest: [] },
      ],
    ],
    [[5], [{ score: 50, die: [5], rest: [] }]],
    [[5, 5], [{ score: 50, die: [5], rest: [5] }]],
  ];
  for (const [cast, exp] of cases) {
    const useCase = Chalk.cyan(`(${cast.join(",")})`.padEnd(14, " "));
    const got = computeScores(cast);
    try {
      if (exp.length !== got.length) throw new Error();
      for (let i = 0; i < exp.length; i++) {
        const itemGot = got[i];
        const itemExp = exp[i];
        if (JSON.stringify(itemGot) !== JSON.stringify(itemExp)) {
          throw new Error();
        }
      }
      console.log(PASS, useCase);
    } catch {
      console.log(FAIL, useCase);
      console.log(Chalk.bold("Expected:"));
      for (const item of exp) {
        console.log("  ", JSON.stringify(item));
      }
      console.log(Chalk.bold("But got:"));
      for (const item of got) {
        console.log("  ", JSON.stringify(item));
      }
    }
  }
}

testComputeScrore();
