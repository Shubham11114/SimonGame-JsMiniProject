let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("#status-text");
let highScoreDisplay = document.querySelector("#high-score");

// Mobile-friendly start
function startGame() {
    if (started == false) {
        started = true;
        levelUp();
    }
}

// Start game using keyboard or tapping the background
document.addEventListener("keypress", startGame);
document.addEventListener("click", function (e) {
    // Only start if they clicked outside the buttons, or if it's the first interactions
    if (!started && !e.target.classList.contains('btn')) {
        startGame();
    }
});
document.addEventListener("touchstart", function (e) {
    if (!started && !e.target.classList.contains('btn')) {
        startGame();
    }
}, {passive: true});

function gameFlash(btn) {
    btn.classList.add("gameFlash");
    setTimeout(function () {
        btn.classList.remove("gameFlash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 150);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.textContent = `Level ${level}`;

    // FIX: Using * 4 to ensure all 4 buttons (including purple) have equal probability
    let randidx = Math.floor(Math.random() * 4);
    let randColor = btns[randidx];
    let randBtn = document.querySelector(`#${randColor}`);
    gameSeq.push(randColor);

    // Added a slight delay for better visual flow
    setTimeout(() => {
        gameFlash(randBtn);
    }, 400);
}

function checkAns(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        // High score logic
        if (level > highScore) {
            highScore = level;
            highScoreDisplay.textContent = `High Score: ${highScore}`;
        }

        h2.innerHTML = `Game Over! Your final score was <b>${level}</b> <br> Press any key or tap to restart`;
        document.querySelector("body").classList.add("warning");
        setTimeout(function () {
            document.querySelector("body").classList.remove("warning");
        }, 150);
        reset();
    }
}

function btnPress() {
    if (!started) return; // Prevent clicking before game starts

    let btn = this;
    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);
    userFlash(btn);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    // Handling click for generic inputs, click is typically synthesized on touch devices
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    level = 0;
    userSeq = [];
    gameSeq = [];
}