

//Criar Objeto

const hotel = function(nome,preco){
    
    return{
        nome,
        preco,
        recuperarAvaliacoes(){
            console.log('Avaliações para: ' + this.nome)
        }
    }
}
const Hotel = hotel("Hotel", 250)
Hotel.recuperarAvaliacoes()