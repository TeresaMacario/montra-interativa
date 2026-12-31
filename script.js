const topics = {
  lighting: {
    number: "TEMA 01",
    title: "Iluminação",
    description: "A iluminação permite tornar a montra visível, destacar zonas importantes e orientar o olhar de quem a observa. A luz pode ser geral, para iluminar o conjunto, ou de destaque, para chamar a atenção para um ponto específico.",
    intent: "Criar hierarquia visual e dar destaque aos elementos principais, sem iluminar tudo com a mesma intensidade.",
    observe: "Repara na direção da luz, nas zonas mais iluminadas e nas sombras. Pergunta: a luz ajuda a perceber o que é mais importante na composição?",
    question: "Pensa: que elemento destacarias com um foco de luz e porquê?"
  },
  colour: {
    number: "TEMA 02",
    title: "Cor e fundo",
    description: "A cor do fundo influencia a forma como os restantes elementos são vistos. Pode criar contraste, transmitir uma atmosfera e ajudar a organizar visualmente a montra.",
    intent: "Escolher uma combinação de cores coerente com o conceito da montra e garantir que os elementos principais se distinguem do fundo.",
    observe: "Compara a cor do fundo com as cores dos elementos expostos. Verifica se existe contraste suficiente e se a combinação transmite a sensação pretendida.",
    question: "Pensa: um fundo mais claro ou mais escuro ajudaria a destacar melhor os elementos desta montra?"
  },
  supports: {
    number: "TEMA 03",
    title: "Suportes e estruturas",
    description: "Os suportes e as estruturas elevam, organizam e posicionam os elementos de uma montra. Podem ser prateleiras, pedestais, caixas, bases, barras ou estruturas suspensas.",
    intent: "Dar diferentes alturas e níveis de exposição, criar organização e permitir que cada elemento seja observado com clareza.",
    observe: "Identifica as superfícies e estruturas que sustentam os elementos. Repara nas alturas, distâncias e relações entre os vários níveis.",
    question: "Pensa: que suporte poderias acrescentar para criar um nível de exposição diferente?"
  },
  composition: {
    number: "TEMA 04",
    title: "Composição visual",
    description: "A composição visual é a forma como os elementos são distribuídos no espaço da montra. Tem em conta o equilíbrio, o ritmo, as proporções, os alinhamentos e os espaços vazios.",
    intent: "Organizar os elementos para que a montra seja clara, equilibrada e conduza o olhar de quem a observa.",
    observe: "Observa onde estão os elementos maiores e menores, como se relacionam e se o olhar percorre a montra de forma natural. Os espaços vazios também fazem parte da composição.",
    question: "Pensa: para onde olha primeiro e como percorre depois o resto da montra?"
  },
  materials: {
    number: "TEMA 05",
    title: "Materiais e texturas",
    description: "Os materiais e as texturas acrescentam variedade visual e tátil à montra. Madeira, metal, vidro, tecido, papel ou superfícies rugosas e lisas podem reforçar a mensagem pretendida.",
    intent: "Combinar materiais de forma intencional, criando contraste ou continuidade e evitando excesso de elementos.",
    observe: "Procura diferenças entre superfícies lisas, rugosas, brilhantes, mate, transparentes ou opacas. Repara também na forma como refletem ou absorvem a luz.",
    question: "Pensa: que material escolherias para acrescentar contraste sem desviar a atenção?"
  },
  scenography: {
    number: "TEMA 06",
    title: "Cenografia",
    description: "A cenografia constrói o ambiente e o contexto visual da montra. Reúne fundos, painéis, formas, volumes e elementos decorativos para criar uma ideia ou atmosfera.",
    intent: "Criar um cenário coerente que enquadre a exposição e ajude a comunicar um conceito, sem retirar clareza à composição.",
    observe: "Distingue os elementos que formam o cenário dos elementos que estão a ser expostos. Repara como o fundo, os volumes e as formas contribuem para a atmosfera.",
    question: "Pensa: que ambiente ou história parece estar a ser sugerido por esta montra?"
  }
};

const modal = document.getElementById("topicModal");
const modalTitle = document.getElementById("modalTitle");
const modalNumber = document.getElementById("modalNumber");
const modalDescription = document.getElementById("modalDescription");
const modalIntent = document.getElementById("modalIntent");
const modalObserve = document.getElementById("modalObserve");
const modalQuestion = document.getElementById("modalQuestion");
let lastFocusedElement = null;

function openTopic(topicKey) {
  const topic = topics[topicKey];
  if (!topic) return;

  lastFocusedElement = document.activeElement;
  modalNumber.textContent = topic.number;
  modalTitle.textContent = topic.title;
  modalDescription.textContent = topic.description;
  modalIntent.textContent = topic.intent;
  modalObserve.textContent = topic.observe;
  modalQuestion.textContent = topic.question;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeTopic() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => openTopic(button.dataset.topic));
});

modal.querySelectorAll("[data-close]").forEach((element) => {
  element.addEventListener("click", closeTopic);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeTopic();
});
