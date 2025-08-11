// O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let listaDeAmigos = [];
let nomesRestantes = [];  
let ordemSorteada = [];  

const input = document.getElementById('amigo');

function adicionarAmigo() {
    const nome = input.value.trim();
    if (nome === '') {
        alert('Digite um nome válido');
        return;
    }
    listaDeAmigos.push(nome);
    input.value = '';
    atualizarLista();
    resetarSorteio(); 
}

function atualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    listaDeAmigos.forEach((amigo) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function atualizarResultado() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    ordemSorteada.forEach((nome, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `${idx + 1}º: <strong>${nome}</strong>`;
        resultado.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert('Adicione amigos antes de sortear.');
        return;
    }
    if (nomesRestantes.length === 0) {
        alert('Todos já foram sorteados. Reinicie a página para começar de novo.');
        return;
    }

    const i = Math.floor(Math.random() * nomesRestantes.length);
    const [sorteado] = nomesRestantes.splice(i, 1); 
    ordemSorteada.push(sorteado);                   
    atualizarResultado();
}

function resetarSorteio() {
    nomesRestantes = [...listaDeAmigos]; 
    ordemSorteada = [];
    atualizarResultado();
}

input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        adicionarAmigo();
    }
});

resetarSorteio();
