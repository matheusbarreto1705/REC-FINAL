// ===== Lista com as 10 perguntas do quiz =====
const perguntas = [
  { texto: "1. Em que ano Natal foi fundada?", alternativas: ["1500", "1599", "1822", "1650"], correta: 1 },
  { texto: "2. Qual é o apelido de Natal?", alternativas: ["Cidade Maravilhosa", "Terra da Garoa", "Cidade do Sol"], correta: 2 },
  { texto: "3. Qual duna famosa fica na praia de Ponta Negra?", alternativas: ["Morro do Careca", "Pão de Açúcar", "Morro do Chapéu"], correta: 0 },
  { texto: "4. Qual forte fica na entrada do rio Potengi?", alternativas: ["Forte de Copacabana", "Forte dos Reis Magos", "Forte do Presépio"], correta: 1 },
  { texto: "5. Na Segunda Guerra, Natal ficou conhecida como:", alternativas: ["Trampolim da Vitória", "Porto Seguro", "Capital da Paz"], correta: 0 },
  { texto: "6. Natal é a capital de qual estado?", alternativas: ["Paraíba", "Ceará", "Rio Grande do Norte", "Pernambuco"], correta: 2 },
  { texto: "7. Qual rio corta a cidade de Natal?", alternativas: ["Rio Potengi", "Rio São Francisco", "Rio Capibaribe"], correta: 0 },
  { texto: "8. As Dunas de Genipabu são famosas por qual passeio?", alternativas: ["Passeio de barco a remo", "Passeio de buggy", "Passeio de trem"], correta: 1 },
  { texto: "9. Onde fica o maior cajueiro do mundo?", alternativas: ["Mossoró", "Recife", "Pirangi"], correta: 2 },
  { texto: "10. Qual estádio de Natal foi sede da Copa de 2014?", alternativas: ["Arena das Dunas", "Maracanã", "Castelão"], correta: 0 }
];

// ===== Pegando os elementos do HTML =====
const divPerguntas = document.getElementById("perguntas");
const spanPlacar = document.getElementById("placar");
const spanRespondidas = document.getElementById("respondidas");
const barraProgresso = document.getElementById("progresso");
const mensagemFinal = document.getElementById("mensagem-final");
const btnReiniciar = document.querySelector("#btn-reiniciar");

// ===== Variáveis que mudam (por isso são let) =====
let placar = 0;
let respondidas = 0;

// ===== Cria as perguntas na tela =====
function mostrarPerguntas() {
  divPerguntas.innerHTML = "";

  for (let i = 0; i < perguntas.length; i++) {
    const pergunta = perguntas[i];

    const bloco = document.createElement("div");
    bloco.classList.add("pergunta");

    const titulo = document.createElement("h3");
    titulo.textContent = pergunta.texto;
    bloco.appendChild(titulo);

    // um botão para cada alternativa
    for (let j = 0; j < pergunta.alternativas.length; j++) {
      const botao = document.createElement("button");
      botao.textContent = pergunta.alternativas[j];
      botao.classList.add("alternativa");

      botao.addEventListener("click", function () {
        verificarResposta(botao, bloco, j, pergunta);
      });

      bloco.appendChild(botao);
    }

    // parágrafo vazio que vai mostrar "Certo!" ou "Errado!"
    const feedback = document.createElement("p");
    feedback.classList.add("feedback");
    bloco.appendChild(feedback);

    divPerguntas.appendChild(bloco);
  }
}

// ===== Confere a resposta =====
function verificarResposta(botao, bloco, escolhida, pergunta) {
  const botoes = bloco.querySelectorAll(".alternativa");
  const feedback = bloco.querySelector(".feedback");

  if (escolhida === pergunta.correta) {
    botao.classList.add("certo");
    feedback.textContent = "Certo!";
    feedback.classList.add("texto-certo");
    placar++;
  } else {
    botao.classList.add("errado");
    botoes[pergunta.correta].classList.add("certo");
    feedback.textContent = "Errado! A resposta era: " + pergunta.alternativas[pergunta.correta];
    feedback.classList.add("texto-errado");
  }

  // trava os botões para não responder de novo
  for (let k = 0; k < botoes.length; k++) {
    botoes[k].disabled = true;
  }

  respondidas++;
  atualizarPainel();

  if (respondidas === perguntas.length) {
    mostrarResultado();
  }
}

// ===== Atualiza placar, contador e barra =====
function atualizarPainel() {
  spanPlacar.textContent = placar;
  spanRespondidas.textContent = respondidas;

  const porcentagem = (respondidas / perguntas.length) * 100;
  barraProgresso.style.width = porcentagem + "%";
}

// ===== Mensagem final =====
function mostrarResultado() {
  let comentario = "";

  if (placar === perguntas.length) {
    comentario = " Perfeito! Você é um verdadeiro potiguar!";
  } else if (placar >= 7) {
    comentario = " Muito bem! Você conhece bastante Natal.";
  } else if (placar >= 4) {
    comentario = " Bom! Mas dá para melhorar, leia a página de novo.";
  } else {
    comentario = " Que tal ler a página e tentar outra vez?";
  }

  mensagemFinal.textContent = "Você acertou " + placar + " de " + perguntas.length + "." + comentario;
  mensagemFinal.classList.add("mostrar");
}

// ===== Botão reiniciar =====
btnReiniciar.addEventListener("click", function () {
  placar = 0;
  respondidas = 0;
  atualizarPainel();
  mensagemFinal.textContent = "";
  mensagemFinal.classList.remove("mostrar");
  mostrarPerguntas();
  document.getElementById("quiz").scrollIntoView();
});

// começa o quiz quando a página abre
mostrarPerguntas();