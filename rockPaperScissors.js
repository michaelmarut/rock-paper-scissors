let player = {
    name: "Michael",
    choice: "",
    points: 0
}

let enemy = {
    name: "Asshole",
    choice: "",
    points: 0
}

let playerMessage = document.getElementById("player-message")
let playerChoiceDisplay =  document.getElementById("player-choice")
let playerScore = document.getElementById("player-score")

let enemyMessage = document.getElementById("enemy-message")
let enemyChoiceDisplay = document.getElementById("enemy-choice")
let enemyScore = document.getElementById("enemy-score")

playerMessage.textContent = player.name + ": Alright lets do this!"
playerScore.textContent = "Points: " + player.points

enemyMessage.textContent = enemy.name + ": You're gonna lose lmfao"
enemyScore.textContent = "Points: " + enemy.points 


function playGame(playerChoice) {
    player.choice = playerChoice
    playerChoiceDisplay.textContent = "I choose " + playerChoice
    enemyChoice()
    whoWon() 
}

function enemyChoice() {
    let value = Math.floor(Math.random() * 3) // Choose between 0-2
    let moves = ["Rock", "Paper", "Scissors"]
    enemy.choice = moves[value]
    enemyChoiceDisplay.textContent = "I choose " + enemy.choice
}

// Checks who won the round
function whoWon() {
    if (player.choice === enemy.choice) { // Ties
        playerMessage.textContent = player.name + ": Damn it a tie!"
        enemyMessage.textContent = enemy.name + ": Damn it a tie!"
    }
    // Player Wins
    else if (player.choice === "Scissors" && enemy.choice === "Paper" || player.choice === "Paper" && enemy.choice === "Rock" || player.choice === "Rock" && enemy.choice === "Scissors") {
        playerMessage.textContent = player.name + ": Ha! I won"
        enemyMessage.textContent = enemy.name + ": Damn it I lost!"
        player.points++
    }
    else { // Otherwise enemy wins
        playerMessage.textContent = player.name + ": Damn it I lost!"
        enemyMessage.textContent = enemy.name + ": Ha! I won"
        enemy.points++
    }
    playerScore.textContent = "Points: " + player.points
    enemyScore.textContent = "Points: " + enemy.points
}