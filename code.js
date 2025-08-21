// Demo function from class/video
function updateText() {
    document.getElementById("heading").innerHTML = "JavaScript is awesome!";
}

// --- Casino game code starts here ---

// Variable to store the player's name
let currentPlayer = "";

/**
 * Function to set the player's name from the form input.
 * Enables the play button and greets the player.
 */
function setPlayerName() {
    // Get the value from the input box
    const nameInput = document.getElementById("playerName").value;
    currentPlayer = nameInput;
    // Show greeting using innerHTML
    document.getElementById("nameOutput").innerHTML = "Welcome, " + nameInput + "! Press 'Roll the Dice!' to play.";
    // Enable the play button now that we have a name
    document.getElementById("playButton").disabled = false;
    // Prevent form from reloading the page
    return false;
}

/**
 * Function to play the CRAPS game.
 * Generates two dice, calculates sum, and determines the result.
 * All output uses innerHTML.
 */
function playGame() {
    // Roll two dice
    let die1 = rollDie();
    let die2 = rollDie();
    // Sum of dice
    let sum = die1 + die2;
    // Output string for results
    let output = currentPlayer + " rolled: " + die1 + " and " + die2 + " (Total: " + sum + ")<br>";

    // Apply CRAPS rules
    if (sum === 7 || sum === 11) {
        output += "<span style='color:red'>CRAPS – you lose!</span>";
    } else if (die1 === die2 && die1 % 2 === 0) {
        output += "<span style='color:gold'>You won!</span>";
    } else {
        output += "<span style='color:silver'>You pushed!</span>";
    }
    // Display output
    document.getElementById("gameOutput").innerHTML = output;
}

/**
 * Function to roll a single die (returns random number 1-6).
 * Demonstrates a function that takes no input and returns a value.
 */
function rollDie() {
    return Math.floor(Math.random() * 6) + 1;
}
