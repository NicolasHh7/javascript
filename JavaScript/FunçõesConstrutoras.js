class Produto{

}

const Hotel = function(){
    this.nome = "Hotel do Jamilton"
    this.qtdSuites = 30
    //this.suitesOcupadas = 25
    //Só funciona dentro do bloco
    let suitesOcupadas = 25
    this.reservar = function(){
        suitesOcupadas++
        console.log("Ocupadas: "+ suitesOcupadas)
    }
}

const hotel = new Hotel()
console.log(hotel.reservar())

const produto = new Produto()
typeof produto


//Encapsulamento