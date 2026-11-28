//**ITEM 4**

//**Contexto:** Uma loja virtual utiliza uma propriedade promocao para sinalizar produtos participantes de campanhas 
// promocionais temporárias. Ao término de uma campanha, essa propriedade deixa de ser necessária e precisa ser 
// removida do objeto correspondente, mantendo o cadastro do produto atualizado.

//**Comando:** Implemente em JavaScript um objeto chamado produto com as propriedades nome, preco e promocao. 
// Em seguida, remova a propriedade promocao utilizando o operador delete e exiba o objeto resultante com console.log().

let produto = {
    nome: "Energético",
    preco: 9,
    promocao: 7
}

delete produto.promocao;
console.log(produto);