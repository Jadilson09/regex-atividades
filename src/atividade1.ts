//1- Encontrar todas as ocorrências da palavra “dog” em um texto.

const regex = /dog/g;
const text = "o dog dog."; 
const matches = text.match(regex);

console.log(matches);
