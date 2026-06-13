const choices = ["Rock", "Paper", "Scissors"];

const playerDisplay = document.getElementById("player_display");
const computerDisplay = document.getElementById("Computer_display");
const resultDisplay = document.getElementById("result");
const playerScoreDisplay = document.getElementById("PlayerScoreDisplay");
const computerScoreDisplay = document.getElementById("ComputerScoreDisplay");
const totalAttempt = document.getElementById("totalattempt");

let playerScore = 0;
let computerScore = 0;
let attempt = 0;

function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE";
    } else {
        switch (playerChoice) {
            case "Rock":
                result = (computerChoice === "Scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "Paper":
                result = (computerChoice === "Rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "Scissors":
                result = (computerChoice === "Paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;
    resultDisplay.classList.remove("greenText", "redText");

    switch (result) {
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            playerScore++;
            break;
        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            computerScore++;
            break;
    }

    attempt++;
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    totalAttempt.textContent = attempt;

    if (attempt ==11) {
        if(playerScore===computerScore){
            alert("IT'S A TIE")
        }
        else if(playerScore>computerScore){
            alert("YOU WIN!")
        }
        else{
            alert("YOU LOSE!")
        }
        resetGame();
    }
}

function resetGame() { 
    playerScore = 0; 
    computerScore = 0; 
    attempt = 0;
     playerScoreDisplay.textContent = playerScore; 
     computerScoreDisplay.textContent = computerScore;
      totalAttempt.textContent = attempt; 
      playerDisplay.textContent = "Player:";
    computerDisplay.textContent = "Computer:";
     resultDisplay.textContent = ""; 
     resultDisplay.classList.remove("greenText", "redText");
}
