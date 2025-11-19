let userScore = 0;
let compScore = 0;

const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");

const userName = document.getElementById("userName");
const botName = document.getElementById("botName");
const gameBlock = document.getElementById("gameBlock");
const generateBtn = document.getElementById("generateBtn");
const restartBtn = document.getElementById("restartBtn");
const userNumberBox = document.getElementById("userNumber");
const compNumberBox = document.getElementById("compNumber");
const userScoreBox = document.getElementById("userScore");
const compScoreBox = document.getElementById("compScore");
const enterNameTitle = document.getElementById("enterNameTitle");
const gInfo = document.getElementById("gInfo");

startBtn.onclick = function() {
    var name = nameInput.value.trim();

    if (name === "") {
        alert("Введіть ім’я!");
        return;
    }

    userName.textContent = name;
    enterNameTitle.style.display = "none";
    document.getElementById("startBlock").style.display = "none";
    gInfo.style.display = "block";
    userName.style.display = "block";
    botName.style.display = "block";
    gameBlock.style.display = "flex";
    generateBtn.style.display = "inline-block";
    restartBtn.style.display = "inline-block";
};


generateBtn.onclick = function () {
    let userNum = Math.floor(Math.random() * 10) + 1;
    let compNum = Math.floor(Math.random() * 10) + 1;

    userNumberBox.textContent = userNum;
    compNumberBox.textContent = compNum;

    if (userNum > compNum) {
        userScore++;
    } else if (compNum > userNum) {
        compScore++;
    }

    userScoreBox.textContent = userScore;
    compScoreBox.textContent = compScore;

    if (userScore === 3) {
        gInfo.textContent = "Переміг гравець"
        generateBtn.disabled = true;

    }

    if (compScore === 3) {
        gInfo.textContent = "Переміг компютер"
        generateBtn.disabled = true;
    }
}

restartBtn.onclick = function () {
    userScore = 0;
    compScore = 0;
    userNum = 0;
    compNum = 0;
    userNumberBox.textContent = "-";
    compNumberBox.textContent = "-";
    gInfo.textContent = ""
    userScoreBox.textContent = userScore;
    compScoreBox.textContent = compScore;
    generateBtn.disabled = false;
}