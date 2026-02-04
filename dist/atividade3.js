"use strict";
//3- Identificar palavras que começam com a letra “b”.
Object.defineProperty(exports, "__esModule", { value: true });
const text = " banana, abacate, bola, maçã, bomba, biriba, chiba.";
const regex = /\bb\w*/gi; // Matches words starting with 'b'
const palavrasB = text.match(regex);
console.log(palavrasB);
//# sourceMappingURL=atividade3.js.map