/* ==========================================
   CURRENT DATE & TIME
========================================== */

function showDateTime() {

    let today = new Date();

    document.getElementById("datetime").innerHTML =
        "<h3>Current Date & Time</h3>" +
        today.toLocaleString();

}

setInterval(showDateTime, 1000);



/* ==========================================
   MEMBERSHIP COLLAPSE
========================================== */

function toggleMembership() {

    let section = document.getElementById("membershipContent");

    if (section.style.display === "block") {

        section.style.display = "none";

    } else {

        section.style.display = "block";

    }

}



/* ==========================================
   PLANT MATCHMAKER QUIZ
========================================== */

function recommendPlant() {

    let sunlight =
        document.querySelector('input[name="sunlight"]:checked');

    let care =
        document.querySelector('input[name="care"]:checked');

    let pet =
        document.querySelector('input[name="pet"]:checked');

    let result = document.getElementById("recommendation");

    if (!sunlight || !care || !pet) {

        result.innerHTML =
            "<strong>Please answer all questions.</strong>";

        return;

    }

    let plant = "";

    if (
        sunlight.value === "Low" &&
        care.value === "Easy" &&
        pet.value === "Yes"
    ) {

        plant = "Parlor Palm";

    }

    else if (
        sunlight.value === "Medium" &&
        care.value === "Easy"
    ) {

        plant = "Spider Plant";

    }

    else if (
        sunlight.value === "High" &&
        care.value === "Easy"
    ) {

        plant = "Snake Plant";

    }

    else if (
        sunlight.value === "High" &&
        care.value === "Medium"
    ) {

        plant = "Monstera";

    }

    else if (
        sunlight.value === "Medium" &&
        care.value === "Hard"
    ) {

        plant = "Fiddle Leaf Fig";

    }

    else {

        plant = "Peace Lily";

    }

    result.innerHTML =
        "<h3>Recommended Plant</h3>" +
        "<p>" + plant + "</p>";

}



/* ==========================================
   CONTACT FORM
========================================== */

function submitForm(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

}



/* ==========================================
   LIVE CHAT (Simple Front-End)
========================================== */

function sendMessage() {

    let input = document.getElementById("chatInput");

    let chatArea = document.getElementById("chatArea");

    if (input.value.trim() == "") {

        return;

    }

    chatArea.innerHTML +=
        "<div class='chat-message'><strong>You:</strong> "
        + input.value +
        "</div>";

    chatArea.innerHTML +=
        "<div class='chat-message'><strong>Plant Specialist:</strong> Thank you! We'll help you choose the perfect plant.</div>";

    input.value = "";

}



/* ==========================================
   PAGE LOAD
========================================== */

window.onload = function () {

    showDateTime();

};