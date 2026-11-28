// Coisas usadas em todas as páginas, menu, busca, modal, favoritos, animações de rolagem...

const header = document.querySelector(".header");
const progresso = document.querySelector(".barra-progresso");
const btnTopo = document.querySelector(".btn-topo");

/* ---------- Cabeçalho e rolagem ---------- */

function aoRolar() {
    const rolado = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;

    // no início da home o menu fica transparente por cima da foto
    header.classList.toggle("rolado", rolado > 40);

    if (progresso) progresso.style.width = (total > 0 ? (rolado / total) * 100 : 0) + "%";
    if (btnTopo) btnTopo.classList.toggle("visivel", rolado > 600);
}

window.addEventListener("scroll", aoRolar);
aoRolar();

if (btnTopo) {
    btnTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Menu no celular ---------- */

const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");

btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.classList.toggle("aberto", aberto);
    btnMenu.setAttribute("aria-expanded", aberto);
    document.body.classList.toggle("sem-rolagem", aberto);
});

// fecha o menu quando clica em algum link
menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
        btnMenu.classList.remove("aberto");
        document.body.classList.remove("sem-rolagem");
    });
});

/* ---------- Favoritos (ficam salvos no navegador) ---------- */

function lerFavoritos() {
    try {
        return JSON.parse(localStorage.getItem("favoritos")) || [];
    } catch (erro) {
        return [];
    }
}

function ehFavorito(id) {
    return lerFavoritos().includes(id);
}

function alternarFavorito(id) {
    let favoritos = lerFavoritos();
    const destino = buscarDestino(id);

    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(f => f !== id);
        mostrarAviso(destino.nome + " saiu dos favoritos");
    } else {
        favoritos.push(id);
        mostrarAviso(destino.nome + " foi para os favoritos ♥");
    }

    try {
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    } catch (erro) {
        // se o navegador bloquear o localStorage, só não salva
    }

    // atualiza todos os corações desse destino que estiverem na tela
    document.querySelectorAll('[data-favorito="' + id + '"]').forEach(btn => {
        btn.classList.toggle("ativo", favoritos.includes(id));
    });

    document.dispatchEvent(new CustomEvent("favoritosMudaram"));
}

/* ---------- Aviso (toast) no lugar do alert() ---------- */

let timerAviso;

function mostrarAviso(texto) {
    let aviso = document.querySelector(".aviso");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.className = "aviso";
        document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.classList.add("visivel");

    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => aviso.classList.remove("visivel"), 2800);
}

/* ---------- Imagem com plano B ---------- */

// se a foto não carregar, aparece um fundo colorido com o nome no lugar do ícone de imagem quebrada
function colocarImagem(img, caminho, destino) {
    img.src = caminho;
    img.alt = destino.nome;
    img.loading = "lazy";
    img.addEventListener("error", () => {
        const caixa = img.parentElement;
        caixa.classList.add("sem-foto");
        caixa.style.setProperty("--cor-regiao", REGIOES[destino.regiao].cor);
        caixa.dataset.nome = destino.nome;
        img.remove();
    });
}

// foto grande do topo das páginas internas: se não existir, fica só o degradê de fundo
document.querySelectorAll(".pagina-hero > img").forEach(img => {
    if (img.complete && img.naturalWidth === 0) img.remove();
    else img.addEventListener("error", () => img.remove());
});

/* ---------- Card de destino ---------- */

function criarCard(destino, ordem = 0) {
    const card = document.createElement("article");
    card.className = "card-destino";
    card.style.setProperty("--atraso", (ordem * 70) + "ms");

    card.innerHTML = `
        <div class="card-foto">
            <img>
            <span class="card-tipo">${TIPOS[destino.tipo]}</span>
            <button class="btn-favorito" type="button" data-favorito="${destino.id}" aria-label="Favoritar">
                <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>
            </button>
        </div>
        <div class="card-info">
            <span class="card-local">${REGIOES[destino.regiao].nome} · ${destino.estado}</span>
            <h3></h3>
            <p></p>
            <span class="card-link">Ver destino <span>→</span></span>
        </div>
    `;

    // textos entram com textContent pra não ter problema com aspas
    card.querySelector("h3").textContent = destino.nome;
    card.querySelector("p").textContent = destino.resumo;
    colocarImagem(card.querySelector("img"), destino.img, destino);

    const btnFav = card.querySelector(".btn-favorito");
    btnFav.classList.toggle("ativo", ehFavorito(destino.id));
    btnFav.addEventListener("click", (e) => {
        e.stopPropagation(); // senão abre o modal junto
        alternarFavorito(destino.id);
    });

    card.addEventListener("click", () => abrirModal(destino.id));

    // efeito 3D leve seguindo o mouse
    card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");

    return card;
}

/* ---------- Modal com os detalhes ---------- */

let listaModal = DESTINOS; // a página de destinos troca isso pela lista filtrada
let posicaoModal = 0;

const modal = document.createElement("div");
modal.className = "modal";
modal.innerHTML = `
    <div class="modal-caixa" role="dialog" aria-modal="true">
        <button class="modal-fechar" type="button" aria-label="Fechar">×</button>
        <div class="modal-foto"><img></div>
        <div class="modal-texto">
            <span class="modal-local"></span>
            <h2></h2>
            <div class="modal-tags"></div>
            <p></p>
            <div class="modal-acoes">
                <button class="btn btn-contorno modal-fav" type="button"></button>
                <div class="modal-setas">
                    <button type="button" class="seta-anterior" aria-label="Anterior">‹</button>
                    <button type="button" class="seta-proxima" aria-label="Próximo">›</button>
                </div>
            </div>
        </div>
    </div>
`;
document.body.appendChild(modal);

function abrirModal(id) {
    posicaoModal = listaModal.findIndex(d => d.id === id);
    if (posicaoModal === -1) {
        // destino fora da lista atual (ex: veio da busca do menu)
        listaModal = DESTINOS;
        posicaoModal = DESTINOS.findIndex(d => d.id === id);
    }
    preencherModal();
    modal.classList.add("aberto");
    document.body.classList.add("sem-rolagem");
}

function preencherModal() {
    const d = listaModal[posicaoModal];
    const caixaFoto = modal.querySelector(".modal-foto");

    // recria a imagem toda vez pra animação rodar de novo
    caixaFoto.className = "modal-foto";
    caixaFoto.innerHTML = "<img>";
    colocarImagem(caixaFoto.querySelector("img"), d.img, d);

    modal.querySelector(".modal-local").textContent = `${TIPOS[d.tipo]} · ${REGIOES[d.regiao].nome} · ${d.estado}`;
    modal.querySelector("h2").textContent = d.nome;
    modal.querySelector(".modal-texto p").textContent = d.texto;

    const tags = modal.querySelector(".modal-tags");
    tags.innerHTML = "";
    d.tags.forEach(t => {
        const span = document.createElement("span");
        span.textContent = t;
        tags.appendChild(span);
    });

    const btnFav = modal.querySelector(".modal-fav");
    btnFav.dataset.favorito = d.id;
    btnFav.classList.toggle("ativo", ehFavorito(d.id));
    atualizarTextoFav();

    modal.querySelector(".modal-texto").classList.remove("trocando");
    void modal.offsetWidth; // truque pra reiniciar a animação do CSS
    modal.querySelector(".modal-texto").classList.add("trocando");
}

function atualizarTextoFav() {
    const btnFav = modal.querySelector(".modal-fav");
    btnFav.textContent = btnFav.classList.contains("ativo") ? "♥ Nos favoritos" : "♡ Favoritar";
}

function fecharModal() {
    modal.classList.remove("aberto");
    document.body.classList.remove("sem-rolagem");
}

function andarModal(passo) {
    // o % faz voltar pro começo quando chega no fim
    posicaoModal = (posicaoModal + passo + listaModal.length) % listaModal.length;
    preencherModal();
}

modal.querySelector(".modal-fechar").addEventListener("click", fecharModal);
modal.querySelector(".seta-anterior").addEventListener("click", () => andarModal(-1));
modal.querySelector(".seta-proxima").addEventListener("click", () => andarModal(1));
modal.querySelector(".modal-fav").addEventListener("click", () => {
    alternarFavorito(listaModal[posicaoModal].id);
    atualizarTextoFav();
});

// clicar fora da caixa fecha
modal.addEventListener("click", (e) => {
    if (e.target === modal) fecharModal();
});

document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("aberto")) return;
    if (e.key === "Escape") fecharModal();
    if (e.key === "ArrowRight") andarModal(1);
    if (e.key === "ArrowLeft") andarModal(-1);
});

/* ---------- Busca do menu ---------- */

// tira os acentos pra "sao paulo" achar "São Paulo"
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function combinaComBusca(destino, termo) {
    const onde = [destino.nome, destino.estado, REGIOES[destino.regiao].nome, TIPOS[destino.tipo], ...destino.tags].join(" ");
    return normalizar(onde).includes(normalizar(termo));
}

const formBusca = document.querySelector(".busca");

if (formBusca) {
    const campo = formBusca.querySelector("input");
    const sugestoes = formBusca.querySelector(".busca-sugestoes");

    campo.addEventListener("input", () => {
        const termo = campo.value.trim();
        sugestoes.innerHTML = "";

        if (termo.length < 2) {
            sugestoes.classList.remove("aberta");
            return;
        }

        const achados = DESTINOS.filter(d => combinaComBusca(d, termo)).slice(0, 5);

        if (achados.length === 0) {
            sugestoes.innerHTML = '<li class="nada">Nenhum destino encontrado</li>';
        }

        achados.forEach(d => {
            const item = document.createElement("li");
            item.innerHTML = "<strong></strong><small></small>";
            item.querySelector("strong").textContent = d.nome;
            item.querySelector("small").textContent = REGIOES[d.regiao].nome + " · " + d.estado;
            item.addEventListener("click", () => {
                sugestoes.classList.remove("aberta");
                campo.value = "";
                abrirModal(d.id);
            });
            sugestoes.appendChild(item);
        });

        sugestoes.classList.add("aberta");
    });

    // Enter leva pra página de destinos já filtrada
    formBusca.addEventListener("submit", (e) => {
        e.preventDefault();
        const termo = campo.value.trim();
        if (termo) window.location.href = "destinos.html?busca=" + encodeURIComponent(termo);
    });

    document.addEventListener("click", (e) => {
        if (!formBusca.contains(e.target)) sugestoes.classList.remove("aberta");
    });
}

/* ---------- Elementos que aparecem ao rolar ---------- */

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target); // anima só uma vez
        }
    });
}, { threshold: 0.15 });

function observarRevelar(raiz = document) {
    raiz.querySelectorAll(".revelar:not(.visivel)").forEach(el => observador.observe(el));
}

observarRevelar();
