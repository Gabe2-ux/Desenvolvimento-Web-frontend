let segundaAtual;

function iniciarSemana() {
    let hoje = new Date();

    let diaSemana = hoje.getDay();
    let diferenca = (diaSemana === 0 ? -6 : 1 - diaSemana);

    segundaAtual = new Date(hoje);
    segundaAtual.setDate(hoje.getDate() + diferenca);

    atualizarTabela();
}

function atualizarTabela() {
    let ids = ["seg", "ter", "qua", "qui", "sex"];
    let nomes = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

    for (let i = 0; i < 5; i++) {
        let data = new Date(segundaAtual);
        data.setDate(segundaAtual.getDate() + i);

        let dia = data.getDate();
        let mes = "Mar"; // posteriormente há possibilidade de adicionar mais meses

        document.getElementById(ids[i]).innerHTML =
            nomes[i] + "<br>" + dia + " " + mes;
    }
}

function proximaSemana() {
    segundaAtual.setDate(segundaAtual.getDate() + 7);
    atualizarTabela();
}


function semanaAnterior() {
    segundaAtual.setDate(segundaAtual.getDate() - 7);
    atualizarTabela();
}
function agendar(celula) {
    if (celula.innerText !== "Livre") {
        alert("Horário já ocupado!");
        return;
    }

    let nome = prompt("Digite seu nome:");

    if (nome && nome.trim() !== "") {
        celula.innerText = nome;
        celula.style.backgroundColor = "#90ee90";
    }
}

iniciarSemana();
