let hasKey = false;

const storyText = document.getElementById("story-text");
const choicesContainer = document.getElementById("choices-container");

function makeChoice(option) {
    if (option === 1) {
        if (!hasKey) {
            hasKey = true;
            storyText.innerText = "Você se aproxima da mesa e encontra uma chave enferrujada dentro de uma gaveta emperrada. Você pegou a chave!";
        } else {
            storyText.innerText = "Não há mais nada de útil na mesa.";
        }
        updateChoices();
    } 
    else if (option === 2) {
        if (hasKey) {
            storyText.innerText = "Você insere a chave na fechadura... A porta se abre devagar rangendo. Você corre para a liberdade! (Você Venceu)";
            choicesContainer.innerHTML = `<button class="btn" onclick="restartGame()">Jogar Novamente</button>`;
        } else {
            storyText.innerText = "A porta está trancada firmemente. Você precisa de uma chave.";
            updateChoices();
        }
    } 
    else if (option === 3) {
        storyText.innerText = "Você se abaixa para olhar debaixo da cama... Algo vermelho brilha na escuridão e puxa você brutalmente para baixo! (Fim de Jogo)";
        choicesContainer.innerHTML = `<button class="btn" onclick="restartGame()">Tentar Novamente</button>`;
    }
}

function updateChoices() {
    choicesContainer.innerHTML = `
        <button class="btn" onclick="makeChoice(1)">Examinar a mesa</button>
        <button class="btn" onclick="makeChoice(2)">Tentar abrir a porta</button>
        <button class="btn" onclick="makeChoice(3)">Olhar debaixo da cama</button>
    `;
}

function restartGame() {
    hasKey = false;
    storyText.innerText = "Você acorda em uma sala fria e escura. O cheiro de mofo é forte. Há uma porta trancada à sua frente e uma mesa caindo aos pedaços no canto.";
    updateChoices();
}