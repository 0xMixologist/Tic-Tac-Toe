//First we need to create a 3x3 game board

function Gameboard() {
  const rows = 3;
  const columns = 3;
  const board = [];

  //Lets make the board a two dimensional array and populate with cells which have methods to set the cell into a certain values
  
  for (let i = 0; i < rows; i++) {
    board[i] = []; //creates rows
    for (let j = 0; j < columns; j++) {
      board[i][j] = Cell();
    }
  }

  const getBoard = () => board;

  const makeMove = (x, y, player) => {

    const isCellEmpty = board[x][y].getValue();
  
    if (isCellEmpty) {
      console.log("invalid move");
      return;
    }

    console.log("Move made");

    board[x][y].addMark(player);

  }

  const printBoard = () => {
    const boardValues = board.map((row) => row.map((cell) => cell.getValue()));
    console.log(boardValues);
  }

  return {getBoard, makeMove, printBoard};

}

function Cell() {
  let value = 0; //0 means empty cell

  const addMark = (x) => {
    value = x;
    console.log("Value:" + value);
    return value;
  }

  const getValue = () => value;

  return {addMark, getValue};
}

function Players() {

  const [player1, player2] = [{
    player: "Player One",
    token: 1,
  }, {
    player: "Player Two",
    token: 2,
  }];

  let activePlayer = player1;

  const setActivePlayer = () => {
    activePlayer = activePlayer === player1 ? player2 : player1;
  }

  const getActivePlayer = () => activePlayer;

  return {setActivePlayer, getActivePlayer};
}

function gameController() {

  const board = Gameboard();

  const player = Players();

  const play = (x, y) => {
    board.makeMove(x, y, player.getActivePlayer().token);    
    board.printBoard();
    player.setActivePlayer();
  }

  const switchPlayer = () => player.setActivePlayer();

  const getPlayer = () => player.getActivePlayer();

  return {play, switchPlayer};
}

const playGame = gameController();







  





