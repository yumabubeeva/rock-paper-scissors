// pseudocode
// there are input label, that has 3 options
// user choose one of 3 options
// computer choose 1 of 3 random options
// rock beats scissors, scissors beats papper, papper beats rock. if options are equal then try again
// output who win

let countHumanWins = 0;
let countComputerWins = 0;
let count = 0;
const result = document.querySelector('div');
const rockBtn = document.querySelector(".rock-btn");
const paperBtn = document.querySelector(".paper-btn");
const scissorsBtn = document.querySelector(".scissors-btn");

let buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
    button.addEventListener ('click', () =>playRound(button.name.toLowerCase(), getComputerChoice()));
});





function getComputerChoice(){
    let comp = Math.floor(Math.random() * 3) + 1;
    let computerChoice = "";
    switch (comp) {
        case 1: computerChoice = "rock";
            break;
        case 2: computerChoice = "paper";
            break;
        case 3: computerChoice = "scissors";
            break;
    }
    console.log(`Computer choice: ${computerChoice}`);
    return computerChoice;
}

function playRound(userChoice, computerChoice){
    
        let firstLetters = userChoice[0].concat(computerChoice[0]);
    if (firstLetters[0] == firstLetters[1]) {
        result.textContent =  `Draw! You: ${countHumanWins} Computer: ${countComputerWins}`;
    } else if (firstLetters == "rs" || firstLetters == "sp" || firstLetters == "pr") {
        countHumanWins += 1;
        result.textContent = `Win! You: ${countHumanWins} Computer: ${countComputerWins}`;
    } else {
        countComputerWins += 1;
        result.textContent = `Loser! You: ${countHumanWins} Computer: ${countComputerWins}`;
    }
    count++;
if (count == 5) {
    if (countHumanWins> countComputerWins) result.textContent = "You are a winner!";
    else if (countComputerWins == countHumanWins) result.textContent = "It's a draw!";
    else result.textContent = "Computer win a game!";
    countComputerWins= 0;
    countHumanWins = 0;
    count = 0;
}
}
