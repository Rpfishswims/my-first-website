let secret = 7;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);

    if (guess != secret) {
        document.getElementById("message").textContent = "Wrong! Try again.";
    } else {
        document.getElementById("message").textContent = "You got it!";
    }
}