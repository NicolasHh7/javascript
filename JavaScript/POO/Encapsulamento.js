/*



*/

// Pilar
class Carro{
    constructor(){
        this.modelo = "Gol",
        this.cor = "Vermelho"
    }
    frear(){
        return "Parar o carro...";
    }
}
const carro = new Carro()
console.log(carro.frear())


// Encapsulamento, controle de acesso e getters e setters

class ContaBancaria{
    //  " _" = não deve alterar o atributo
    constructor(){
        this._numConta = 0
        this._saldo = 0
    }
    /*
    // Método get set
        get numeroConta(){
            return this._numeroConta
        }
        set numeroConta(numero){
            this._numeroConta = numero
        }
    */
    sacar(valorSaque){
        this._saldo = this.saldo - valorSaque
    }
    depositar(valorDeposito){
        this._saldo = this._saldo + valorDeposito
    }



   get numeroConta( ){
        return this._numeroConta
   }
   set numeroConta(novoNum){
     console.log("Num: " + novoSaldo)
   }
   get saldo(){
     return this._saldo
   }
   set saldo(novoSaldo){
     if(saldo == 0){
        console.log("Não pode sacar!" + novoSaldo)
     }
   }


}
const conta = new ContaBancaria()

conta.saldo = 500
conta.sacar(50)
conta.depositar(100)
console.log(conta.saldo)

// (NÃO) -> conta.numerocConta(60)
conta.numeroConta = 60



