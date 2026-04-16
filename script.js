const piadaElemento = document.getElementById('piada');
const botao = document.getElementById('botao');

function carregarPiada() {
   fetch('https://official-joke-api.appspot.com/random_joke')
     .then(res => res.json()) // Converte para JSON
     .then(dados => {
       piadaElemento.textContent = `${dados.setup} - ${dados.punchline}`;
    })
    .catch(() => {
      piadaElemento.textContent = 'Ops! Não consegui carregar a piada.';
    });
}

botao.addEventListener('click', carregarPiada);

//Mostra uma piada ao abrir o site
carregarPiada();

