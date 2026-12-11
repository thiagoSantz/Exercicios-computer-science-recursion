const { movimentosCavalo, movimentosValidos } = require("./cavaloXadrez");

//npx jest 10_CavaloXadrez

describe("movimentosValidos", () => {
  test("retorna 2 posições válidas a partir do canto [0,0]", () => {
    const resultado = movimentosValidos(0, 0);
    expect(resultado.length).toBe(2);
  });

  test("retorna 8 posições válidas a partir do centro [3,3]", () => {
    const resultado = movimentosValidos(3, 3);
    expect(resultado.length).toBe(8);
  });

  test("nunca retorna posições fora do tabuleiro", () => {
    const resultado = movimentosValidos(0, 0);
    resultado.forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(7);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(7);
    });
  });
});

describe("movimentosCavalo", () => {
  test("encontra caminho de tamanho correto entre [3,3] e [4,3]", () => {
    const caminho = movimentosCavalo([3, 3], [4, 3]);
    expect(caminho.length).toBe(4); // 3 jogadas = 4 posições
  });

  test("encontra caminho de tamanho correto entre [3,3] e [7,7]", () => {
    const caminho = movimentosCavalo([3, 3], [7, 7]);
    expect(caminho.length).toBe(5); // 4 jogadas = 5 posições
  });

  test("caminho começa na posição inicial", () => {
    const caminho = movimentosCavalo([3, 3], [4, 3]);
    expect(caminho[0]).toEqual([3, 3]);
  });

  test("caminho termina na posição final", () => {
    const caminho = movimentosCavalo([3, 3], [4, 3]);
    expect(caminho[caminho.length - 1]).toEqual([4, 3]);
  });

  test("cada passo do caminho é um movimento válido de cavalo", () => {
    const caminho = movimentosCavalo([0, 0], [7, 7]);
    for (let i = 0; i < caminho.length - 1; i++) {
      const [x1, y1] = caminho[i];
      const [x2, y2] = caminho[i + 1];
      const dx = Math.abs(x2 - x1);
      const dy = Math.abs(y2 - y1);
      const movimentoValido = (dx === 1 && dy === 2) || (dx === 2 && dy === 1);
      expect(movimentoValido).toBe(true);
    }
  });

  test("retorna caminho de tamanho 1 quando início e fim são iguais", () => {
    const caminho = movimentosCavalo([2, 2], [2, 2]);
    expect(caminho.length).toBe(1);
  });

  describe("validação de entrada", () => {
    test("lança erro se a posição não for um array", () => {
      expect(() => movimentosCavalo("a", [3, 3])).toThrow();
    });
    test("lança erro se a posição não tiver 2 elementos", () => {
      expect(() => movimentosCavalo([3], [3, 3])).toThrow();
    });
    test("lança erro se algum elemento não for número", () => {
      expect(() => movimentosCavalo([3, "x"], [3, 3])).toThrow();
    });
    test("lança erro se alguma coordenada estiver fora de 0-7", () => {
      expect(() => movimentosCavalo([8, 8], [3, 3])).toThrow();
    });
  });
});