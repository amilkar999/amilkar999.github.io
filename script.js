const tela = document.getElementById('tela');
const botoes = document.querySelectorAll('button');

let expressao = '';

botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    const num = botao.getAttribute('data-num');
    const op = botao.getAttribute('data-op');

    if (num !== null) {
      expressao += num;
      tela.value = expressao;
    } else if (op !== null) {
      switch (op) {
        case 'C':
          expressao = '';
          tela.value = '';
          break;
        case 'apagar':
          expressao = expressao.slice(0, -1);
          tela.value = expressao;
          break;
        case '=':
          try {
            const resultado = eval(expressao);
            tela.value = resultado;
            expressao = resultado.toString();
          } catch (e) {
            tela.value = 'Erro';
            expressao = '';
          }
          break;
        default:
          if (/[+\-*/]$/.test(expressao)) {
            expressao = expressao.slice(0, -1);
          }
          expressao += op;
          tela.value = expressao;
      }
    }
  });
});
