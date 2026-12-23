let chaserBox = document.getElementById("chaserBox");
let rightCircle = document.getElementById("rightCircle");
let leftCircle = document.getElementById("leftCircle");
let score = document.getElementById("score");
let scoreCount = 0;
let container = document.getElementById("container");
let randomNumber = 0;
let startButton = document.getElementById("startButton");
let seconds = document.getElementById("seconds");
let secondsTimer = 0;
let minutesTimer = 0;
let startGame = false;
let timerIDs;
let timerIDm;
let timerID;
let gameOverOnNotClickingButton;
let currentKey = "";
let minutes = document.getElementById("minutes");
let restartButton = document.getElementById("restartButton");
let timersClicked = false;
let idleTime = 0;
let dropDown = document.getElementById("dropDown");
let idleTimeInterval;
let intervalTimer = 1000;
let rect = score.getBoundingClientRect();
let popUp = document.createElement("span");
let closeButton = document.getElementById("closeButton");
let YesButton = document.getElementById("YesButton");
let NoButton = document.getElementById("NoButton");
let overlay = document.getElementById("overlay");
let gameOverTimer = 1000;
overlay.style.display = "none";
idleTimeInterval = setInterval(gameOverAction, gameOverTimer);
function gameOverAction() {
  if (idleTime === 10) {
    gameOver();
  }
  if (startGame) idleTime = idleTime + 1;
}
startButton.addEventListener("click", startingGame);
function startingGame() {
  startGame = true;
  overlay.style.display = "none";
  if (startButton.innerText === "Play") {
    timerIDs = setInterval(function () {
      secondsTimer++;
      if (secondsTimer <= 9) {
        seconds.innerText = "0" + secondsTimer;
      }
      if (secondsTimer >= 10) {
        seconds.innerText = secondsTimer;
      }
      if (secondsTimer === 59) {
        secondsTimer = 0;
      }
      if (scoreCount <= -10) {
        clearInterval(timerIDs);
        gameOver();
      }
    }, 1000);
    timerIDm = setInterval(function () {
      minutesTimer++;
      if (minutesTimer <= 9) {
        minutes.innerText = "0" + minutesTimer;
      }
      if (minutesTimer >= 10) {
        minutes.innerText = minutesTimer;
      }
    }, 60000);

    timerID = setInterval(timerIDFunction, intervalTimer);
    idleTime = 0;
    clearInterval(idleTimeInterval);
    idleTimeInterval = setInterval(gameOverAction, gameOverTimer);

    startButton.innerText = "Pause";
  } else {
    startButton.innerText = "Play";
    clearInterval(timerIDs);
    clearInterval(timerID);
    clearInterval(timerIDm);
    if (startGame === true) {
      startGame = false;
    }
  }
}
document.addEventListener("keydown", handleKeyPress);
function handleKeyPress(event) {
  if (startGame === false) {
    return;
  }

  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
    return;
  }

  if (event.key === "ArrowRight") {
    container.style.justifyContent = "flex-end";
  } else if (event.key === "ArrowLeft") {
    container.style.justifyContent = "flex-start";
  }
  if (randomNumber === 0 && event.key === "ArrowLeft") {
    scoreCount++;
    score.innerText = scoreCount;
    popUp.innerText = "+1";
    popUp.style.color = "green";
  } else if (randomNumber === 1 && event.key === "ArrowRight") {
    scoreCount++;
    score.innerText = scoreCount;
    popUp.innerText = "+1";
    popUp.style.color = "green";
  } else {
    scoreCount--;
    score.innerText = scoreCount;
    popUp.innerText = "-1";
    popUp.style.color = "red";
  }

  popUp.classList.add("popUpAnimation");
  popUp.style.left = rect.left + "px";
  popUp.style.top = rect.top + "px";
  document.body.appendChild(popUp);
}

document.addEventListener("keyup", handleKeyLeave);
function handleKeyLeave(event) {
  if (startGame === false) {
    return;
  }

  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
    return;
  }
  idleTime = 0;
  randomNumber = Math.round(Math.random());
  container.style.justifyContent = "center";
  if (randomNumber === 0) {
    rightCircle.style.display = "none";
    leftCircle.style.display = "block";
  } else {
    leftCircle.style.display = "none";
    rightCircle.style.display = "block";
  }
}
restartButton.addEventListener("click", handleRestart);
function handleRestart() {
  score.innerText = 0;
  scoreCount = 0;
  secondsTimer = 0;
  minutesTimer = 0;
  seconds.innerText = "00";
  minutes.innerText = "00";
}
function gameOver() {
  clearInterval(timerID);
  clearInterval(timerIDm);
  clearInterval(timerIDs);
  startGame = false;

  scoreCount = 0;
  secondsTimer = 0;
  minutesTimer = 0;

  score.innerText = 0;
  startButton.innerText = "Play";
  seconds.innerText = "00";
  minutes.innerText = "00";
  overlay.style.display = "flex";
  clearInterval(idleTimeInterval);
  NoButton.addEventListener("click", NoButtonAction);
}
function timerIDFunction() {
  randomNumber = Math.round(Math.random());
  container.style.justifyContent = "center";
  if (randomNumber === 0) {
    rightCircle.style.display = "none";
    leftCircle.style.display = "block";
  } else {
    leftCircle.style.display = "none";
    rightCircle.style.display = "block";
  }
}
dropDown.addEventListener("change", function () {
  dropDown.blur();
  if (startGame === false) {
    return;
  }
  dropDown.blur();
  clearInterval(timerID);
  if (dropDown.value == "medium") {
    intervalTimer = 500;
    secondsTimer = 0;
    minutesTimer = 0;
    score.innerText = 0;
    scoreCount = 0;
    seconds.innerText = "00";
    minutes.innerText = "00";
  } else if (dropDown.value == "high") {
    intervalTimer = 300;
    secondsTimer = 0;
    minutesTimer = 0;
    score.innerText = 0;
    scoreCount = 0;
    seconds.innerText = "00";
    minutes.innerText = "00";
  } else {
    intervalTimer = 1000;
    secondsTimer = 0;
    minutesTimer = 0;
    score.innerText = 0;
    scoreCount = 0;
    seconds.innerText = "00";
    minutes.innerText = "00";
  }
  timerID = setInterval(timerIDFunction, intervalTimer);
  idleTime = 0;
  clearInterval(idleTimeInterval);
  idleTimeInterval = setInterval(gameOverAction, gameOverTimer);
});
closeButton.addEventListener("click", closeButtonAction);
function closeButtonAction() {
  overlay.style.display = "none";
}
YesButton.addEventListener("click", function () {
  startingGame();
  startGame = true;
  idleTime = 0;
  clearInterval(idleTimeInterval);
  idleTimeInterval = setInterval(gameOverAction, gameOverTimer);
});

function NoButtonAction() {
  overlay.style.display = "none";
}
