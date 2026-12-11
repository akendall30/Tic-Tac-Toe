
 // Select HTML Elements
const selectBox = document.querySelector(".select-box");
const selectXBtn = selectBox.querySelector(".playerX");
const selectOBtn = selectBox.querySelector(".playerO");
const playBoard = document.querySelector(".play-board");
const allBox = document.querySelectorAll("section span");
const players = document.querySelector(".players");
const resultBox = document.querySelector(".result-box");
const wonText = document.querySelector(".won-text");
const replayBtn = resultBox.querySelector("button");

// Player Icons
const playerXIcon = "fas fa-times";
const playerOIcon = "far fa-circle";

// Game Variables
let playerSign = "X";
let humanSign = "X";
let botSign = "O";
let gameActive = false;
let botThinking = false;

// Winning Combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Start Window
window.onload = () => {
    // Select Player X
    selectXBtn.onclick = () => {
        startGame("X");
    };

    // Select Player O
    selectOBtn.onclick = () => {
        startGame("O");
    };

    // Set up all game boxes
    allBox.forEach((box) => {
        box.onclick = () => clickBox(box);
    });

    // Replay Button
    replayBtn.onclick = () => {
        window.location.reload();
    };
};

// Start Game
function startGame(sign) {
    humanSign = sign;
    botSign = sign === "X" ? "O" : "X";
    playerSign = humanSign;

    gameActive = true;
    botThinking = false;

    selectBox.classList.add("hide");
    playBoard.classList.add("show");

    // Keep the existing player-selection styling
    players.classList.remove("active", "player");

    if (humanSign === "O") {
        players.classList.add("player");
    }

    updateTurnDisplay();

    // If the human chooses O, the bot goes first as X
    if (humanSign === "O") {
        botThinking = true;
        playBoard.style.pointerEvents = "none";

        setTimeout(() => {
            bot();
        }, 500);
    } else {
        playBoard.style.pointerEvents = "auto";
    }
}

// Update Player Display
function updateTurnDisplay() {
    if (playerSign === "O") {
        players.classList.add("active");
    } else {
        players.classList.remove("active");
    }
}

// Player Clicks a Box
function clickBox(element) {
    // Stop invalid moves
    if (!gameActive || botThinking) return;
    if (element.id !== "") return;

    // Record the human's move
    element.innerHTML = humanSign === "X"
        ? `<i class="${playerXIcon}"></i>`
        : `<i class="${playerOIcon}"></i>`;

    element.id = humanSign;
    element.style.pointerEvents = "none";

    // Check whether the human won or the game tied
    if (selectWinner(humanSign)) return;

    // Give the bot its turn
    botThinking = true;
    playerSign = botSign;
    updateTurnDisplay();

    playBoard.style.pointerEvents = "none";

    // Random delay before bot moves
    const randomDelayTime = Math.floor(Math.random() * 800) + 200;

    setTimeout(() => {
        bot();
    }, randomDelayTime);
}

// Bot Function
function bot() {
    if (!gameActive) return;

    // Find all empty boxes
    const emptyBoxes = Array.from(allBox).filter(
        (box) => box.id === ""
    );

    // No moves left
    if (emptyBoxes.length === 0) {
        endGame("It's a Tie!");
        return;
    }

    // Choose a random empty box
    const randomBox =
        emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];

    // Place the bot's symbol
    randomBox.innerHTML = botSign === "X"
        ? `<i class="${playerXIcon}"></i>`
        : `<i class="${playerOIcon}"></i>`;

    randomBox.id = botSign;
    randomBox.style.pointerEvents = "none";

    // Check whether the bot won or the game tied
    if (selectWinner(botSign)) return;

    // Give the turn back to the human
    playerSign = humanSign;
    botThinking = false;

    updateTurnDisplay();
    playBoard.style.pointerEvents = "auto";
}

// Get a Box's Sign
function getClass(idname) {
    return allBox[idname - 1].id;
}

// Check Three Boxes
function checkClass(val1, val2, val3, sign) {
    return (
        getClass(val1) === sign &&
        getClass(val2) === sign &&
        getClass(val3) === sign
    );
}

// Select Winner Function
function selectWinner(sign) {
    // Check all winning combinations
    const hasWon = winningCombinations.some((combination) => {
        return combination.every((index) => {
            return allBox[index].id === sign;
        });
    });

    if (hasWon) {
        endGame(`Player ${sign} Won the Game!`);
        return true;
    }

    // Check for a tie
    const isTie = Array.from(allBox).every(
        (box) => box.id !== ""
    );

    if (isTie) {
        endGame("It's a Tie!");
        return true;
    }

    return false;
}

// End Game
function endGame(message) {
    gameActive = false;
    botThinking = false;

    playBoard.style.pointerEvents = "none";

    setTimeout(() => {
        playBoard.classList.remove("show");
        resultBox.classList.add("show");

        wonText.textContent = message;
    }, 500);
}
