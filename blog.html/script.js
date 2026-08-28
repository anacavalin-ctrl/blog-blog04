// Função para alternar o número de reações
function reagir(botao) {
    let contador = botao.querySelector("span");
    let numeroAtual = parseInt(contador.textContent);
    contador.textContent = numeroAtual + 1;
}

// Função para alternar entre Tema Claro e Tema Escuro
function alternarTema() {
    let corpo = document.body;
    let botaoTema = document.getElementById("btn-tema");

    corpo.classList.toggle("modo-escuro");

    if (corpo.classList.contains("modo-escuro")) {
        botaoTema.textContent = "🌙 Modo Claro";
    } else {
        botaoTema.textContent = "☀️ Modo Escuro";
    }
}