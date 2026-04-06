const prompt = require("prompt-sync")();

// Preencher a matriz 3x3
const matriz = [];

console.log("=== Preencha a matriz 3x3 ===");
for (let i = 0; i < 3; i++) {
  const linha = [];
  for (let j = 0; j < 3; j++) {
    const valor = Number(prompt(`Digite o valor para a posição [${i}][${j}]: `));
    linha.push(valor);
  }
  matriz.push(linha);
}

// Exibir a matriz
console.log("\n=== Matriz 3x3 ===");
for (let i = 0; i < 3; i++) {
  console.log(`[ ${matriz[i][0]}, ${matriz[i][1]}, ${matriz[i][2]} ]`);
}

// Loop principal - só encerra com opção 4
let opcao = 0;

while (opcao !== 4) {
  console.log("\n=== Menu ===");
  console.log("1 - Somatório da linha 1");
  console.log("2 - Multiplicação da diagonal");
  console.log("3 - Quantidade de números pares");
  console.log("4 - Encerrar");

  opcao = Number(prompt("Escolha uma opção (1 a 4): "));

  if (opcao === 1) {
    // Somatório da linha 1 (índice 0)
    const soma = matriz[0][0] + matriz[0][1] + matriz[0][2];
    console.log(`\nSomatório da linha 1: ${soma}`);

  } else if (opcao === 2) {
    // Multiplicação da diagonal principal [0][0], [1][1], [2][2]
    const produto = matriz[0][0] * matriz[1][1] * matriz[2][2];
    console.log(`\nMultiplicação da diagonal: ${produto}`);

  } else if (opcao === 3) {
    // Contar números pares na matriz inteira
    let qtdPares = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (matriz[i][j] % 2 === 0) {
          qtdPares++;
        }
      }
    }
    console.log(`\nQuantidade de números pares na matriz: ${qtdPares}`);

  } else if (opcao === 4) {
    console.log("\nPrograma encerrado. Até logo!");

  } else {
    console.log("\nOpção inválida! Digite um número de 1 a 4.");
  }
}