import Chalk from "chalk";

export function printScore(score: number) {
  console.log();
  console.log(Chalk.yellowBright("Score:"), score);
  console.log();
}

export function printCast(die: number[], fullhand: number[], score: number) {
  console.log(
    Chalk.yellowBright(">"),
    Chalk.bold.whiteBright(die.join(" ")),
    "  Current hand: ",
    Chalk.cyanBright.bold(`${score} points`),
  );
}

export function printSelect(
  propositions: {
    score: number;
    die: number[];
  }[],
) {
  console.log("What do you want to play?");
  for (let i = 0; i < propositions.length; i++) {
    const prop = propositions[i];
    console.log(
      Chalk.bold.greenBright(i + 1),
      `[${prop.die.join("")}]`,
      Chalk.cyan(`   ${prop.score} points`),
    );
  }
  console.log(Chalk.bold.redBright("0"), " Don't pick any more dice");
}

export function printYourChoice(proposition: { score: number; die: number[] }) {
  console.log(
    "You played",
    `[${Chalk.bold.whiteBright(proposition.die.join(" "))}]`,
    Chalk.cyan(`   ${proposition.score} points`),
  );
}

export function printLosthand() {
  console.log(Chalk.magentaBright("You lost this hand!"));
}
