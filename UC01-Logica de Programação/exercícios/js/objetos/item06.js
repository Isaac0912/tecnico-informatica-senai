//**ITEM 6**

//**Contexto:** Um assistente virtual utilizado no atendimento inicial de um site precisa cumprimentar o visitante assim 
// que a conversa é iniciada. Essa ação de saudação foi implementada como um método do próprio objeto que representa o 
// assistente, seguindo a organização orientada a objetos adotada pelo sistema.

//**Comando:** Implemente em JavaScript um objeto chamado assistente com a propriedade nome e um método chamado saudacao, 
// utilizando a sintaxe abreviada de métodos, que exiba uma mensagem de boas-vindas com console.log(). Em seguida, chame 
// o método.

let nomeUsuario = 'Henrique';

let assistente = {
    nome: nomeUsuario,
    saudacao() {
        console.log(`Boas-vindas, ${this.nome}.`);
    }
}

assistente.saudacao();