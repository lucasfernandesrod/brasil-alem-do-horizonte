// Formulário de sugestão: validação, contador de letras e lista salva no navegador

const form = document.getElementById("formSugestao");
const listaEl = document.getElementById("sugestoes");
const vazio = document.getElementById("vazio");
const total = document.getElementById("totalSugestoes");
const btnLimpar = document.getElementById("btnLimpar");
const descricao = document.getElementById("descricao");

const ESTADOS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
    "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

const selectEstado = document.getElementById("estado");
ESTADOS.forEach(uf => selectEstado.add(new Option(uf, uf)));

// botões de tipo (funcionam como radio, mas mais bonitos)
const opcoesTipo = document.getElementById("opcoesTipo");
let tipoMarcado = "";

for (const chave in TIPOS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = TIPOS[chave];
    btn.addEventListener("click", () => {
        tipoMarcado = chave;
        opcoesTipo.querySelectorAll(".chip").forEach(c => c.classList.toggle("ativo", c === btn));
        limparErro(opcoesTipo);
    });
    opcoesTipo.appendChild(btn);
}

descricao.addEventListener("input", () => {
    document.getElementById("letras").textContent = descricao.value.length + "/300";
});

/* ---------- Salvar e ler ---------- */

function lerSugestoes() {
    try {
        return JSON.parse(localStorage.getItem("sugestoes")) || [];
    } catch (erro) {
        return [];
    }
}

function salvarSugestoes(lista) {
    try {
        localStorage.setItem("sugestoes", JSON.stringify(lista));
    } catch (erro) {
        mostrarAviso("Não deu pra salvar no navegador :(");
    }
}

/* ---------- Validação ---------- */

function grupoDe(campo) {
    return campo.closest(".grupo");
}

function mostrarErro(campo, texto) {
    const grupo = grupoDe(campo);
    grupo.classList.add("com-erro");
    grupo.querySelector(".erro").textContent = texto;
}

function limparErro(campo) {
    const grupo = grupoDe(campo);
    grupo.classList.remove("com-erro");
    grupo.querySelector(".erro").textContent = "";
}

function validar() {
    let ok = true;
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const destino = document.getElementById("destino");

    if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Digite pelo menos 3 letras");
        ok = false;
    }
    // regex simples, só pra pegar os erros mais comuns
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        mostrarErro(email, "E-mail inválido");
        ok = false;
    }
    if (destino.value.trim().length < 2) {
        mostrarErro(destino, "Qual é o destino?");
        ok = false;
    }
    if (!selectEstado.value) {
        mostrarErro(selectEstado, "Escolha o estado");
        ok = false;
    }
    if (!tipoMarcado) {
        mostrarErro(opcoesTipo, "Escolha um tipo");
        ok = false;
    }
    if (descricao.value.trim().length < 15) {
        mostrarErro(descricao, "Escreva pelo menos 15 caracteres");
        ok = false;
    }
    return ok;
}

// o erro some assim que a pessoa começa a corrigir
form.querySelectorAll("input, select, textarea").forEach(campo => {
    campo.addEventListener("input", () => limparErro(campo));
});

/* ---------- Envio ---------- */

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validar()) {
        form.classList.remove("tremer");
        void form.offsetWidth;
        form.classList.add("tremer");
        return;
    }

    const sugestao = {
        id: Date.now(),
        nome: document.getElementById("nome").value.trim(),
        destino: document.getElementById("destino").value.trim(),
        estado: selectEstado.value,
        tipo: tipoMarcado,
        descricao: descricao.value.trim(),
        data: new Date().toLocaleDateString("pt-BR")
    };
    // o e-mail só serve pra validar, não guardo pra não ficar exposto na lista

    const lista = lerSugestoes();
    lista.unshift(sugestao);
    salvarSugestoes(lista);

    form.reset();
    tipoMarcado = "";
    opcoesTipo.querySelectorAll(".chip").forEach(c => c.classList.remove("ativo"));
    document.getElementById("letras").textContent = "0/300";

    mostrarAviso("Sugestão enviada! Obrigado ✨");
    mostrarLista(true);
});

/* ---------- Lista ---------- */

function mostrarLista(destacarPrimeira = false) {
    const lista = lerSugestoes();
    listaEl.innerHTML = "";
    total.textContent = lista.length;
    vazio.style.display = lista.length ? "none" : "block";
    btnLimpar.style.display = lista.length ? "inline-block" : "none";

    lista.forEach((s, i) => {
        const card = document.createElement("article");
        card.className = "sugestao";
        if (destacarPrimeira && i === 0) card.classList.add("nova");

        card.innerHTML = `
            <div class="sugestao-topo">
                <h3></h3>
                <button type="button" class="btn-remover" aria-label="Remover">×</button>
            </div>
            <span class="sugestao-meta"></span>
            <p></p>
            <small></small>
        `;
        // textContent em tudo: assim ninguém consegue colocar HTML/script pela sugestão
        card.querySelector("h3").textContent = s.destino;
        card.querySelector(".sugestao-meta").textContent = s.estado + " · " + (TIPOS[s.tipo] || "");
        card.querySelector("p").textContent = s.descricao;
        card.querySelector("small").textContent = "Enviado por " + s.nome + " em " + s.data;

        card.querySelector(".btn-remover").addEventListener("click", () => {
            card.classList.add("saindo");
            // espera a animação terminar pra tirar de verdade
            setTimeout(() => {
                salvarSugestoes(lerSugestoes().filter(item => item.id !== s.id));
                mostrarLista();
            }, 300);
        });

        listaEl.appendChild(card);
    });
}

btnLimpar.addEventListener("click", () => {
    if (confirm("Apagar todas as sugestões?")) {
        salvarSugestoes([]);
        mostrarLista();
    }
});

mostrarLista();
