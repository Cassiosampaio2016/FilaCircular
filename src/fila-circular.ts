class Fila {
  private elementos: (number | undefined)[];
  private capacidade: number;
  private inicio: number;
  private fim: number;
  private quantidade: number;

  constructor(capacidade: number) {
    this.elementos = new Array(capacidade);
    this.capacidade = capacidade;
    this.inicio = 0;
    this.fim = 0;
    this.quantidade = 0;
  };

  filaCheia() {
    return this.capacidade == this.quantidade;
  };

  estaVazio() {
    return this.quantidade == 0;
  };

  addFinal(numero: number) {
    if (this.filaCheia()) {
      alert("A fila está cheia");
      return;
    };
    this.elementos[this.fim] = numero;
    this.fim = (this.fim + 1) % this.capacidade;
    this.quantidade++;

    this.exibir();
  };

  remover(): number | null {
    if (this.estaVazio()) {
      alert("A fila está vazia");
      return null;
    };

    let elemento = this.elementos[this.inicio];
    this.elementos[this.inicio] = undefined; 

    this.inicio = (this.inicio + 1) % this.capacidade;
    this.quantidade--;

    this.exibir();
    return elemento ?? null;
  };

  verificarInicio() {
    if (this.estaVazio()) {
      alert("A fila está vazia");
      return null;
    };
    alert(`Início da fila: ${this.elementos[this.inicio]}`);
    return this.elementos[this.inicio]!;
  };

  exibir() {
    alert(`Fila: [${this.elementos.join(", ")}]`);
    alert(`Início: ${this.inicio}, Fim: ${this.fim}, Quantidade: ${this.quantidade}`);
  };

  quantidadeElementos() {
    alert(`A quantidade de elementos: ${this.quantidade}`);
    return this.quantidade;
  };

  capacidadeMax() {
    alert(`Capacidade máxima: ${this.capacidade}`);
    return this.capacidade;
  };

  disponivelInserir() {
    let disponivel = this.capacidade - this.quantidade;
    alert(`Ainda podem ser inseridos: ${disponivel} elementos`);
    return disponivel;
  };
};

let fila: Fila = new Fila(3);

fila.addFinal(10);
fila.addFinal(20);
fila.addFinal(30);
fila.remover();
fila.verificarInicio();
fila.estaVazio();
fila.filaCheia();
fila.quantidadeElementos();
fila.exibir();
fila.capacidadeMax();
fila.disponivelInserir();