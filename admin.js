let currentNumber = 1;
let isLive = false;

function goLive() {

    isLive = true;

    document.getElementById("status").innerText = "Live";

    alert("Queue is now LIVE!");
}

function callNext() {

    if (!isLive) {
        alert("Please click Go Live first.");
        return;
    }

    currentNumber++;

    let token = "A-" + String(currentNumber).padStart(3, "0");

    document.getElementById("currentToken").innerText = token;

    let waiting = Math.max(0, 5 - currentNumber);

    document.getElementById("waitingCount").innerText = waiting;

    alert("Now calling " + token);
}

function skipToken() {

    alert("Current token skipped.");

    callNext();
}

function completeToken() {

    alert("Token completed.");

    callNext();
}
