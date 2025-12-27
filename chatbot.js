function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.toLowerCase();
    let chatBody = document.getElementById("chat-body");

    chatBody.innerHTML += "<p><b>You:</b> " + message + "</p>";

    let reply = "Sorry, I didn't understand.";

    if (message.includes("hi") || message.includes("hello")) {
        reply = "Hello! Welcome to EduSmart Coaching.";
    } 
    else if (message.includes("courses")) {
        reply = "We offer Science, Engineering Entrance, and Programming courses.";
    }
    else if (message.includes("contact")) {
        reply = "You can contact us at info@edusmartcoaching.com";
    }
    else if (message.includes("fees")) {
        reply = "Our fees are affordable. Please contact us for details.";
    }

    chatBody.innerHTML += "<p><b>Bot:</b> " + reply + "</p>";
    input.value = "";
}