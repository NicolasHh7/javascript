const produto = {
    nome: "Notebook"
}

//Object.freeze(produto)
//Ele converte um objeto para uma constante 
//Não consegue fazer uma alteração

produto.nome = "Piso"

console.log(produto.nome)