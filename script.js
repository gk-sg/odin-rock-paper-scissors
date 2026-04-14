function getComputerChoice() {
    const randomNum = Math.random();
    let choice;
    if (randomNum < 1/3) {
        choice = "rock";
    } else if (randomNum > 1/3 && randomNum < 2/3) {
        choice = "paper";
    } else {
        choice = "scissors";
    } 
    return choice;
}

function getHumanChoice() {
    let hand = prompt("Rock, paper or scissors?");
    return hand;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == "rock") {
        switch (computerChoice) {
            case "rock":
                console.log("Rock vs rock - it's a tie!");
                break;
            case "scissors":
                humanScore++;
                console.log("Rock vs scissors - you win!");
                break;
            case "paper":
                computerScore++;
                console.log("Rock vs paper - you lose!");
                break;
        } 
    } else if (humanChoice == "paper") {
        switch (computerChoice) {
            case "rock":
                humanScore++;
                console.log("Paper vs rock - you win!");
                break;
            case "scissors":
                computerScore++;
                console.log("Paper vs scissors - you lose!");
                break;
            case "paper":
                console.log("Paper vs paper - it's a tie!");
                break;
        } 
    } else if (humanChoice == "scissors") {
        switch (computerChoice) {
            case "rock":
                computerScore++;
                console.log("Scissors vs rock - you lose!");
                break;
            case "scissors":
                console.log("Scissors vs scissors - it's a tie!");
                break;
            case "paper":
                humanScore++;
                console.log("Scissors vs paper - you win!");
                break;
        } 
    } 
}

function playGame() {
    let i = 0;
    while (i < 5) {
        i++;
        playRound(getHumanChoice(), getComputerChoice());
    }
    if (humanScore > computerScore) {
        console.log(`You won the game! The score was ${humanScore} to ${computerScore}`);
    } else if (humanScore == computerScore) {
        console.log(`The game was a tie!`);
    }
    else {
        console.log(`You lost the game. The score was ${humanScore} to ${computerScore}`);
    }
}