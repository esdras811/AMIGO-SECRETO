//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigosInseridos = [];
let lista = document.getElementById('listaAmigos');
let resultado = document.getElementById('resultado'); // Adicionado

// Função para adicionar amigos
function adicionarAmigo() {
    let nome = document.querySelector('input').value.trim();

    if (nome === '') {
        alert("Você não pode deixar o espaço vazio!");
        return;
    }

    amigosInseridos.push(nome);
    limparCampo();
    atualizarLista();
    console.log('Nome capturado: ', nome);
}

// Função para limpar o campo
function limparCampo() {
    let campo = document.querySelector('input');
    campo.value = '';
}

// Função para atualizar a lista
function atualizarLista() {
    lista.innerHTML = ''; // Limpar a lista existente

    amigosInseridos.forEach(amigo => {
        let item = document.createElement('li');
        item.textContent = amigo;
        lista.appendChild(item);
    });
}

// Função para sortear um amigo secreto
function sortearAmigo() {
    if (amigosInseridos.length === 0) {
        alert('Adicione pelo menos um amigo para realizar o sorteio!');
        return;
    }

    let amigoSorteado = amigosInseridos[Math.floor(Math.random() * amigosInseridos.length)];
    resultado.innerHTML = `<li>O amigo secreto é: ${amigoSorteado}</li>`;
}

// Função para limpar a lista e recomeçar o sorteio
function limparLista() {
    amigosInseridos = [];
    atualizarLista();
    resultado.innerHTML = '';
}

