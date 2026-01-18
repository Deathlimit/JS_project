let GameOfLife = (function() {
  function GameOfLife(config) {
    this.canvas = config.canvas;
    this.unitSize = config.unitSize;
    this.columns = config.columns;
    this.lines = config.lines;
    this.drawRate = config.drawRate;
    this.gridSize = config.gridSize;
    this.width = this.canvas.width  = this.unitSize * this.columns;
    this.height = this.canvas.height = this.unitSize * this.lines;
    this.ctx = this.canvas.getContext('2d');
    this.infoPanel = config.infoPanel; 
    this.infoPanel.style.width = this.width - 12 + 'px';
    this.infoGeneration = config.infoGeneration;
    this.infoLifeCell = config.infoLifeCell;
    this.infoSpeed = config.infoSpeed;
    this.oldState = [];
    this.newState = [];
    this.useState = [];
    this.gameOn = false;
    this.counter = 0;
    this.lifeCell = 0;
    this.gameBox = config.gameBox;
    this.gameBoxSize = {w: this.gameBox.clientWidth, h: this.gameBox.clientHeight};
  }


  GameOfLife.prototype.init = function() {
    for (let i = 0; i < this.columns; i++) {
      this.oldState[i] = [];
      this.newState[i] = [];
      this.useState[i] = [];
      for (let j = 0; j < this.lines; j++) {
        this.newState[i][j] = false;
        this.oldState[i][j] = false;
        this.useState[i][j] = false;
      }
    }
  };

  GameOfLife.prototype.randomDraft = function() {
    for (let i = 0; i < this.columns; i++) {
      this.oldState[i] = [];
      this.newState[i] = [];
      this.useState[i] = [];
      for (let j = 0; j < this.lines; j++) {
        let result = Math.random() < 0.130;  //<0.130 = true ; >=0.130 - false 
        this.newState[i][j] = result;
        this.oldState[i][j] = result;
        this.useState[i][j] = false;
      }
    }  
    this.update();
    this.counter = 0;  
  };

  GameOfLife.prototype.update = function() {
    for (let i = 0; i < this.columns; i++) {
      for (let j = 0; j < this.lines; j++) {
        this.newState[i][j] = this.updateState( i, j );
      }
    }
    for (let i = 0; i < this.newState.length; i++) {
      for (let j = 0; j < this.newState[i].length; j++) {
        this.oldState[i][j] = this.newState[i][j] ? true : false
      }
    }   
    this.counter++;
  };

  GameOfLife.prototype.updateState = function(i, j){
    let
      AliveCount = 0,
      iMinus = i - 1 >= 0,
      iPlus = i + 1 < this.columns,
      jMinus = j - 1 >= 0,
      jPlus = j + 1 < this.lines;
    if (iMinus && jMinus && this.oldState[i-1][j-1]){ AliveCount++ };
    if (iMinus && this.oldState[i-1][j]){ AliveCount++ };
    if (iMinus && jPlus && this.oldState[i-1][j+1]){ AliveCount++ };
    if (iPlus && jMinus && this.oldState[i+1][j-1]){ AliveCount++ };
    if (iPlus && this.oldState[i+1][j]){ AliveCount++ };
    if (iPlus && jPlus && this.oldState[i+1][j+1]){ AliveCount++ };
    if (jMinus && this.oldState[i][j-1]){ AliveCount++ };
    if (jPlus && this.oldState[i][j+1]){ AliveCount++ };
    return (this.oldState[i][j] && AliveCount === 2) || (this.oldState[i][j] && AliveCount === 3) || (!this.oldState[i][j] && AliveCount === 3);
  };

  GameOfLife.prototype.draw = function() {
    this.lifeCell = 0;
    this.ctx.clearRect(0, 0, this.width, this.height); 
    this.drawGrid();
    for (let i = 0; i < this.columns; i++) {
      for (let j = 0; j < this.lines; j++) {
        if (this.useState[i][j]) {                                      //если клетка мертва, то рисуем квадратик
          this.ctx.beginPath();
          this.ctx.fillStyle = 'rgba(104,159,56,0.1)';
          this.ctx.fillRect(i*this.unitSize, j*this.unitSize, this.unitSize, this.unitSize);
          this.ctx.closePath();
        };
      }
    }
    for (let i = 0; i < this.columns; i++) {
      for (let j = 0; j < this.lines; j++) {
        if (this.newState[i][j]) {                                  //если клетка жива, то рисуем квадратик
          this.lifeCell++;
          this.useState[i][j] = true;
          this.ctx.beginPath();
          this.ctx.fillStyle = 'rgba(236,64,122,1)'; 
          this.ctx.fillRect(i*this.unitSize, j*this.unitSize, this.unitSize, this.unitSize);
          this.ctx.closePath();
        };
      }
    }

  };

  GameOfLife.prototype.addUnit = function(x, y) {
    let i = Math.floor(x/this.unitSize);  //округление результата деления координаты на размер клетки unitSize вниз, чтобы получить индексы целочисленных координат в массивах состояний клеток
    let j = Math.floor(y/this.unitSize);
    this.newState[i][j] = true;
    this.oldState[i][j] = !this.oldState[i][j];  //если клетка была живой, то убиваем её и наоборот
  }

  GameOfLife.prototype.gg = function() {
    this.gameOn = !this.gameOn;
  };

  GameOfLife.prototype.start = function() {
    this.init();
    this.draw();
    setInterval(this.tick, this.drawRate, this);
  };

  GameOfLife.prototype.tick = function(self) {
    if (self.gameOn) self.update();
    
    self.infoGeneration.innerHTML = self.getGeneration();
    self.infoLifeCell.innerHTML  = self.getLifeCell();
    self.infoSpeed.innerHTML = self.getSpeed();
    
    self.draw();

    self.grid = self.state;
  };
  
  GameOfLife.prototype.getWorldSize = function() {
    return {
      w: this.width,
      h: this.height
    };
  };
  
  GameOfLife.prototype.getGeneration = function() {
    return this.counter;
  };

  GameOfLife.prototype.getLifeCell = function() {
    return this.lifeCell;
  };

  GameOfLife.prototype.getSpeed = function() {
    return Math.round(this.drawRate);
  };

  GameOfLife.prototype.drawGrid = function() {
    let hLines = this.height/this.unitSize/this.gridSize;
    let wLines = this.width/this.unitSize/this.gridSize;
    for(let i = 0; i < hLines; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, i*this.gridSize*this.unitSize-0.5);
      this.ctx.lineTo(this.width, i*this.gridSize*this.unitSize-0.5);
      if (i%5) {
        this.ctx.strokeStyle = 'rgba(66,66,66,.2)';
      } else {
        this.ctx.strokeStyle = 'rgba(66,66,66,.7)';
      }
      this.ctx.stroke();
      this.ctx.closePath();
    };
    for(let i = 0; i < wLines; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i*this.gridSize*this.unitSize-0.5, 0);
      this.ctx.lineTo(i*this.gridSize*this.unitSize-0.5, this.height);
      if (i%5) {
        this.ctx.strokeStyle = 'rgba(66,66,66,0.2)';
      } else {
        this.ctx.strokeStyle = 'rgba(66,66,66,0.7)';
      }
      this.ctx.stroke();
      this.ctx.closePath();
    };
  };
  
  GameOfLife.prototype.reset = function() {
    this.init();
    this.gameOn   = false;
    this.counter  = 0;
    this.lifeCell = 0;
  };
  return GameOfLife;
})();

let c = document.getElementById('world');
let startButton = document.getElementById('ctrl_1');
let generateWorld = document.getElementById('ctrl_2');
let resetWorld = document.getElementById('ctrl_3');
let infoPanel = document.getElementsByClassName('info-panel')[0];
let infoGeneration = document.getElementById('info_generation');
let infoLifeCell = document.getElementById('info_life-cell');
let infoSpeed = document.getElementById('info_speed');
let gameBox = document.getElementById('game');
let gameOfLife = new GameOfLife({
  canvas: c,
  unitSize: 5,
  columns: 200,
  lines: 200,
  drawRate: 65,
  gridSize: 7,
  infoPanel: infoPanel,
  infoGeneration: infoGeneration,
  infoLifeCell: infoLifeCell,
  infoSpeed: infoSpeed,
  gameBox: gameBox
});

gameOfLife.start();
let mousePr = false;

c.addEventListener('mousedown', function(e) {
  mousePr = true;
  gameOfLife.addUnit(e.offsetX, e.offsetY);
  }
);

c.addEventListener('mousemove', function(e) {
  if (mousePr){
  gameOfLife.addUnit(e.offsetX, e.offsetY);
  }
}
);

c.addEventListener('mouseup', function(e) {
  mousePr = false;
  gameOfLife.addUnit(e.offsetX, e.offsetY);
  }
);

startButton.addEventListener('click', function(e) {
  gameOfLife.gg();
});

generateWorld.addEventListener('click', function(e) {
  gameOfLife.randomDraft();
});

resetWorld.addEventListener('click', function(e) {
  gameOfLife.reset();
});