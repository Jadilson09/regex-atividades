"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//7- Localizar palavras com exatamente 4 letras.
const quatroLetras = /\b\w{4}\b/g;
const texto = "Esta é uma frase com palavras de diferentes tamanhos: casa, mesa, livro, árvore, cão, pão, hamood.";
const resultados = texto.match(quatroLetras);
console.log(resultados);
//# sourceMappingURL=atividade7.js.map