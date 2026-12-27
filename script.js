const DEFAULT_BG_IMAGE = "url('https://raw.githubusercontent.com/44471-cyber/Numberle/main/background%20image.png')";
const DARK_MODE_IMAGE  = "url('https://raw.githubusercontent.com/44471-cyber/Numberle/refs/heads/main/background%20image%20(dark%20mode).png')";

function applyBackground() {
    const bg = document.getElementById("bgLayer");

    bg.style.opacity = "1";
    bg.style.backgroundImage = DEFAULT_BG_IMAGE;

    document.getElementById("darkBtn").onclick = function() {
        bg.style.backgroundImage = DARK_MODE_IMAGE;
        document.getElementById("darkBtn").style.display = "none";
        document.getElementById("lightBtn").style.display = "inline-block";
    };

    document.getElementById("lightBtn").onclick = function() {
        bg.style.backgroundImage = DEFAULT_BG_IMAGE;
        document.getElementById("darkBtn").style.display = "inline-block";
        document.getElementById("lightBtn").style.display = "none";
    };
}

function generateNumber() {
    let num = "";

    for (let i = 0; i < 5; i++) {
        num += Math.floor(Math.random() * 10);
    }
    
    return num;
}

let answer     = generateNumber();
let currentRow = 0;
let gameState  = null;
const board    = document.getElementById("board");

for (let i = 0; i < 6; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < 5; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        row.appendChild(cell);
    }

    board.appendChild(row);
}

function submitGuess() {
    const input     = document.getElementById("guessInput");
    const messageEl = document.getElementById("message");
    const t         = TRANSLATIONS[currentLang];
    const guess     = input.value;

    if (!/^\d{5}$/.test(guess)) {
        messageEl.textContent = guess === "" ? t.empty : t.invalid;
        setTimeout(() => { messageEl.textContent = ""; }, 2000);
        input.value = "";
        return;
    }

    if (currentRow >= 6) return;

    const row     = board.children[currentRow].children;
    let answerArr = answer.split("");
    let guessArr  = guess.split("");

    for (let i = 0; i < 5; i++) {
        row[i].textContent = guess[i];

        if (guess[i] === answer[i]) {
            row[i].classList.add("correct");
            row[i].style.backgroundColor = THEMES[currentTheme].correct;
            row[i].style.color = "white";
            answerArr[i] = null;
            guessArr[i]  = null;
        }
    }
    
    for (let i = 0; i < 5; i++) {
        if (guessArr[i] !== null) {
            let index = answerArr.indexOf(guessArr[i]);

            if (index !== -1) {
                row[i].classList.add("present");
                row[i].style.backgroundColor = THEMES[currentTheme].present;
                row[i].style.color = THEMES[currentTheme].presentText;
                answerArr[index] = null;
            } else {
                row[i].classList.add("absent");
                row[i].style.backgroundColor = THEMES[currentTheme].absent;
                row[i].style.color = "white";
            }
        }
    }
    
    if (guess === answer) {
        gameState = "win";
        messageEl.textContent = t.win;
        document.getElementById("restartBtn").style.display = "inline-block";
        document.getElementById("guessBtn").style.display   = "none";
        input.value = "";
        return;
    }

    currentRow++;
    input.value = "";

    if (currentRow === 6) {
        gameState = "gameover";
        messageEl.textContent = t.gameover + answer;
        document.getElementById("restartBtn").style.display = "inline-block";
        document.getElementById("guessBtn").style.display   = "none";
    }
}

function restartGame() {
    answer     = generateNumber();
    currentRow = 0;
    gameState  = null;

    for (let i = 0; i < 6; i++) {
        const row = board.children[i].children;

        for (let j = 0; j < 5; j++) {
            row[j].textContent = "";
            row[j].classList.remove("correct", "present", "absent");
            row[j].style.backgroundColor = "";
        }
    }

    document.getElementById("guessInput").value    = "";
    document.getElementById("message").textContent = "";
    document.getElementById("restartBtn").style.display = "none";
    document.getElementById("guessBtn").style.display   = "inline-block";
}

const guessInput = document.getElementById("guessInput");
guessInput.setAttribute("inputmode", "numeric");

guessInput.addEventListener("input", () => {
    guessInput.value = guessInput.value.replace(/[^0-9]/g, "");
});

applyBackground();
