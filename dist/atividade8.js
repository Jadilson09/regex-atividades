"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//8- Identificar todas as palavras que começam com letra maiúscula.
const palavrasMaiusculas = /\b[A-Z][a-zA-Z]*\b/g;
const texto = "Alice e Bob foram ao Parque Central em Sertaozinho.";
const resultados = texto.match(palavrasMaiusculas);
console.log(resultados);
//# sourceMappingURL=atividade8.js.map