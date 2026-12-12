const size = 12;
const mines = 20;
let board = [];
let firstMove = true;
let gameOver = false;
let openedCount = 0;
let flagCount = 0;
let selectedRow = 0;
let selectedCol = 0;
const field = document.getElementById("field");
const message = document.getElementById("message");
const mineCount = document.getElementById("mineCount");

function startGame() {
    board = [];
    firstMove = true;
    gameOver = false;
    openedCount = 0;
    flagCount = 0;

    selectedRow = 0;
    selectedCol = 0;

    message.textContent = "";
    mineCount.textContent = mines;
    field.innerHTML = "";

    for (let i = 0; i < size; i++) {
        board[i] = [];
        let row = document.createElement("tr");
        for (let j = 0; j < size; j++) {
            let cell = document.createElement("td");
            board[i][j] = {
                mine: false,
                open: false,
                flag: false,
                count: 0,
                element: cell
            };

            cell.onclick = function () {
                selectCell(i, j);
                openCell(i, j);
            };

            cell.oncontextmenu = function (event) {
                event.preventDefault();
                selectCell(i, j);
                toggleFlag(i, j);
            };

            row.appendChild(cell);
        }

        field.appendChild(row);
    }

    selectCell(0, 0);
}

function placeMines(row, col) {
    let placed = 0;

    while (placed < mines) {
        let i = Math.floor(Math.random() * size);
        let j = Math.floor(Math.random() * size);
        if (i === row && j === col) {
            continue;
        }
        if (!board[i][j].mine) {
            board[i][j].mine = true;
            placed++;
        }
    }

    // Подсчёт соседних мин для каждой ячейки
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            board[i][j].count = countMines(i, j);
        }
    }
}

function isInside(row, col) {
    return row >= 0 && row < size &&
           col >= 0 && col < size;
}

function countMines(row, col) {
    let count = 0;

    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {

            if (i === 0 && j === 0) {
                continue;
            }

            let r = row + i;
            let c = col + j;

            if (isInside(r, c) && board[r][c].mine) {
                count++;
            }
        }
    }

    return count;
}

function openCell(row, col) {
    if (gameOver || !isInside(row, col)) {
        return;
    }

    let cell = board[row][col];

    if (cell.open || cell.flag) {
        return;
    }

    if (firstMove) {
        placeMines(row, col);
        firstMove = false;
    }

    if (cell.mine) {
        gameOver = true;
        message.textContent = "Вы проиграли!";
        showMines();
        return;
    }

    cell.open = true;
    cell.element.classList.add("open");
    openedCount++;

    if (cell.count > 0) {
        cell.element.textContent = cell.count;
    } else {
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                openCell(row + i, col + j);
            }
        }
    }

    checkWin();
}

function toggleFlag(row, col) {
    if (gameOver) {
        return;
    }

    let cell = board[row][col];

    if (cell.open) {
        return;
    }

    if (cell.flag) {
        cell.flag = false;
        cell.element.textContent = "";
        cell.element.classList.remove("flag");
        flagCount--;
    } else {
        cell.flag = true;
        cell.element.textContent = "🚩";
        cell.element.classList.add("flag");
        flagCount++;
    }

    mineCount.textContent = mines - flagCount;
}

function showMines() {
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            let cell = board[i][j];

            if (cell.mine) {
                cell.element.textContent = "💣";
                cell.element.classList.add("mine");
            }
        }
    }
}

function checkWin() {
    if (openedCount === size * size - mines) {
        gameOver = true;
        message.textContent = "Вы победили!";
    }
}

function selectCell(row, col) {
    if (!isInside(row, col)) {
        return;
    }

    board[selectedRow][selectedCol].element
        .classList.remove("selected");

    selectedRow = row;
    selectedCol = col;

    board[selectedRow][selectedCol].element
        .classList.add("selected");
}

document.addEventListener("keydown", function (event) {
    if (gameOver) {
        return;
    }

    switch (event.key) {
        case "ArrowUp":
            event.preventDefault();
            selectCell(selectedRow - 1, selectedCol);
            break;

        case "ArrowDown":
            event.preventDefault();
            selectCell(selectedRow + 1, selectedCol);
            break;

        case "ArrowLeft":
            event.preventDefault();
            selectCell(selectedRow, selectedCol - 1);
            break;

        case "ArrowRight":
            event.preventDefault();
            selectCell(selectedRow, selectedCol + 1);
            break;

        case "Enter":
            event.preventDefault();
            openCell(selectedRow, selectedCol);
            break;

        case " ":
            event.preventDefault();

            if (event.ctrlKey) {
                toggleFlag(selectedRow, selectedCol);
            } else {
                openCell(selectedRow, selectedCol);
            }

            break;
        }
});

startGame();