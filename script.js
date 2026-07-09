const player = document.getElementById("player");
const enemy = document.getElementById("enemy");
const score = document.getElementById("score");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

const lanes = [60, 148, 236];

let playerLane = 1;
let enemyLane = Math.floor(Math.random() * 3);
let enemyTop = -120;
let gameScore = 0;
let lineOffset = 0;

player.style.left = lanes[playerLane] + "px";
enemy.style.left = lanes[enemyLane] + "px";

leftBtn.addEventListener("click", () => {
    if (playerLane > 0) {
        playerLane--;
        player.style.left = lanes[playerLane] + "px";
    }
});

rightBtn.addEventListener("click", () => {
    if (playerLane < 2) {
        playerLane++;
        player.style.left = lanes[playerLane] + "px";
    }
});

function gameLoop() {

    // Move road lines
    lineOffset += 6;
    document.querySelectorAll(".line").forEach((line) => {
        let top = parseInt(line.style.top || line.offsetTop);
        top += 6;

        if (top > 650) {
            top = -80;
        }

        line.style.top = top + "px";
    });

    // Move enemy
    enemyTop += 6;
    enemy.style.top = enemyTop + "px";

    if (enemyTop > 650) {
        enemyTop = -120;
        enemyLane = Math.floor(Math.random() * 3);
        enemy.style.left = lanes[enemyLane] + "px";

        gameScore++;
        score.innerHTML = "Score : " + gameScore;
    }

    // Collision
    if (
        enemyLane === playerLane &&
        enemyTop > 430 &&
        enemyTop < 540
    ) {
        alert("Game Over!\nScore : " + gameScore);
        location.reload();
        return;
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();