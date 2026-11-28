// Tudo que é só da página inicial, carrossel, contadores, regiões e quiz

/* ---------- Carrossel do topo ---------- */

const areaSlides = document.querySelector(".hero-slides");
const areaMiniaturas = document.querySelector(".hero-miniaturas");
const areaPontos = document.querySelector(".hero-pontos");
const nomeSlide = document.getElementById("slideNome");

let slideAtual = 0;
let timerSlide;

SLIDES.forEach((slide, i) => {
    const destino = buscarDestino(slide.destino);

    const div = document.createElement("div");
    div.className = "slide";
    div.innerHTML = "<img>";
    colocarImagem(div.querySelector("img"), slide.img, destino);
    areaSlides.appendChild(div);

    const mini = document.createElement("button");
    mini.type = "button";
    mini.className = "miniatura";
    mini.setAttribute("aria-label", destino.nome);
    mini.innerHTML = "<img>";
    colocarImagem(mini.querySelector("img"), slide.img, destino);
    mini.addEventListener("click", () => irParaSlide(i));
    areaMiniaturas.appendChild(mini);

    const ponto = document.createElement("button");
    ponto.type = "button";
    ponto.setAttribute("aria-label", "Foto " + (i + 1));
    ponto.addEventListener("click", () => irParaSlide(i));
    areaPontos.appendChild(ponto);
});

function irParaSlide(numero) {
    slideAtual = (numero + SLIDES.length) % SLIDES.length;

    areaSlides.querySelectorAll(".slide").forEach((s, i) => s.classList.toggle("ativo", i === slideAtual));
    areaMiniaturas.querySelectorAll(".miniatura").forEach((m, i) => m.classList.toggle("ativo", i === slideAtual));
    areaPontos.querySelectorAll("button").forEach((p, i) => p.classList.toggle("ativo", i === slideAtual));

    const destino = buscarDestino(SLIDES[slideAtual].destino);
    nomeSlide.classList.remove("trocando");
    void nomeSlide.offsetWidth;
    nomeSlide.textContent = destino.nome + " · " + destino.estado;
    nomeSlide.classList.add("trocando");

    // toda vez que troca (sozinho ou no clique) o tempo recomeça,
    // assim não pula de foto logo depois que a pessoa clicou
    clearInterval(timerSlide);
    timerSlide = setInterval(() => irParaSlide(slideAtual + 1), 6000);
}

document.querySelector(".hero-seta.anterior").addEventListener("click", () => irParaSlide(slideAtual - 1));
document.querySelector(".hero-seta.proxima").addEventListener("click", () => irParaSlide(slideAtual + 1));
document.getElementById("btnVerSlide").addEventListener("click", () => abrirModal(SLIDES[slideAtual].destino));

// arrastar o dedo no celular também troca a foto
let toqueInicio = null;
const hero = document.querySelector(".hero");
hero.addEventListener("touchstart", (e) => toqueInicio = e.touches[0].clientX, { passive: true });
hero.addEventListener("touchend", (e) => {
    if (toqueInicio === null) return;
    const distancia = e.changedTouches[0].clientX - toqueInicio;
    if (Math.abs(distancia) > 50) irParaSlide(slideAtual + (distancia < 0 ? 1 : -1));
    toqueInicio = null;
});

irParaSlide(0);

/* ---------- Busca rápida ---------- */

const selRegiao = document.getElementById("rRegiao");
const selTipo = document.getElementById("rTipo");

for (const chave in REGIOES) selRegiao.add(new Option(REGIOES[chave].nome, chave));
for (const chave in TIPOS) selTipo.add(new Option(TIPOS[chave], chave));

// o form já manda pra destinos.html?regiao=...&tipo=...&busca=...
// só tiro os campos vazios pra url não ficar cheia de "="
document.querySelector(".busca-rapida").addEventListener("submit", (e) => {
    e.preventDefault();
    const params = new URLSearchParams(new FormData(e.target));
    for (const [chave, valor] of [...params]) {
        if (!valor.trim()) params.delete(chave);
    }
    const texto = params.toString();
    window.location.href = "destinos.html" + (texto ? "?" + texto : "");
});

/* ---------- Contadores ---------- */

function contar(el) {
    const alvo = Number(el.dataset.contar);
    const sufixo = el.dataset.sufixo || "";
    const duracao = 1600;
    const inicio = performance.now();

    function passo(agora) {
        const t = Math.min((agora - inicio) / duracao, 1);
        const suave = 1 - Math.pow(1 - t, 3); // começa rápido e vai freando
        el.textContent = Math.round(alvo * suave).toLocaleString("pt-BR") + sufixo;
        if (t < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
}

const observaNumeros = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            contar(entrada.target);
            observaNumeros.unobserve(entrada.target);
        }
    });
}, { threshold: 0.6 });

document.querySelectorAll("[data-contar]").forEach(el => observaNumeros.observe(el));

/* ---------- Destaques ---------- */

const escolhidos = ["fernando-de-noronha", "lencois-maranhenses", "bonito", "rio-de-janeiro", "cataratas-do-iguacu", "chapada-diamantina"];
const gradeDestaques = document.getElementById("gradeDestaques");

escolhidos.forEach((id, i) => {
    const card = criarCard(buscarDestino(id), i);
    card.classList.add("revelar");
    gradeDestaques.appendChild(card);
});
observarRevelar(gradeDestaques);

/* ---------- Regiões em abas ---------- */

const abas = document.querySelector(".abas");
const secaoRegioes = document.querySelector(".regioes");
const listaRegiao = document.getElementById("regiaoLista");

Object.keys(REGIOES).forEach((chave, i) => {
    const aba = document.createElement("button");
    aba.type = "button";
    aba.className = "aba";
    aba.textContent = REGIOES[chave].nome;
    aba.setAttribute("role", "tab");
    aba.addEventListener("click", () => mostrarRegiao(chave));
    abas.appendChild(aba);
});

function mostrarRegiao(chave) {
    const regiao = REGIOES[chave];

    abas.querySelectorAll(".aba").forEach(aba => {
        aba.classList.toggle("ativa", aba.textContent === regiao.nome);
    });

    // a cor de fundo da seção muda conforme a região
    secaoRegioes.style.setProperty("--cor-regiao", regiao.cor);

    document.getElementById("regiaoNome").textContent = regiao.nome;
    document.getElementById("regiaoFrase").textContent = regiao.frase;
    document.getElementById("regiaoLink").href = "destinos.html?regiao=" + chave;

    listaRegiao.innerHTML = "";
    DESTINOS.filter(d => d.regiao === chave).forEach((d, i) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "item-regiao";
        item.style.setProperty("--atraso", (i * 80) + "ms");
        item.innerHTML = '<div class="item-foto"><img></div><div><strong></strong><small></small></div>';
        colocarImagem(item.querySelector("img"), d.img, d);
        item.querySelector("strong").textContent = d.nome;
        item.querySelector("small").textContent = TIPOS[d.tipo] + " · " + d.estado;
        item.addEventListener("click", () => abrirModal(d.id));
        listaRegiao.appendChild(item);
    });
}

mostrarRegiao("nordeste");

/* ---------- Quiz ---------- */

// cada resposta soma ponto pra um tipo de viagem ou pra um "clima" (grupo de regiões)
const PERGUNTAS = [
    {
        texto: "Que paisagem mais te chama atenção?",
        opcoes: [
            { texto: "Mar azul e areia branca", tipo: "praia" },
            { texto: "Cachoeira, trilha e muito verde", tipo: "natureza" },
            { texto: "Prédios, museus e história", tipo: "cidade" }
        ]
    },
    {
        texto: "Como seria sua viagem perfeita?",
        opcoes: [
            { texto: "Descansar e não fazer nada", tipo: "praia" },
            { texto: "Aventura e contato com a natureza", tipo: "natureza" },
            { texto: "Passear, comer bem e conhecer gente", tipo: "cidade" }
        ]
    },
    {
        texto: "E o clima?",
        opcoes: [
            { texto: "Calor o ano inteiro", regioes: ["nordeste", "norte"] },
            { texto: "Nem tão quente, nem tão frio", regioes: ["sudeste", "centro-oeste"] },
            { texto: "Um friozinho é bom demais", regioes: ["sul"] }
        ]
    }
];

let perguntaAtual = 0;
let pontos = {};
let regioesEscolhidas = [];

const quizCorpo = document.querySelector(".quiz-corpo");
const quizResultado = document.querySelector(".quiz-resultado");
const barraQuiz = document.querySelector(".quiz-progresso span");

function mostrarPergunta() {
    const p = PERGUNTAS[perguntaAtual];
    barraQuiz.style.width = (perguntaAtual / PERGUNTAS.length) * 100 + "%";

    quizCorpo.querySelector(".quiz-pergunta").textContent = p.texto;
    const opcoes = quizCorpo.querySelector(".quiz-opcoes");
    opcoes.innerHTML = "";

    p.opcoes.forEach((op, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opcao";
        btn.style.setProperty("--atraso", (i * 90) + "ms");
        btn.textContent = op.texto;
        btn.addEventListener("click", () => responder(op));
        opcoes.appendChild(btn);
    });
}

function responder(opcao) {
    if (opcao.tipo) pontos[opcao.tipo] = (pontos[opcao.tipo] || 0) + 1;
    if (opcao.regioes) regioesEscolhidas = opcao.regioes;

    perguntaAtual++;
    if (perguntaAtual < PERGUNTAS.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    barraQuiz.style.width = "100%";

    // tipo com mais pontos (se empatar fica o primeiro)
    const tipoVencedor = Object.keys(pontos).sort((a, b) => pontos[b] - pontos[a])[0];

    let opcoes = DESTINOS.filter(d => d.tipo === tipoVencedor && regioesEscolhidas.includes(d.regiao));
    if (opcoes.length === 0) opcoes = DESTINOS.filter(d => d.tipo === tipoVencedor);

    // sorteia um entre os que combinam, pra não dar sempre o mesmo
    const destino = opcoes[Math.floor(Math.random() * opcoes.length)];

    const caixa = quizResultado.querySelector(".quiz-card");
    caixa.innerHTML = "";
    caixa.appendChild(criarCard(destino));

    quizCorpo.classList.add("escondido");
    quizResultado.classList.add("visivel");
}

document.getElementById("quizDeNovo").addEventListener("click", () => {
    perguntaAtual = 0;
    pontos = {};
    regioesEscolhidas = [];
    quizResultado.classList.remove("visivel");
    quizCorpo.classList.remove("escondido");
    mostrarPergunta();
});

mostrarPergunta();
