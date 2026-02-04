"use strict";
//4- Achar todas as palavras que terminam com "s".
Object.defineProperty(exports, "__esModule", { value: true });
const text = "Os gatos e os cães correm nas ruas pode pá.";
const palavrasS = text.match(/\b\w+s\b/gi);
console.log(palavrasS);
//# sourceMappingURL=atividade4.js.map