"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//9- Achar todas as ocorrências da palavra “car” ou “bus”.
const transporteRegex = /\b(car|bus)\b/g;
const texto = "I took the car to the bus station and then got on the bus.";
const resultados = texto.match(transporteRegex);
console.log(resultados);
//# sourceMappingURL=atividade9.js.map