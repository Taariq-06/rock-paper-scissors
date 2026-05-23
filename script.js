const getComputerChoice = () => {
  const num = Math.floor(Math.random() * (4 - 1) + 1);
  let choice = "";
  if (num === 1) {
    choice = "Rock";
    console.log("Computer: Rock");
  } else if (num === 2) {
    choice = "Paper";
    console.log("Computer: Paper");
  } else {
    choice = "Scissors";
    console.log("Computer: Scissors");
  }
  return choice;
};
const getHumanChoice = (getChoice) => {
  let choice;
  if (getChoice === 1) {
    choice = "Rock";
    console.log("Computer: Rock");
  } else if (getChoice === 2) {
    choice = "Paper";
    console.log("Computer: Paper");
  } else {
    choice = "Scissors";
    console.log("Computer: Scissors");
  }
  return choice;
};
const playGame = () => {
  let humanScore = 0;
  let computerScore = 0;
  const playRound = (humanChoice, computerChoice) => {
    if (humanChoice === computerChoice) {
      return `
        STALEMATE!
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        `;
    }
    if (humanChoice === "Paper" && computerChoice === "Rock") {
      humanScore++;
      return `
        Paper beats Rock! You Win!
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        `;
    } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
      humanScore++;
      return `
        Rock beats Scissors! You Win!
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        `;
    } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
      humanScore++;
      return `
        Scissors beats Paper! You Win!
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        `;
    } else {
      computerScore++;
      return `
        OH NO! It's ${
          computerChoice === "Paper"
            ? "Paper"
            : computerChoice === "Rock"
              ? "Rock"
              : "Scissors"
        }! You Lost!
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        `;
    }
  };
  for (let i = 0; i < 5; i++) {
    console.log(playRound(getHumanChoice(), getComputerChoice()));
  }
};

const selection = document.querySelector(".selection");
const title = document.querySelector(".title");
const instruction = document.querySelector(".instruction");

selection.addEventListener("click", () => {
  title.textContent = "GAME ON!";
  instruction.textContent = "Round 1";

  const outerDiv = document.createElement("div");
  outerDiv.classList.add("play-area");

  const innerDiv1 = document.createElement("div");
  innerDiv1.classList.add("your-area");
  const firstInnerH1 = document.createElement("h1");
  firstInnerH1.classList.add("you-tag");
  const firstInnerP1 = document.createElement("p");
  firstInnerP1.classList.add("choice");
  innerDiv1.appendChild(firstInnerH1);
  innerDiv1.appendChild(firstInnerP1)

  const innerDiv2 = document.createElement("div");
  innerDiv2.classList.add("computer-area");
  const secondInnerH1 = document.createElement("h1");
  secondInnerH1.classList.add("computer-tag");
  const secondInnerP1 = document.createElement("p");
  secondInnerP1.classList.add("choice");
});
