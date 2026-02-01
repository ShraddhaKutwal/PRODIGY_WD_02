const board = document.getElementById('board');
const cells = document.querySelectorAll('[data-cell]');
const restartBtn = document.getElementById('restartBtn');
const startBtn = document.getElementById('startBtn');
const celebration = document.getElementById('celebration');

let turn = '❌';
let gameActive = false;
let playerScore = 0;
let player2Score = 0;
let player1Name = "Player 1";
let player2Name = "Player 2";

const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Start Game
startBtn.addEventListener('click', () => {
  const p1 = document.getElementById('player1Name').value.trim();
  const p2 = document.getElementById('player2Name').value.trim();
  if(p1) player1Name = p1;
  if(p2) player2Name = p2;
  gameActive = true;
  alert(`Game Started! ${player1Name} vs ${player2Name}`);
});

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

function handleClick(e){
  const cell = e.target;
  if(cell.textContent !== '' || !gameActive) return;
  cell.textContent = turn;
  if(checkWin(turn)) { gameOver(turn); return; }
  if([...cells].every(c => c.textContent !== '')) { alert("Draw!"); return; }
  turn = turn === '❌' ? '⭕' : '❌';
}

function checkWin(mark){
  return winningCombinations.some(combo => combo.every(i => cells[i].textContent === mark));
}

function gameOver(winnerMark){
  gameActive = false;
  let winnerName = winnerMark === '❌' ? player1Name : player2Name;
  if(winnerMark === '❌') playerScore++; else player2Score++;
  document.getElementById('player1Score').textContent = `${player1Name}: ${playerScore}`;
  document.getElementById('player2Score').textContent = `${player2Name}: ${player2Score}`;
  celebration.innerHTML = `<div class="gift">🎁</div><h2>🎉 ${winnerName} Wins! 🎉</h2>`;
  celebration.style.display = 'flex';
}

function restartGame(){
  cells.forEach(c => c.textContent = '');
  gameActive = true;
  turn = '❌';
  celebration.style.display = 'none';
}
