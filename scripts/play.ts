import Prompts from "prompts";
import process from "node:process";

import { cast } from "./lib/cast.ts";
import {
  printCast,
  printSelect,
  printScore,
  printYourChoice,
  printLosthand,
} from "./lib/print.ts";
import { computeScores } from "./lib/score.ts";

async function selectProposition(
  propositions: {
    score: number;
    die: number[];
    rest: number[];
  }[],
) {
  printSelect(propositions);
  const response = await Prompts({
    type: "number",
    name: "value",
    message: "What is your choice?",
    validate: (value) =>
      value === Math.floor(value) && value >= 0 && value <= propositions.length,
  });
  if (typeof response.value !== "number") {
    console.log("Game has been cancelled!");
    process.exit(0);
  }

  return propositions[response.value - 1];
}

/**
 * We propose what die to pick to get points.
 * And we loop until there is nothing more to pick,
 * or the user does not want to pick more.
 */
async function pickDie(
  currentScore: number,
  die: number[],
): Promise<{ rest: number; currentScore: number; }> {
  const fullhand = die.slice();
  let firstPick = true
  while (die.length > 0) {
    printCast(die, fullhand, currentScore);
    const propositions = computeScores(die);
    if (propositions.length === 0) {
      if (firstPick) {
        currentScore = 0
        printLosthand()
      }
      break;
    }
    
    firstPick=false
    const prop = await selectProposition(propositions);
    if (!prop) {
      break;
    }

    printYourChoice(prop);
    currentScore += prop.score;
    die.splice(0, die.length, ...prop.rest);
  }
  return {
    rest: die.length > 0 ? die.length : 6,
    currentScore,
  };
}

async function confirmContinue(rest: number) {
  const answer = await Prompts({
    type: "confirm",
    name: "value",
    message: `Do you want to throw the remaining ${rest > 1 ? `${rest} die` : "dice"}?`,
    initial: true,
  });
  return answer.value;
}

async function start() {
  let points = 0;
  while (points < 10000) {
    printScore(points);
    const die = cast();
    let currentScore = 0;
    while (true) {
      const next = await pickDie(currentScore, die);
      currentScore = next.currentScore;
      if (currentScore===0) break
      
      const confirm = await confirmContinue(next.rest);
      if (!confirm) break;

      die.splice(0, die.length, ...cast(next.rest));
    }
    points += currentScore;
  }
}

start();
