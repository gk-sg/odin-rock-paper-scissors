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

let results = document.querySelector("#content");

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let para = document.createElement("p");
    para.setAttribute("class", "notification");
    if (humanChoice == "rock") {
        switch (computerChoice) {
            case "rock":
                para.textContent = `You chose rock. The computer chose rock. It's a tie! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "scissors":
                humanScore++;
                para.textContent = `You chose rock. The computer chose scissors. You win! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "paper":
                computerScore++;
                para.textContent = `You chose rock. The computer chose paper. You lose! Current score is ${humanScore} to ${computerScore}.`;
                break;
        } 
    } else if (humanChoice == "paper") {
        switch (computerChoice) {
            case "rock":
                humanScore++;
                para.textContent = `You chose paper. The computer chose rock. You win! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "scissors":
                computerScore++;
                para.textContent = `You chose paper. The computer chose scissors. You lose! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "paper":
                para.textContent = `You chose paper. The computer chose paper. It's a tie! Current score is ${humanScore} to ${computerScore}.`;
                break;
        } 
    } else if (humanChoice == "scissors") {
        switch (computerChoice) {
            case "rock":
                computerScore++;
                para.textContent = `You chose scissors. The computer chose rock. You lose! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "scissors":
                para.textContent = `You chose scissors. The computer chose scissors. It's a tie! Current score is ${humanScore} to ${computerScore}.`;
                break;
            case "paper":
                humanScore++;
                para.textContent = `You chose scissors. The computer chose paper. You win! Current score is ${humanScore} to ${computerScore}.`;
                break;
        } 
    }

    if (humanScore === 5) {
        para.textContent = para.textContent + " YOU WON!";
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore === 5) {
        para.textContent = para.textContent + " THE COMPUTER WON!";
        humanScore = 0;
        computerScore = 0;
    }

    if (results.firstChild === para) {
        results.appendChild(para); 
    } else {
        results.after(para);
    }

}

const buttonRock = document.querySelector("#rock");
const buttonPaper = document.querySelector("#paper");
const buttonScissors = document.querySelector("#scissors");

buttonRock.addEventListener("click", function() {
    playRound("rock", getComputerChoice());
});

buttonPaper.addEventListener("click", function() {
    playRound("paper", getComputerChoice());
});

buttonScissors.addEventListener("click", function() {
    playRound("scissors", getComputerChoice());
});