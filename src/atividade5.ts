//5- Valide endereços de e-mail simples (ex.: teste@exemplo.com).

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(emailRegex.test("teste@exemplo.com"));      
console.log(emailRegex.test("invalid@email"));           
console.log(emailRegex.test("user@domain.co.uk"));      