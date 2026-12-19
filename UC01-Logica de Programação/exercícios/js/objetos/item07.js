//**ITEM 7**

//**Contexto:** Uma ferramenta interna de relatórios permite que o usuário escolha, em tempo de execução, qual propriedade 
// de um produto deseja consultar, sem que o nome dessa propriedade esteja fixo no código-fonte. Por esse motivo, o valor 
// da propriedade é acessado a partir de uma variável que armazena o nome informado.

//**Comando:** Implemente em JavaScript um objeto chamado produto com as propriedades nome, preco e estoque. Em seguida, 
// armazene em uma variável chamada campo o texto "preco" e utilize a notação de colchetes para exibir o valor dessa 
// propriedade com console.log().

let produto = {
    nome: 'A',
    preco: 70.00,
    estoque: 18
}

let campo = 'preco';
console.log(produto[campo].toFixed(2));