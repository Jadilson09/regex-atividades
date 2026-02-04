//2- Localizar todos os números (ex.: 123, 45, 6789).

const text = "numeros: 12123, 45,e 678a123sd9.";
const numeros = text.match(/\d+/g);

if (numeros) {
    console.log("numeros encontrados:", numeros);
} else {
    console.log("numeros não encontrados.");
}