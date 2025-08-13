let randomNumber = Math.floor(Math.random() * 100) + 1;
let timeLeft = 30;
let timerId = setInterval(countDown, 1000);

function countDown() {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
        clearInterval(timerId);
        document.getElementById("msg").textContent = "⏳ Time's up! You lose!";
        document.getElementById("msg").classList.add("lose");
        document.getElementById("btn").disabled = true;
    }
}

function guessing() {
    let guess = Number(document.getElementById("guessInput").value);
    let msg = document.getElementById("msg");

    if (!guess || guess < 1 || guess > 100) {
        msg.textContent = "⚠️ Please enter a number between 1 and 100!";
        return;
    }

    if (guess === randomNumber) {
        msg.textContent = "🎉 Congratulations! You guessed it!";
        msg.classList.add("win");
        clearInterval(timerId);
        document.getElementById("btn").disabled = true;
    } else if (guess < randomNumber) {
        msg.textContent = "📉 Too low! Try again.";
        msg.classList.remove("win");
        msg.classList.add("lose");
    } else {
        msg.textContent = "📈 Too high! Try again.";
        msg.classList.remove("win");
        msg.classList.add("lose");
    }
}
