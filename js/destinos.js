// Página de destinos, filtros por texto, região, tipo e favoritos

const grade = document.getElementById("gradeDestinos");
const campoBusca = document.getElementById("fBusca");
const campoRegiao = document.getElementById("fRegiao");
const chips = document.querySelectorAll("#fTipos .chip");
const contador = document.getElementById("contador");
const semResultado = document.getElementById("semResultado");

for (const chave in REGIOES) campoRegiao.add(new Option(REGIOES[chave].nome, chave));

let tipoEscolhido = "";

// se veio da página inicial com filtros na url, já começa filtrado
const params = new URLSearchParams(window.location.search);
campoBusca.value = params.get("busca") || "";
campoRegiao.value = params.get("regiao") || "";
tipoEscolhido = params.get("tipo") || "";

function marcarChip() {
    chips.forEach(chip => chip.classList.toggle("ativo", chip.dataset.tipo === tipoEscolhido));
}

function filtrar() {
    const termo = campoBusca.value.trim();
    const regiao = campoRegiao.value;
    const favoritos = lerFavoritos();

    const resultado = DESTINOS.filter(d => {
        if (regiao && d.regiao !== regiao) return false;
        if (tipoEscolhido === "favoritos") {
            if (!favoritos.includes(d.id)) return false;
        } else if (tipoEscolhido && d.tipo !== tipoEscolhido) {
            return false;
        }
        if (termo && !combinaComBusca(d, termo)) return false;
        return true;
    });

    // o modal passa a navegar só entre os destinos filtrados
    listaModal = resultado.length ? resultado : DESTINOS;

    grade.innerHTML = "";
    resultado.forEach((d, i) => grade.appendChild(criarCard(d, i)));

    contador.textContent = resultado.length === 1
        ? "1 destino encontrado"
        : resultado.length + " destinos encontrados";

    semResultado.classList.toggle("visivel", resultado.length === 0);

    // deixa a url igual aos filtros, assim dá pra copiar o link e mandar pra alguém
    const novos = new URLSearchParams();
    if (termo) novos.set("busca", termo);
    if (regiao) novos.set("regiao", regiao);
    if (tipoEscolhido) novos.set("tipo", tipoEscolhido);
    const texto = novos.toString();
    history.replaceState(null, "", texto ? "?" + texto : location.pathname);
}

// espera a pessoa parar de digitar um pouquinho antes de filtrar
let esperaDigitacao;
campoBusca.addEventListener("input", () => {
    clearTimeout(esperaDigitacao);
    esperaDigitacao = setTimeout(filtrar, 200);
});

campoRegiao.addEventListener("change", filtrar);

chips.forEach(chip => {
    chip.addEventListener("click", () => {
        tipoEscolhido = chip.dataset.tipo;
        marcarChip();
        filtrar();
    });
});

document.getElementById("limparFiltros").addEventListener("click", () => {
    campoBusca.value = "";
    campoRegiao.value = "";
    tipoEscolhido = "";
    marcarChip();
    filtrar();
});

// se desfavoritar alguém com o filtro de favoritos ligado, ele some da lista
document.addEventListener("favoritosMudaram", () => {
    if (tipoEscolhido === "favoritos") filtrar();
});

// abrir um destino direto pelo link (destinos.html#bonito)
marcarChip();
filtrar();
if (location.hash) {
    const id = location.hash.slice(1);
    if (buscarDestino(id)) abrirModal(id);
}
