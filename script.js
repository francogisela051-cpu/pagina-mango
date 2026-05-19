const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

sendBtn.addEventListener("click", () => {

    const mensaje = userInput.value;

    chatBox.innerHTML += `
        <p><strong>Tú:</strong> ${mensaje}</p>
    `;

    chatBox.innerHTML += `
        <p><strong>IA:</strong> Hola 😎</p>
    `;

});