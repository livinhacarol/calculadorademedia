// Array para guardar as notas
let notas = [];

// Elementos do DOM
const formulario = document.getElementById("form-nota");
const inputNota = document.getElementById("nota");
const listaNotas = document.getElementById("lista-notas");
const erro = document.getElementById("erro");
const resultado = document.getElementById("resultado");
const btnLimpar = document.getElementById("btn-limpar");
const btnMedia = document.getElementById("btn-media");

// Adicionar nota
formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    erro.textContent = "";

    let valor = inputNota.value.trim();

    if (valor === "") {
        erro.textContent = "Erro: introduza uma nota.";
        return;
    }

    valor = Number(valor.replace(",", "."));

    if (isNaN(valor)) {
        erro.textContent = "Erro: introduza um número válido.";
        return;
    }

    if (valor < 0 || valor > 20) {
        erro.textContent = "Erro: a nota deve estar entre 0 e 20.";
        return;
    }

    notas.push(valor);

    atualizarLista();

    inputNota.value = "";
    inputNota.focus();
});

// Atualizar lista
function atualizarLista() {

    listaNotas.innerHTML = "";

    for (let i = 0; i < notas.length; i++) {

        const li = document.createElement("li");
        li.textContent = `Nota ${i + 1}: ${notas[i]}`;

        listaNotas.appendChild(li);
    }
}

// Calcular média
btnMedia.addEventListener("click", function () {

    if (notas.length === 0) {
        resultado.textContent = "Não existem notas para calcular a média.";
        return;
    }

    let soma = 0;

    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    const media = soma / notas.length;

    resultado.innerHTML = `
        <strong>Média:</strong> ${media.toFixed(2)}<br>
        <strong>Total de notas:</strong> ${notas.length}
    `;
});

// Limpar notas
btnLimpar.addEventListener("click", function () {

    notas = [];

    listaNotas.innerHTML = "";
    resultado.textContent = "";
    erro.textContent = "";

    inputNota.value = "";
    inputNota.focus();
});

// Tecla ESC limpa o campo
inputNota.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        inputNota.value = "";
        erro.textContent = "";
    }

});