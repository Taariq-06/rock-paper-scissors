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
const getHumanChoice = () => {
  let choice = "";
  const getChoice = prompt("Enter your choice: 1.Rock 2.Paper 3.Scissors");
  switch (getChoice) {
    case "1":
      console.log("You: Rock");
      choice = "Rock";
      break;
    case "2":
      console.log("You: Paper");
      choice = "Paper";
      break;
    case "3":
      console.log("You: Scissors");
      choice = "Scissors";
      break;
    default:
      console.log("Invalid choice");
      break;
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
  for(let i = 0; i < 5; i++) {
    console.log(playRound(getHumanChoice(), getComputerChoice()));
  } 
};
playGame();
