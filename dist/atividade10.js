"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//10- Extrair o conteúdo entre parênteses (ex.: (texto aqui)).
const parêntesesRegex = /\(([^)]+)\)/g;
const texto = "Aqui está um exemplo (conteúdo 1) e outro exemplo (conteúdo 2).";
const matches = texto.match(parêntesesRegex);
console.log(matches);
const conteudos = [...texto.matchAll(parêntesesRegex)].map(m => m[1]);
console.log(conteudos);
//# sourceMappingURL=atividade10.js.map