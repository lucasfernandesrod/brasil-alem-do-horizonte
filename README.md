# 🌎 Brasil Além do Horizonte

Guia interativo de destinos brasileiros, feito com **HTML, CSS e JavaScript puro** (sem frameworks).

> 📌 Projeto da disciplina de HTML, CSS e JavaScript do curso Técnico em Informática da Grau Técnico (2026).
> Esta é a versão 2: reformulei o site do zero para praticar mais JavaScript e animações.

🔗 **Acesse:** [link do GitHub Pages]

## O que dá pra fazer no site
- Passear pelo **carrossel** da página inicial (setas, miniaturas, pontinhos ou arrastando no celular)
- **Buscar** destinos pelo menu, com sugestões enquanto digita (funciona até sem acento)
- **Filtrar** por região, tipo de viagem e palavra-chave, e compartilhar o link já filtrado
- Ver os detalhes de cada lugar num **modal**, navegando com as setas do teclado
- Salvar **favoritos** ♥ (ficam guardados no navegador)
- Explorar as **regiões** em abas, com a cor da seção mudando para cada uma
- Responder o **quiz** "Qual Brasil combina com você?"
- **Sugerir destinos** num formulário com validação, que mostra a lista de sugestões enviadas

## O que pratiquei
- Montar a página a partir de dados: todos os destinos ficam em `js/dados.js`, e os cards, filtros e abas são criados com JavaScript
- Manipulação do DOM, eventos, `localStorage`, `URLSearchParams` e `IntersectionObserver`
- Animações com CSS (keyframes, transições e `offset-path` no aviãozinho) e com `requestAnimationFrame` nos contadores
- Layout responsivo com Grid e Flexbox
- Cuidado com segurança: os textos digitados no formulário entram com `textContent`, então ninguém consegue injetar HTML

## Estrutura
```
index.html        página inicial (carrossel, destaques, regiões, quiz)
destinos.html     todos os destinos com filtros
sugerir.html      formulário de sugestão
sobre.html        sobre o projeto
css/style.css     todo o visual
js/dados.js       lista de destinos e regiões
js/main.js        partes usadas em todas as páginas (menu, busca, modal, favoritos)
js/inicio.js      carrossel, contadores, regiões e quiz
js/destinos.js    filtros da página de destinos
js/sugerir.js     validação e lista de sugestões
imagens/          fotos dos destinos
```

## Como rodar
É só abrir o `index.html` no navegador. Não precisa instalar nada.

## Autor
**Lucas Rodrigues Fernandes** · [LinkedIn](https://www.linkedin.com/in/lucas-fernandes-392570452) · [GitHub](https://github.com/lucasfernandesrod)
