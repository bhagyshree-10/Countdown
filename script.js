let time = 10;
let timer = document.getElementById("timer");

let id = null;

function startTimer() {

    // Prevent multiple intervals
    if (id !== null) {
        return;
    }

    id = setInterval(function () {

        timer.innerText = time;

        time--;

        if (time < 0) {
            clearInterval(id);
            id = null;
            timer.innerText = "Time's Up!";
        }

    }, 1000);
}

function stopTimer() {
    clearInterval(id);
    id = null;
}

function resetTimer() {

    clearInterval(id);
    id = null;

    time = 10;
    timer.innerText = time;
}