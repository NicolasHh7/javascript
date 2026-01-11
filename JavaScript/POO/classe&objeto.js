

// ======= CLASSE =======
// Planta de uma casa 
class Hotel{
    constructor(){
        this.quartos = 20
        this.ocupados = 10
    }
    // Método
    verificarDisponibiliade(){
        let res = this.quartos - this.ocupados
        return "Disponível: " + res
    }
}

//Instanciar um objeto
const hotel = new Hotel()
console.log(hotel.constructor())





/*
 hotel -> Objeto
 quartos -> atributos

 const hotel = {
    quartos: 20,
    ocupados: 10, 
    verificarDisponibilidade: function(){
        let res = this.quartos - this.ocupados
        this.quartos = this.ocupados
        return "Disponível: " + res
    }
}
*/