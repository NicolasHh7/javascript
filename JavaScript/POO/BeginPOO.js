function verificarDisponibilidade(q,o){

}

let quartos = 20
let ocupados = 10
verificarDisponibilidade(quartos, ocupados)



//POO
const hotel = {
    quartos: 20,
    ocupados: 10, 
    verificarDisponibilidade: function(){
        let res = this.quartos - this.ocupados
        this.quartos = this.ocupados
    }
}



/* 
( this ) - Acessa o atributo/propriedade dentro do método
*/