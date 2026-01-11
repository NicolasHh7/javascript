/*
============== ENCAPSULAMENTO ==============
*/
class contaBancaria{
    constructor(numeroConta,titular,saldo){
        this._numeroConta = numeroConta
        this._titular = titular
        this._saldo = saldo
    }
    // REGRAS DE NEGÓCIO
    set depositar(valor){
       if (valor > 0) {
            this._saldo += valor;
            console.log(`Depósito de R$${valor} realizado com sucesso!`);
        } else {
            console.log("O valor do depósito deve ser positivo.");
        }
    }
    get depositar(){
        return this._saldo
    }
    set sacar(valor){
        _saldo = saldo - valor
    }
    get _numeroConta(){
        return this._numeroConta
    }
    set _numeroConta(numConta){
        console.log("Número: " + numConta)
    }

}

const user = new contaBancaria()
user.depositar()