"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//6- Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789).
const tresdigitos = /\d{3}/g;
const texto = "Aqui estão alguns números: 123, 4567, 89, 012, 3456.";
const resultados = texto.match(tresdigitos);
console.log(resultados);
//# sourceMappingURL=atividade6.js.map