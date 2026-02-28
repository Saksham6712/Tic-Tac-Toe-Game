let playerSymbol;
let botSymbol;
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = false;

function start() {
    let choice = prompt("What you want: 1) Cross (X) 2) Zero (O)");

    if (choice !== "1" && choice !== "2") {
        console.log("Invalid Choice");
        return;
    }

    playerSymbol = choice === "1" ? "X" : "O";
    botSymbol = playerSymbol === "X" ? "O" : "X";
    gameActive = true;
    board = ["", "", "", "", "", "", "", "", ""];


    document.querySelectorAll(".cell").forEach((cell, index) => {
        cell.textContent = "";
        cell.dataset.value = "";
        cell.style.backgroundColor = "#eee";
        cell.onclick = () => handleCellClick(index);
    });

    console.log(`Game started! You are ${playerSymbol}`);
}

function handleCellClick(index) {
    if (!gameActive || board[index] !== "") return;

    board[index] = playerSymbol;
    let cell = document.querySelectorAll(".cell")[index];
    cell.textContent = playerSymbol;
    cell.dataset.value = playerSymbol;

    let winPattern = checkWinner();
    if (winPattern) {
        highlightWinningCells(winPattern);
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== "")) {
        console.log("It's a draw!");
        gameActive = false;
        return;
    }

    botMove();
}

function botMove() {
    let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(v => v !== null);
    if (emptyCells.length === 0) return;

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    board[randomIndex] = botSymbol;
    let cell = document.querySelectorAll(".cell")[randomIndex];
    cell.textContent = botSymbol;
    cell.dataset.value = botSymbol;

    let winPattern = checkWinner();
    if (winPattern) {
        highlightWinningCells(winPattern);
        gameActive = false;
        return;
    }
}

function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return pattern;
        }
    }
    return null;
}

function highlightWinningCells(pattern) {
    const cells = document.querySelectorAll(".cell");
    pattern.forEach(index => {
        cells[index].style.backgroundColor = "lightgreen";
    });
}