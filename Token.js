// Get saved token data

let token = localStorage.getItem("token");
let department = localStorage.getItem("department");
let service = localStorage.getItem("service");
let waitingTime = localStorage.getItem("waitingTime");
// Display data

if (token) {
    document.getElementById("tokenNumber").innerText = token;
}

if (department) {
    document.getElementById("department").innerText = department;
}

if (service) {
    document.getElementById("service").innerText = service;
}

if (waitingTime) {
    document.getElementById("waitingTime").innerText = waitingTime;
}


// Go back to home page

function goHome() {
    window.location.href = "QueueLessCampus.html";
}