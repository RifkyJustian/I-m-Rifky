let sequence = [];
let level = 1;

function startGame() {
    sequence = [];
    level = 1;
    document.getElementById("result").innerText = "";
    nextLevel();
}

function nextLevel() {
    document.getElementById("level").innerText = "Level: " + level;
    generateNext();
    showSequence();
}

function generateNext() {
    sequence.push(Math.floor(Math.random() * 9) + 1);
}

async function showSequence() {
    const display = document.getElementById("display");
    display.innerText = "";

    for (let num of sequence) {
        display.innerText = num;
        await sleep(800);
        display.innerText = "";
        await sleep(400);
    }
}

function submitAnswer() {
    const input = document.getElementById("userInput").value;
    const userArray = input.split(" ").map(Number);

    if (checkAnswer(userArray)) {
        document.getElementById("result").innerText = "✅ Correct!";
        level++;
        document.getElementById("userInput").value = "";
        setTimeout(nextLevel, 1000);
    } else {
        document.getElementById("result").innerText =
            "❌ Wrong! Sequence was: " + sequence.join(" ");
    }
}

function checkAnswer(userArray) {
    if (userArray.length !== sequence.length) return false;

    for (let i = 0; i < sequence.length; i++) {
        if (userArray[i] !== sequence[i]) return false;
    }
    return true;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
