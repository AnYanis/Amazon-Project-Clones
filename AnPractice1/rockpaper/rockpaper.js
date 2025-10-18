const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerscoreDisplay = document.getElementById("playerscoreDisplay");
const computerscoreDisplay = document.getElementById("computerscoreDisplay");

let playerscore = 0;
let computerscore = 0;

function playgame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    if (playerChoice === computerChoice) {
        result = "It is a TIE!"
    } else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scissors") ? "You Win!" : "You Lose!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "You Win!" : "You Lose!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "You Win!" : "You Lose!";
                break;
        }
    }
    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
   
    resultDisplay.textContent = result;
    resultDisplay.classList.remove("greenText", "redText");
    
    switch (result) {
        case "You Win!":
            resultDisplay.classList.add("greenText");
            playerscore++;
            playerscoreDisplay.textContent = playerscore;
            break;
            
        case "You Lose!":
            resultDisplay.classList.add("redText");
            computerscore++;
            computerscoreDisplay.textContent = computerscore;
            break;
    }


}

