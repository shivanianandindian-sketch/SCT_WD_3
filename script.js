// ============================
// DOM Elements
// ============================

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const drawScore = document.getElementById("drawScore");

// ============================
// Game Variables
// ============================

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let xWins = 0;
let oWins = 0;
let draws = 0;

// Winning combinations

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

// ============================
// Cell Click
// ============================

cells.forEach(cell => {

    cell.addEventListener("click", handleCellClick);

});

restartBtn.addEventListener("click", restartGame);

// ============================

function handleCellClick(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){

        return;

    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    checkWinner();

}

// ============================

function checkWinner(){

    let winner = false;

    for(let pattern of winPatterns){

        const [a,b,c] = pattern;

        if(

            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]

        ){

            winner = true;

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            break;

        }

    }

    if(winner){

        statusText.innerHTML = `🎉 Player <span>${currentPlayer}</span> Wins!`;

        gameActive = false;

        if(currentPlayer === "X"){

            xWins++;
            scoreX.textContent = xWins;

        }

        else{

            oWins++;
            scoreO.textContent = oWins;

        }

        return;

    }

    if(!board.includes("")){

        statusText.innerHTML = "🤝 It's a Draw!";

        draws++;

        drawScore.textContent = draws;

        gameActive = false;

        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.innerHTML = `Player <span>${currentPlayer}</span>'s Turn`;

}

// ============================

function restartGame(){

    board = ["","","","","","","","",""];

    gameActive = true;

    currentPlayer = "X";

    statusText.innerHTML = `Player <span>X</span>'s Turn`;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("win");

    });

}