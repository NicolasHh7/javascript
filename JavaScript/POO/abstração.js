// Pilar 1 - Abstração
/*
    Modelo, Entidade, Identidade,
    Características e Ações
*/


//Modelo
class Carro{
    constructor(){
        //Características
        this.cor = "Red",
        this.marca = "Volkswagen",
        this.modelo = "Gol",
        this.placa = "Nick-7771"
    }
    //Ações
    ligar(){
        console.log("Ligando...")
    }
}

//Entidade
const carro = new Carro()
console.log(carro.ligar())

// Loja virtual
class Produto{
    constructor(){
        this.tamanho = "M",
        this.preco = "45,90",
        this.cor = "Vermelho"
    }
}
const produto = new Produto()
console.log()