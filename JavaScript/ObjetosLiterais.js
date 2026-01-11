let nome = "Notebook"
let preco = 1200

const produto ={
    nome,
    preco,
    exibirProduto(){
        console.log('${this.nome}, ${this.preco}')
    }
}
const pro = produto
pro.preco = 2000
console.log(pro.preco)


class Eletronico{
    constructor(){
        this.nome = "Notebook"
        this.preco = 1200
    }
}
const pro1 = new Eletronico()
pro1.preco = 3000
console.log(pro1.preco)