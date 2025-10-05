// let rockPaperScissorArray = ["rock","paper","scissors"];
// function getComputedChoice(){
//     let choice= Math.floor(Math.random()*rockPaperScissorArray.length);
//     return rockPaperScissorArray[choice];
// }
// console.log(getComputedChoice());

// function getHumanChoice() {
//     let humanChoice = prompt("enter rock, paper, scissors");
//     return humanChoice;
// }
// console.log(getHumanChoice());

// let humanScore = 0;
// let computerScore = 0;


// function playGround() {
//   const computerChoice = getComputedChoice();
//   const humanChoice = getHumanChoice();

//   console.log(`You chose: ${humanChoice}`);
//   console.log(`Computer chose: ${computerChoice}`);

//   if (humanChoice === computerChoice) {
//     console.log("It's a tie!");
//   } else if (
//     (humanChoice === "rock" && computerChoice === "scissors") ||
//     (humanChoice === "paper" && computerChoice === "rock") ||
//     (humanChoice === "scissors" && computerChoice === "paper")
//   ) {
//     humanScore++;
//     console.log("You win this round!");
//   } else {
//     computerScore++;
//     console.log("Computer wins this round!");
//   }

//   console.log(`Score — You: ${humanScore}, Computer: ${computerScore}`);
//   console.log("----------------------------");
// }

// // Play 5 rounds automatically
// for (let i = 1; i <= 5; i++) {
//   console.log(`Round ${i}`);
//   playGround();
// }

// //  Final result
// if (humanScore > computerScore) {
//   console.log(" You won the game!");
// } else if (computerScore > humanScore) {
//   console.log(" Computer won the game!");
// } else {
//   console.log(" It's an overall tie!");
// }



let humanScore = 0;
let computerScore = 0;

function getComputedChoice() {
  const choices = ["rock", "paper", "scissors"];
  const choice = Math.floor(Math.random() * choices.length);
  return choices[choice];
}

function getHumanChoice() {
  return prompt("Enter rock, paper, or scissors").toLowerCase();
}

function playGround() {
  const computerChoice = getComputedChoice();
  const humanChoice = getHumanChoice();

  console.log(`You chose: ${humanChoice}`);
  console.log(`Computer chose: ${computerChoice}`);

  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log("You win this round!");
  } else {
    computerScore++;
    console.log("Computer wins this round!");
  }

  console.log(`Score — You: ${humanScore}, Computer: ${computerScore}`);
  console.log("----------------------------");
}

// 🔁 Play 5 rounds automatically
for (let i = 1; i <= 5; i++) {
  console.log(`Round ${i}`);
  playGround();
}

// 🏆 Final result
if (humanScore > computerScore) {
  console.log("🎉 You won the game!");
} else if (computerScore > humanScore) {
  console.log("💻 Computer won the game!");
} else {
  console.log("🤝 It's an overall tie!");
}
