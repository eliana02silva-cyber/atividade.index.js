// 1. Capturando os quatro elementos criados no HTML
const titulo = document.getElementById('titulo');
const listaNaoOrdenada = document.querySelector('ul');
const linkElemento = document.querySelector('a');
const listaOrdenada = document.getElementById('lista-ordenada');

// 2. Adicionando conteúdo textual usando .innerText
titulo.innerText = "Bem-vindo ao Meu Projeto!";
linkElemento.innerText = "Visite o site da Proz Educação";

// 3. Adicionando três itens simples na lista não ordenada usando .innerHTML
listaNaoOrdenada.innerHTML = `
    <li>Primeiro item simples</li>
    <li>Segundo item simples</li>
    <li>Terceiro item simples</li>
`;

// 4. Adicionando três itens com links para outros sites na lista ordenada usando .innerHTML
listaOrdenada.innerHTML = `
    <li><a href="https://www.google.com" target="_blank">Google</a></li>
    <li><a href="https://github.com" target="_blank">GitHub</a></li>
    <li><a href="https://developer.mozilla.org" target="_blank">MDN Web Docs</a></li>
`;