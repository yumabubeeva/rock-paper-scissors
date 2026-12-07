// pseudocode
// there are input label, that has 3 options
// user choose one of 3 options
// computer choose 1 of 3 random options
// rock beats scissors, scissors beats papper, papper beats rock. if options are equal then try again
// output who win

let countHumanWins = 0;
let countComputerWins = 0;
playGame();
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
        console.log(`Draw! \nYou: ${countHumanWins} Computer: ${countComputerWins}`);
    } else if (firstLetters == "rs" || firstLetters == "sp" || firstLetters == "pr") {
        countHumanWins += 1;
        console.log(`Win! \nYou: ${countHumanWins} Computer: ${countComputerWins}`);
    } else {
        countComputerWins += 1;
        console.log(`Loser! \nYou: ${countHumanWins} Computer: ${countComputerWins}`);
    }

}
function getHumanChoice(){
        while (true) {
        let choice = prompt("Your choice: ");
        
        if (choice == null) {
            console.log("try again");
            continue;
        }
        let rightChoice = choice.trim().toLowerCase();
        if (rightChoice == "rock" || rightChoice == "paper" || rightChoice == "scissors") {
        return rightChoice;
    } else {
        console.log("wrong option. you need to write `rock`, `paper` or `scissors`");
    }
    }
    
}
function playGame(){
    console.log("Hello, it is a rock paper scissors game. so good luck! ");
    let count = 0;
    while (count < 5) {
        playRound(getHumanChoice(), getComputerChoice());
        count += 1;
    }
    if (countHumanWins> countComputerWins) console.log("You are a winner!");
    else if (countComputerWins == countHumanWins) console.log("It's a draw!");
    else console.log("Computer win a game!");
    countComputerWins= 0;
    countHumanWins = 0;
}
