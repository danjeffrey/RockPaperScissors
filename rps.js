
let humanScore = 0;
let computerScore = 0;

let divOutput = document.querySelector("#output");

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(humanChoice, computerChoice) {
    let para = document.createElement("p");
    let para2 = document.createElement("p");
    if (humanChoice === computerChoice) {
        para.textContent = `It's a tie!   Score: human ${humanScore} - computer ${computerScore}`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        para.textContent = `You win! ${humanChoice} beats ${computerChoice}.   Score: human ${humanScore} - computer ${computerScore}`;
    } else {
        computerScore++;
        para.textContent = `You lose! ${computerChoice} beats ${humanChoice}.   Score: human ${humanScore} - computer ${computerScore}`;
    }
    if ( humanScore > 4 ) {
        para2.textContent = "You win!";
        divOutput.appendChild(para);
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore > 4) {
        para2.textContent = "The computer wins!";
        divOutput.appendChild(para);
        humanScore = 0;
        computerScore = 0;
    }
    divOutput.appendChild(para);
    divOutput.appendChild(para2);
}

document.addEventListener('click', (e) => {
    let para = document.createElement("p");
    let textOfButton = e.srcElement.textContent;
    let humanChoice = "unknown";
    switch (textOfButton) {
        case "Rock":
            para.textContent = "You clicked Rock";
            humanChoice = "rock";
            break;
        case "Paper":
            para.textContent = "You clicked Paper";
            humanChoice = "paper";
            break;
        case "Scissors":
            para.textContent = "You clicked Scissors";
            humanChoice = "scissors";
            break;
    }
    divOutput.appendChild(para);
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
})




// ###### Old Code: #######################################################################
function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        console.log(playRound(humanChoice, computerChoice));
    }
    console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    } else if (humanScore < computerScore) {
        console.log("Sorry! The computer won the game.");
    } else {
        console.log("It's a tie game!");
    }
}

function getHumanChoice() {
    const choice = prompt("Enter rock, paper, or scissors:").toLowerCase();
    if (["rock", "paper", "scissors"].includes(choice)) {
        return choice;
    } else {
        console.log("Invalid choice. Please try again.");
        return getHumanChoice();
    }
}


