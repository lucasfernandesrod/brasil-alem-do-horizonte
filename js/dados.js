// Todos os destinos do site ficam aqui.
// Antes cada página tinha o HTML escrito na mão, agora as páginas montam os cards a partir dessa lista.
// Pra adicionar um destino novo é só copiar um bloco e mudar os dados.

const DESTINOS = [
    {
        id: "fernando-de-noronha",
        nome: "Fernando de Noronha",
        estado: "PE",
        regiao: "nordeste",
        tipo: "praia",
        img: "imagens/praias/Praia do Sancho — Fernando de Noronha (PE).jpg",
        resumo: "Arquipélago com águas cristalinas e a famosa Praia do Sancho.",
        texto: "Arquipélago vulcânico no Atlântico, com a Praia do Sancho, eleita várias vezes a melhor praia do Brasil. Cercada por falésias, tem águas transparentes, golfinhos, tartarugas e vida marinha incrível. É Patrimônio Natural da UNESCO.",
        tags: ["Mergulho", "Vida marinha", "UNESCO"]
    },
    {
        id: "maragogi",
        nome: "Maragogi",
        estado: "AL",
        regiao: "nordeste",
        tipo: "praia",
        img: "imagens/praias/Maragogi — Alagoas.png",
        resumo: "O \"Caribe Brasileiro\", com piscinas naturais e recifes de coral.",
        texto: "Conhecida como o \"Caribe Brasileiro\", Maragogi encanta com suas piscinas naturais, recifes de coral e águas mornas e cristalinas. Ideal para mergulho e snorkeling.",
        tags: ["Piscinas naturais", "Snorkel"]
    },
    {
        id: "bertioga",
        nome: "Praia do Boqueirão, Bertioga",
        estado: "SP",
        regiao: "sudeste",
        tipo: "praia",
        img: "imagens/praias/Praia do Boqueirão — Bertioga (SP).jpg",
        resumo: "Praia tranquila no litoral paulista, cercada pela Mata Atlântica.",
        texto: "Uma praia tranquila no litoral paulista, cercada pela Mata Atlântica. Águas calmas, ideal para famílias, com boa infraestrutura e contato com a natureza preservada.",
        tags: ["Família", "Mata Atlântica"]
    },
    {
        id: "florianopolis",
        nome: "Florianópolis",
        estado: "SC",
        regiao: "sul",
        tipo: "praia",
        img: "imagens/Regiões/sul/Florianópolis (SC).jpeg",
        resumo: "A Ilha da Magia, com dezenas de praias, dunas e lagoas.",
        texto: "A Ilha da Magia tem dezenas de praias, dunas, lagoas e uma vida noturna animada. A Ponte Hercílio Luz e a cultura açoriana são marcas da cidade.",
        tags: ["Ilha", "Vida noturna"]
    },
    {
        id: "alter-do-chao",
        nome: "Alter do Chão",
        estado: "PA",
        regiao: "norte",
        tipo: "praia",
        img: "imagens/Regiões/norte/Alter do Chão — Santarém (PA).jpg",
        resumo: "O \"Caribe Amazônico\", com praias de areia branca no rio Tapajós.",
        texto: "Distrito de Santarém conhecido como \"o Caribe Amazônico\". Tem ilhas de areia branca no meio do rio Tapajós, águas azuis e uma natureza exuberante que atrai turistas do mundo inteiro.",
        tags: ["Praia de rio", "Amazônia"]
    },
    {
        id: "lencois-maranhenses",
        nome: "Lençóis Maranhenses",
        estado: "MA",
        regiao: "nordeste",
        tipo: "natureza",
        img: "imagens/Regiões/nordeste/Lençois Maranhenses.jpg",
        resumo: "Dunas brancas e lagoas cristalinas formando uma paisagem única.",
        texto: "Dunas brancas e lagoas de água doce cristalina formam uma paisagem surreal no Maranhão. Um fenômeno natural que atrai viajantes do mundo todo, principalmente entre junho e setembro, quando as lagoas estão cheias.",
        tags: ["Dunas", "Lagoas"]
    },
    {
        id: "chapada-diamantina",
        nome: "Chapada Diamantina",
        estado: "BA",
        regiao: "nordeste",
        tipo: "natureza",
        img: "imagens/Regiões/nordeste/Chapada Diamantina (BA).jpg",
        resumo: "Cachoeiras, grutas e montanhas no coração da Bahia.",
        texto: "Serra com cachoeiras, grutas, rios e montanhas na Bahia. Destino de trilhas e ecoturismo, com paisagens como o Morro do Pai Inácio e a Cachoeira da Fumaça.",
        tags: ["Trilhas", "Cachoeiras"]
    },
    {
        id: "jalapao",
        nome: "Jalapão",
        estado: "TO",
        regiao: "norte",
        tipo: "natureza",
        img: "imagens/Regiões/norte/jalapao.jpg",
        resumo: "Fervedouros, dunas douradas e cachoeiras no Tocantins.",
        texto: "Destino de ecoturismo no Tocantins. Os fervedouros (nascentes onde a força da água não deixa a gente afundar), as dunas douradas, as cachoeiras e as chapadas formam uma paisagem única no coração do Brasil.",
        tags: ["Fervedouros", "Aventura"]
    },
    {
        id: "floresta-amazonica",
        nome: "Floresta Amazônica",
        estado: "AM",
        regiao: "norte",
        tipo: "natureza",
        img: "imagens/natureza/Floresta Amazônica.png",
        resumo: "A maior floresta tropical do mundo.",
        texto: "A maior floresta tropical do mundo, cobrindo quase metade do território brasileiro. Lar de milhares de espécies de animais e plantas, rios imensos e povos indígenas que preservam tradições milenares.",
        tags: ["Biodiversidade", "Rios"]
    },
    {
        id: "pantanal",
        nome: "Pantanal",
        estado: "MS",
        regiao: "centro-oeste",
        tipo: "natureza",
        img: "imagens/natureza/Pantanal — Mato Grosso do Sul.jpg",
        resumo: "A maior planície alagável do mundo, lar das onças-pintadas.",
        texto: "A maior planície alagável do mundo. Durante a seca, os animais se concentram em lagoas rasas, o que torna mais fácil ver onças-pintadas, jacarés, tuiuiús e capivaras.",
        tags: ["Fauna", "Safári"]
    },
    {
        id: "bonito",
        nome: "Bonito",
        estado: "MS",
        regiao: "centro-oeste",
        tipo: "natureza",
        img: "imagens/Regiões/centro-oeste/Bonito (MS).jpg",
        resumo: "Rios de água transparente, grutas e flutuação.",
        texto: "Referência em ecoturismo no Brasil. Águas cristalinas, flutuação em rios, grutas e mergulho em nascentes como o Rio da Prata e a Gruta do Lago Azul.",
        tags: ["Flutuação", "Grutas"]
    },
    {
        id: "cataratas-do-iguacu",
        nome: "Cataratas do Iguaçu",
        estado: "PR",
        regiao: "sul",
        tipo: "natureza",
        img: "imagens/natureza/Cataratas do Iguaçu — Foz do Iguaçu (PR).jpg",
        resumo: "Cerca de 275 quedas d'água em plena Mata Atlântica.",
        texto: "Um conjunto de cerca de 275 quedas d'água em meio à Mata Atlântica, em Foz do Iguaçu. A Garganta do Diabo é o ponto mais impressionante, com quedas de até 80 metros. Patrimônio Natural da UNESCO.",
        tags: ["Quedas d'água", "UNESCO"]
    },
    {
        id: "caparao",
        nome: "Parque Nacional do Caparaó",
        estado: "MG/ES",
        regiao: "sudeste",
        tipo: "natureza",
        img: "imagens/Regiões/sudeste/Parque Nacional do Caparaó (ES).jpeg",
        resumo: "Casa do Pico da Bandeira, o terceiro ponto mais alto do Brasil.",
        texto: "Lar do Pico da Bandeira, o terceiro ponto mais alto do Brasil. Trilhas, nascentes, floresta de altitude e vistas espetaculares da Serra do Caparaó.",
        tags: ["Montanha", "Trilhas"]
    },
    {
        id: "rio-de-janeiro",
        nome: "Rio de Janeiro",
        estado: "RJ",
        regiao: "sudeste",
        tipo: "cidade",
        img: "imagens/cidades/Rio de Janeiro (RJ).jpg",
        resumo: "A Cidade Maravilhosa, entre montanhas e mar.",
        texto: "A Cidade Maravilhosa combina praias famosas como Copacabana e Ipanema com montanhas, o Pão de Açúcar e o Cristo Redentor, uma das 7 maravilhas do mundo moderno. Tem carnaval, samba e uma vida cultural intensa.",
        tags: ["Cristo Redentor", "Praias"]
    },
    {
        id: "sao-paulo",
        nome: "São Paulo",
        estado: "SP",
        regiao: "sudeste",
        tipo: "cidade",
        img: "imagens/cidades/São Paulo (SP).jpg",
        resumo: "A maior cidade da América do Sul.",
        texto: "A maior cidade da América do Sul. Centro financeiro, cultural e gastronômico, com museus, parques como o Ibirapuera e uma diversidade de pessoas e sabores sem igual.",
        tags: ["Gastronomia", "Cultura"]
    },
    {
        id: "ouro-preto",
        nome: "Ouro Preto",
        estado: "MG",
        regiao: "sudeste",
        tipo: "cidade",
        img: "imagens/Regiões/sudeste/Ouro Preto (MG).jpg",
        resumo: "Cidade colonial com igrejas barrocas e a obra de Aleijadinho.",
        texto: "Cidade histórica colonial e Patrimônio da UNESCO. Igrejas barrocas, ruas de pedra, a obra de Aleijadinho e a história do ciclo do ouro brasileiro.",
        tags: ["História", "UNESCO"]
    },
    {
        id: "brasilia",
        nome: "Brasília",
        estado: "DF",
        regiao: "centro-oeste",
        tipo: "cidade",
        img: "imagens/cidades/Brasília (DF).jpg",
        resumo: "A capital modernista de Niemeyer e Lúcio Costa.",
        texto: "Capital do Brasil desde 1960, projetada por Lúcio Costa e Oscar Niemeyer. A arquitetura modernista da Esplanada dos Ministérios, da Catedral e do Congresso Nacional faz do Plano Piloto um Patrimônio Mundial da UNESCO.",
        tags: ["Arquitetura", "UNESCO"]
    },
    {
        id: "manaus",
        nome: "Manaus",
        estado: "AM",
        regiao: "norte",
        tipo: "cidade",
        img: "imagens/Regiões/norte/Manaus (AM).jpg",
        resumo: "A porta de entrada para a Floresta Amazônica.",
        texto: "Capital do Amazonas e porta de entrada para a Floresta Amazônica. Destaque para o Teatro Amazonas, o Encontro das Águas (rios Negro e Solimões) e os passeios de barco pela selva.",
        tags: ["Teatro Amazonas", "Encontro das Águas"]
    },
    {
        id: "gramado-e-canela",
        nome: "Gramado e Canela",
        estado: "RS",
        regiao: "sul",
        tipo: "cidade",
        img: "imagens/Regiões/sul/Canela e Gramado (RS).jpg",
        resumo: "Cidades serranas com clima europeu e chocolate artesanal.",
        texto: "Cidades serranas com clima europeu, cascatas, chocolate artesanal e a famosa Catedral de Pedra, em Canela. Destino perfeito para o inverno gaúcho.",
        tags: ["Serra", "Inverno"]
    }
];

const REGIOES = {
    "norte": {
        nome: "Norte",
        frase: "Amazônia, rios gigantes e a floresta que respira.",
        cor: "#1f8a5b"
    },
    "nordeste": {
        nome: "Nordeste",
        frase: "Praias paradisíacas, cultura vibrante e a melhor culinária do país.",
        cor: "#f2994a"
    },
    "centro-oeste": {
        nome: "Centro-Oeste",
        frase: "Pantanal, águas cristalinas e o coração do Brasil.",
        cor: "#c0803b"
    },
    "sudeste": {
        nome: "Sudeste",
        frase: "Cidades cosmopolitas, montanhas e muita história.",
        cor: "#2d7dd2"
    },
    "sul": {
        nome: "Sul",
        frase: "Cataratas, serra, frio gostoso e cultura europeia.",
        cor: "#7b61c9"
    }
};

const TIPOS = {
    praia: "Praias",
    natureza: "Natureza",
    cidade: "Cidades"
};

// Fotos que aparecem no carrossel da página inicial
const SLIDES = [
    { destino: "fernando-de-noronha", img: "imagens/praias/praias.jpg" },
    { destino: "lencois-maranhenses", img: "imagens/index/lençõis maranhenses.jpeg" },
    { destino: "rio-de-janeiro", img: "imagens/index/cristo.jpg" },
    { destino: "cataratas-do-iguacu", img: "imagens/index/foz de iguaçu.jpg" },
    { destino: "bonito", img: "imagens/index/Bonito.jpg" }
];

function buscarDestino(id) {
    return DESTINOS.find(d => d.id === id);
}
