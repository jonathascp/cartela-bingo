
const cartela = document.getElementById("cartela");

function gerarNumeros() {
    const numeros = [];
    while (numeros.length <= 24) {
        const numero = Math.floor(Math.random() * 75) + 1;
        if (numeros.includes(numero) === false) {
            numeros.push(numero);
        }
    }
    numeros[12] = "★";
    
    return numeros;
}

function gerarCartelaSortida() {

    gerarNumeros().forEach(elemento => {
        const numero = document.createElement("button");
        numero.setAttribute("class", "botao");
        numero.innerText = elemento;
        cartela.appendChild(numero);
    })
}

gerarCartelaSortida();

const botoes = document.querySelectorAll(".botao");
botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        if (botao.hasAttribute("clicou") === false) {
            botao.classList.toggle("clicou");
        }

    })
})



