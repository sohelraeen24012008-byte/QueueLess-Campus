function generateToken() {

    // Get selected values
    let department = document.getElementById("department").value;
    let service = document.getElementById("service").value;

    // Check selection
    if (department === "" || service === "") {
        alert("Please select Department and Service.");
        return;
    }

    // Generate token number
    let tokenNumber = "A-" + Math.floor(100 + Math.random() * 900);

    // Generate waiting time
    let waitingTime = Math.floor(10 + Math.random() * 20);

    // Save data in browser
    localStorage.setItem("token", tokenNumber);
    localStorage.setItem("department", department);
    localStorage.setItem("service", service);
    localStorage.setItem("waitingTime", waitingTime);

    // Open token page
    window.location.href = "token.html";
}