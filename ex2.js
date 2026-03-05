let input = require("readline-sync");
let numero = input.questionInt("Digite um numero:")
let resultado = numero - 3
console.log("antes de ser mult." + resultado);

resultado= resultado*2;

console.log("depois de ser mult." + resultado)