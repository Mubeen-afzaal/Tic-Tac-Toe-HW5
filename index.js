class GameState {
  constructor() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}

let data = new GameState();
let started = false;
let gameOver = false;
let scores = { X: 0, O: 0, Draw: 0 };
const squares = document.querySelectorAll(".board td");
const statusLine = document.getElementById("status");
const result = document.getElementById("result");

function startmyGame() {
  data.reset();
  started = true;
  gameOver = false;
  squares.forEach(square => {
    square.textContent = "";
    square.classList.remove("winning");
  });
  statusLine.textContent = "Turn: X";
  result.textContent = "";
}

document.querySelector(".strbtn").addEventListener("click", startmyGame);
document.querySelector(".restartbtn").addEventListener("click", startmyGame);

//Scoreboard
function updateScores() {
  document.getElementById("score").textContent =
    "X wins: " + scores.X + " | O wins: " + scores.O + " | Draws: " + scores.Draw;
}

document.getElementById("resetScores").addEventListener("click", function () {
  scores = { X: 0, O: 0, Draw: 0 };
  updateScores();
});

//highlight winning line
function highlightWinner() {
  const b = data.getBoard().flat();
  const lines = [[0,1,2], [3,4,5], [6,7,8], [0,3,6],
    [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
  for (const [a,bIndex,c] of lines) {
    if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) {
      for (const i of [a,bIndex,c]) squares[i].classList.add("winning");
    }
  }
}

squares.forEach((square, i) => {
  square.addEventListener("click", function () {
    if (!started || gameOver || square.textContent !== "") return;
    const row = Math.floor(i / 3);
    const col = i % 3;
    const player = data.getCurrentPlayer();
    data.makeMove(row, col);
    square.textContent = player;
    result.textContent = "";
    const winner = data.checkWinner();
    if (winner) {
      gameOver = true;
      statusLine.textContent = winner + " wins";
      scores[winner]++;
      highlightWinner();
      updateScores();
    } else if (data.getCount() === 9) {
      gameOver = true;
      statusLine.textContent = "Draw";
      scores.Draw++;
      updateScores();
    } else {
      statusLine.textContent = "Turn: " + data.getCurrentPlayer();
    }
  });
});

function toSearchBoard(board2D) {
  return board2D.flat().map(cell => cell === "" ? null : cell.toLowerCase());
}

function runSearch(name, search) {
  const count = search(toSearchBoard(data.getBoard()));
  result.textContent = name + " visited " + count + " states";
}
document.getElementById("bfs").addEventListener("click", () => runSearch("BFS", bfs));
document.getElementById("dfs").addEventListener("click", () => runSearch("DFS", dfs));
