// Herança = Reautilização de códigos


class Animal{ //SuperClasse
    constructor(peso, tamanho, cor){
        this.peso = peso,
        this.tamanho = tamanho,
        this.cor = cor
    };
    correr(){
        console.log("correr...")
    };
    dormir(){
        console.log("dormir...")
    };
}

//SubClasse

class Cao extends Animal{
    constructor(peso, tamanho, cor, tamanhoOrelha){
        //super() -> Acessa todos os atributos da superclasse
        super(peso, tamanho, cor)
        this.tamanhoOrelha = tamanhoOrelha
    }
    latir(){
        console.log("latir...")
    }
    //Polimorfismo
    correr(){
        super.correr()
        console.log("como um cão")
    }
}
class Passaro extends Animal{
    voar(){
        console.log("voar...")
    }
}
class Papagaio extends Passaro{
    falar(){
        console.log("falar")
    }
}

const cao = new Cao(60, 20, "red", 5)
console.log()
console.log(cao.latir())