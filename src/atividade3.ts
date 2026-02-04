//3- Identificar palavras que começam com a letra “b”.

const text = " banana, abacate, bola, maçã, bomba, biriba, chiba.";
const regex = /\bb\w*/gi; // Matches words starting with 'b'

const palavrasB = text.match(regex);
console.log(palavrasB);
