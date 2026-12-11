//
class NodeCavalo {
//
  constructor(posicao = null, veioDe = null) {
    this.posicao = posicao;
    this.veioDe = veioDe;
  }
}
//
function movimentosValidos(x, y) {
  const deslocamentos = [
    [1, 2],
    [1, -2],
    [-1, 2],
    [-1, -2],
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
  ];
  //
  let resultado = [];
  //
  deslocamentos.forEach(([dx, dy]) => {
    let novoX = x + dx;
    let novoY = y + dy;
    if (novoX >= 0 && novoX <= 7 && novoY >= 0 && novoY <= 7) {
      resultado.push([novoX, novoY]);
    }
  });
  return resultado;
}
//
function movimentosCavalo(inicio, fim) {
  //Testando os tipos na entrada.
  //
  validarPosicao(inicio);
  validarPosicao(fim);
  //
  let nodeInicial = new NodeCavalo(inicio);
  let filaNodesVisitar = []; filaNodesVisitar.push(nodeInicial);
  let arrayVisitados = []; arrayVisitados.push(inicio);
  //
  while (filaNodesVisitar.length !== 0) {
    //
    let nodeAtual = filaNodesVisitar.shift(); // tira ultimo
    if (nodeAtual.posicao[0] === fim[0] && nodeAtual.posicao[1] === fim[1]) {
      //comparando se atual = a fim
      //
      //guardar a sequencia correta
      let arraySequencia = [];
      //
      while (nodeAtual !== null) {
        arraySequencia.push(nodeAtual.posicao);
        nodeAtual = nodeAtual.veioDe;
      }
      arraySequencia.reverse();
      return arraySequencia;
      //
    }
    //
    let arrayPosicoesValidas = movimentosValidos(nodeAtual.posicao[0], nodeAtual.posicao[1]);
    //
    arrayPosicoesValidas.forEach(element => {
      //
      //ver se element tem em arrayVisitados e se tiver ingorar
      let jaVisitado = arrayVisitados.some(posicaoVisitada => posicaoVisitada[0] == element[0] && posicaoVisitada[1] == element[1]);
      //retorna true ou false
      //
      if (!jaVisitado)//se nao foi visitado faz isso..
      {
        //
        arrayVisitados.push(element);//ja visitado
        let nodeElemento = new NodeCavalo(element, nodeAtual);//nova posicao a visitar
        filaNodesVisitar.push(nodeElemento);
      }
      //
    });
  }
}
//
function validarPosicao(posicao) {
  //testando as entradas
  //
  if (!Array.isArray(posicao)) {
    throw new Error('A Entrada deve estar entre colchetes : "[x,y]" ');
  }
  //
  if (posicao.length !== 2) {
    throw new Error('A Entrada deve ter dois números : "[ x = numero , y = numero]" ');
  }
  //
  if (typeof posicao[0] !== "number" || typeof posicao[1] !== "number") {
    throw new Error('Cada entrada deve ser um número exemplo : "[ numero 2 , numero 3]" ');
  }
  //
  if (posicao[0] < 0 || posicao[0] > 7 || posicao[1] < 0 || posicao[1] > 7 ) {
    throw new Error('Cada coordenada deve estar entre 0 e 7');
  }
  //
}
//
function imprimirResultado(inicio, fim) {
  //
  let arrayImprimir = movimentosCavalo(inicio, fim);
  let contador = arrayImprimir.length -1;
  //
  console.log("Feito em: " + contador + " movimentos");
  console.log("Início: [ " + inicio + " ] " + " Fim: [ " + fim + " ]");
  //
  arrayImprimir.forEach(element => {
    console.log(element);
  });
  //
}
//
module.exports = { movimentosCavalo, movimentosValidos };

//movimentosCavalo("a", [3, 3]); // deve disparar erro de "não é array"
//movimentosCavalo([3, "x"], [3, 3]); // deve disparar erro de "não é número"
//movimentosCavalo([3], [3, 3]); // deve disparar erro de "não tem 2 elementos"
//movimentosCavalo([8, 8], [3, 3]); // deve disparar erro de intervalo (0 a 7
//imprimirResultado([2, 2], [2, 2]);