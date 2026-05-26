const selection = document.querySelector(".selection");
const title = document.querySelector(".title");
const instruction = document.querySelector(".instruction");
let humanScore = 0;
let computerScore = 0;
let round = 0;
let isClicked = false;

const getComputerChoice = () => {
  const num = Math.floor(Math.random() * (4 - 1) + 1);
  let choice = "";
  if (num === 1) {
    choice = "Rock";
  } else if (num === 2) {
    choice = "Paper";
  } else {
    choice = "Scissors";
  }
  return choice;
};
const getHumanChoice = (getChoice) => {
  let choice;
  if (getChoice === 1) {
    choice = "Rock";
  } else if (getChoice === 2) {
    choice = "Paper";
  } else {
    choice = "Scissors";
  }
  return choice;
};
const createPlayArea = () => {
  const outerDiv = document.createElement("div");
  outerDiv.classList.add("play-area");

  const innerDiv1 = document.createElement("div");
  innerDiv1.classList.add("your-area");
  const firstInnerH1 = document.createElement("h1");
  firstInnerH1.textContent = "You:";
  firstInnerH1.classList.add("you-tag");
  const firstInnerP = document.createElement("p");
  firstInnerP.classList.add("choice");
  innerDiv1.appendChild(firstInnerH1);
  innerDiv1.appendChild(firstInnerP);

  const timer = document.createElement("div");
  timer.classList.add("timer");
  const counter = document.createElement("h1");
  timer.appendChild(counter);

  const innerDiv2 = document.createElement("div");
  innerDiv2.classList.add("computer-area");
  const secondInnerH1 = document.createElement("h1");
  secondInnerH1.textContent = "Computer:";
  secondInnerH1.classList.add("computer-tag");
  const secondInnerP = document.createElement("p");
  secondInnerP.classList.add("choice");
  innerDiv2.appendChild(secondInnerH1);
  innerDiv2.appendChild(secondInnerP);

  outerDiv.appendChild(innerDiv1);
  outerDiv.appendChild(timer);
  outerDiv.appendChild(innerDiv2);

  document.querySelector("header").insertAdjacentElement("afterend", outerDiv);
};
const createScoreboard = () => {
  const outerDiv = document.createElement("div");
  outerDiv.classList.add("scores");

  const innerDiv1 = document.createElement("div");
  innerDiv1.classList.add("your-score");
  const firstInnerH3 = document.createElement("h3");
  firstInnerH3.textContent = "You";
  const firstInnerP = document.createElement("p");
  firstInnerP.textContent = "Score: ";
  const firstSpan = document.createElement("span");
  firstSpan.textContent = 0;
  firstInnerP.appendChild(firstSpan);
  innerDiv1.appendChild(firstInnerH3);
  innerDiv1.appendChild(firstInnerP);

  const innerDiv2 = document.createElement("div");
  innerDiv2.classList.add("computer-score");
  const secondInnerH3 = document.createElement("h3");
  secondInnerH3.textContent = "Computer";
  const secondInnerP = document.createElement("p");
  secondInnerP.textContent = "Score: ";
  const secondSpan = document.createElement("span");
  secondSpan.textContent = 0;
  secondInnerP.appendChild(secondSpan);
  innerDiv2.appendChild(secondInnerH3);
  innerDiv2.appendChild(secondInnerP);

  outerDiv.appendChild(innerDiv1);
  outerDiv.appendChild(innerDiv2);

  selection.insertAdjacentElement("afterend", outerDiv);
};
const endofGame = () => {
  
  title.textContent = "Game Over!";
  selection.remove();
  if (humanScore > computerScore) {
    instruction.textContent = " You've won this battle! Refresh to play again.";
  } else if (humanScore === computerScore) {
    instruction.textContent =
      "DRAW! There will be no champion today. Refresh to play again.";
  } else {
    instruction.textContent = "You've lost this battle. Refresh to play again.";
  }
};
const playRound = (humanChoice, computerChoice) => {
  const humanSelection = document.querySelector(".your-area p");
  const computerSelection = document.querySelector(".computer-area p");
  let userScore = document.querySelector(".your-score p span");
  let opponentScore = document.querySelector(".computer-score p span");
  if (humanChoice === computerChoice) {
    humanSelection.textContent = `${humanChoice}`;
    computerSelection.textContent = `${computerChoice}`;
    userScore.textContent = `${humanScore}`;
    opponentScore.textContent = `${computerScore}`;
    if (round === 5) {
      endofGame();
    } else {
      instruction.textContent = "STALEMATE! Lets go again";
    }
  } else if (humanChoice === "Paper" && computerChoice === "Rock") {
    humanSelection.textContent = `${humanChoice}`;
    computerSelection.textContent = `${computerChoice}`;
    humanScore++;
    userScore.textContent = `${humanScore}`;
    opponentScore.textContent = `${computerScore}`;
    if (round === 5) {
      endofGame();
    } else {
      instruction.textContent = "You Win! Paper beats Rock. Lets go again.";
    }
  } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
    humanSelection.textContent = `${humanChoice}`;
    computerSelection.textContent = `${computerChoice}`;
    humanScore++;
    userScore.textContent = `${humanScore}`;
    opponentScore.textContent = `${computerScore}`;
    if (round === 5) {
      endofGame();
    } else {
      instruction.textContent = "You Win! Rock beats Scissors. Lets go again.";
    }
  } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
    humanSelection.textContent = `${humanChoice}`;
    computerSelection.textContent = `${computerChoice}`;
    humanScore++;
    userScore.textContent = `${humanScore}`;
    opponentScore.textContent = `${computerScore}`;
    if (round === 5) {
      endofGame();
    } else {
      instruction.textContent = "You Win! Scissors beats paper. Lets go again.";
    }
  } else {
    humanSelection.textContent = `${humanChoice}`;
    computerSelection.textContent = `${computerChoice}`;
    computerScore++;
    if (round === 5) {
      endofGame();
    } else {
      instruction.textContent = `Oh No, It's ${
        computerChoice === "Paper"
          ? "Paper"
          : computerChoice === "Rock"
            ? "Rock"
            : "Scissors"
      }! You Lost! Lets go again.`;
      userScore.textContent = `${humanScore}`;
      opponentScore.textContent = `${computerScore}`;
    }
  }
};

selection.addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn")) return;
  let choice;
  if (e.target.classList.contains("rock")) {
    choice = 1;
  } else if (e.target.classList.contains("paper")) {
    choice = 2;
  } else if (e.target.classList.contains("scissors")) {
    choice = 3;
  } else {
    console.log("nothing clicked");
  }
  title.textContent = "GAME ON!";
  round += 1;
  if (round === 5) {
    instruction.textContent = "FINAL ROUND!";
  } else {
    instruction.textContent = `Round ${round}`;
  }

  if (!isClicked) {
    createPlayArea();
    createScoreboard();
    isClicked = true;
  }
  document.querySelector(".computer-area p").textContent = "";
  document.querySelector(".your-area p").textContent = "";
  const buttons = selection.querySelectorAll("li button");
  [...buttons].forEach((button) => {
    button.disabled = true;
    setTimeout(() => (button.disabled = false), 5000);
  });
  let seconds = 3;
  const countdown = setInterval(() => {
    if (seconds <= 0) {
      clearInterval(countdown);
      document.querySelector(".timer h1").textContent = " ";
      playRound(getHumanChoice(choice), getComputerChoice());
    } else {
      document.querySelector(".timer h1").textContent = `${seconds}`;
      seconds -= 1;
    }
  }, 1000);
});
