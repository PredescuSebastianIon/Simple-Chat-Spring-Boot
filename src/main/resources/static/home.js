let socket = new SockJS("/websockets");
let stompClient = Stomp.over(socket);

stompClient.connect({}, () => {
    stompClient.subscribe("/topic/messages", (message) => {
        showMessage(message.body);
    });
});

function sendMessage() {
    let messageInput = document.getElementById("message");
    let messageValue =  messageInput.value.trim();
    if (messageValue) {
        stompClient.send("/app/message", {}, messageValue);
        messageInput.value = '';
    }
}

function showMessage(message) {
    let messageDiv = document.getElementById("messages");
    let messageElement = document.createElement("div");
    messageElement.innerText = message;
    messageDiv.append(messageElement);
}
