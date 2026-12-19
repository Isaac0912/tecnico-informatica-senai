//**ITEM 5**

//**Contexto:** O formulário de cadastro de um sistema web coleta separadamente o nome, o e-mail e o telefone informados 
// pelo usuário. Antes de enviar esses dados ao servidor, o sistema organiza as informações em um único objeto de 
// cadastro, reaproveitando as variáveis já preenchidas a partir do formulário.

//**Comando:** Implemente em JavaScript variáveis chamadas nome, email e telefone com valores de teste e, em seguida, 
// crie um objeto chamado cadastro utilizando a forma abreviada de propriedades para reaproveitar essas variáveis. 
// Exiba o objeto com console.log().

let nomeUsuario = 'Isaac';
let emailUsuario = '12345@gmail.com';
let telefoneUsuario = '49912121212';

let cadastro = {
    nome: nomeUsuario,
    email: emailUsuario,
    telefone: telefoneUsuario
};
console.log(cadastro);