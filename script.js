// Personaliza aqui as explicações de cada elemento da montra.
const content = {
  bagLeft: {
    category: "ARTIGO · MALA 01",
    title: "Mala de ombro bege",
    lead: "Uma peça clássica, versátil e intemporal.",
    description: "A mala bege foi colocada à esquerda para iniciar a leitura visual da montra. O tom claro transmite elegância e discrição, permitindo que o formato e os detalhes da peça se destaquem.",
    effect: "Pretende-se apresentar uma opção prática para o dia a dia, associada a uma imagem sofisticada e fácil de combinar."
  },
  bagCenter: {
    category: "ARTIGO · MALA 02",
    title: "Mala estruturada castanha",
    lead: "A peça central e protagonista da composição.",
    description: "A mala castanha está posicionada ao centro e numa prateleira mais elevada. Esta posição dá-lhe maior destaque e estabelece uma hierarquia visual entre os três artigos.",
    effect: "Pretende-se atrair primeiro o olhar do visitante para esta peça e valorizar a sua forma, estrutura e acabamento."
  },
  bagRight: {
    category: "ARTIGO · MALA 03",
    title: "Mala de mão castanha",
    lead: "Uma alternativa elegante e funcional.",
    description: "A mala do lado direito completa a composição com uma tonalidade mais escura. O contraste com a mala bege equilibra a paleta de cores e cria variedade na exposição.",
    effect: "Pretende-se mostrar diferentes estilos e utilizações, mantendo uma apresentação coerente e harmoniosa."
  },
  lighting: {
    category: "ILUMINAÇÃO",
    title: "Luz quente de destaque",
    lead: "Valorizar as malas e criar um ambiente acolhedor.",
    description: "Os focos no teto estão orientados para as peças expostas. A luz quente realça os tons castanhos e bege, evidencia texturas e reduz a sensação de frieza do vidro e das superfícies.",
    effect: "Pretende-se conduzir o olhar para os produtos, criar profundidade e transmitir uma atmosfera elegante e convidativa."
  },
  display: {
    category: "ACESSÓRIOS DE EXPOSIÇÃO",
    title: "Prateleiras e suportes",
    lead: "Organizar os artigos e dar destaque a cada mala.",
    description: "As prateleiras claras criam diferentes níveis de exposição. A disposição assimétrica evita uma apresentação demasiado rígida e permite que cada mala tenha espaço visual próprio.",
    effect: "Pretende-se manter a montra simples e organizada, facilitar a observação dos produtos e reforçar a sensação de leveza."
  }
};

const overlay = document.getElementById("overlay");
const closeButton = document.getElementById("close");
const title = document.getElementById("info-title");
const category = document.getElementById("info-category");
const lead = document.getElementById("info-lead");
const description = document.getElementById("info-description");
const effect = document.getElementById("info-effect");
let previousFocus = null;

function openInfo(key, button) {
  const item = content[key];
  if (!item) return;
  previousFocus = button;
  category.textContent = item.category;
  title.textContent = item.title;
  lead.textContent = item.lead;
  description.textContent = item.description;
  effect.textContent = item.effect;
  overlay.hidden = false;
  closeButton.focus();
}
function closeInfo() {
  overlay.hidden = true;
  if (previousFocus) previousFocus.focus();
}
document.querySelectorAll(".hotspot").forEach(button => {
  button.addEventListener("click", () => openInfo(button.dataset.info, button));
});
closeButton.addEventListener("click", closeInfo);
overlay.addEventListener("click", event => {
  if (event.target === overlay) closeInfo();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !overlay.hidden) closeInfo();
});
