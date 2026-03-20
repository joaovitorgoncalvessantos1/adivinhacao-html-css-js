// Variáveis do DOM
const inputNumero = document.getElementById('inputNumero');
const adivinharBtn = document.getElementById('adivinharBtn');
const reiniciarBtn = document.getElementById('reiniciarBtn');
const mensagem = document.getElementById('mensagem');
const tentativas = document.getElementById('tentativas');

// Estado do jogo
let numeroAleatorio = Math.floor(Math.random() * 100) + 1;
let tentativasContador = 0;


// Função de adivinhar número
adivinharBtn.addEventListener('click', () => {

    const numeroDigitado = parseInt(inputNumero.value);

    // Validação
    if (isNaN(numeroDigitado) || numeroDigitado < 1 || numeroDigitado > 100) {
        mensagem.textContent = 'Por favor, insira um número válido entre 1 e 100.';
        mensagem.style.color = 'orange';
        return;
    }

    tentativasContador++;

    let resposta = '';
    let cor = '';

    if (numeroDigitado === numeroAleatorio) {

        resposta = `🎉 Parabéns! Você acertou o número ${numeroAleatorio} em ${tentativasContador} tentativa(s)!`;
        cor = 'green';

        adivinharBtn.disabled = true;

    } else if (numeroDigitado < numeroAleatorio) {

        resposta = '📈 O número é maior! Tente novamente.';
        cor = 'red';

    } else {

        resposta = '📉 O número é menor! Tente novamente.';
        cor = 'red';

    }

    mensagem.textContent = resposta;
    mensagem.style.color = cor;

    tentativas.textContent = tentativasContador;

    inputNumero.value = '';
});


// Função de reiniciar jogo
reiniciarBtn.addEventListener('click', () => {

    numeroAleatorio = Math.floor(Math.random() * 100) + 1;
    tentativasContador = 0;

    mensagem.textContent = '';
    tentativas.textContent = '0';

    inputNumero.value = '';

    adivinharBtn.disabled = false;

});