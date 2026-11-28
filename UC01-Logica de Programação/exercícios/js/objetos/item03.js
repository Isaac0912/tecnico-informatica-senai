//**ITEM 3**

//**Contexto:** O processo de cadastro de um sistema acadêmico ocorre em etapas: no primeiro momento, apenas o nome do 
// aluno é registrado, e as demais informações, como idade e turma, são adicionadas posteriormente, conforme o aluno 
// completa a matrícula em outras etapas do sistema.

//**Comando:** Implemente em JavaScript um objeto chamado aluno contendo apenas a propriedade nome. Em seguida, 
// adicione as propriedades idade e turma ao objeto após sua criação e exiba o resultado final com console.log().

let aluno = {
    nome: "Anderson"
};

aluno.idade = 17;
aluno.turma = 301;
console.log(aluno);