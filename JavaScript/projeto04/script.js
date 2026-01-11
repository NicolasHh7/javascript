// ============ SISTEMA DE GERENCIAMENTO DE AGÊNCIA ============

class Pessoa { // Superclasse
    constructor(nome, cpf, email, telefone) {
        this._nome = nome
        this._cpf = cpf
        this._email = email
        this._telefone = telefone
    }

    // Método responsável APENAS por atualizar o contato
    atualizarContato(novoTelefone) {
        this._telefone = novoTelefone
        console.log("Contato atualizado com sucesso!")
    }

    exibirDados() {
        console.log("====== EXIBIÇÃO DE DADOS ======")
        console.log("Nome: " + this._nome)
        console.log("CPF: " + this._cpf)
        console.log("Email: " + this._email)
        console.log("Telefone: " + this._telefone)
    }
}
class Cliente extends Pessoa{
    constructor(){
        super()
        
    }
}




// ======== INTERFACE (FORA DA CLASSE) ========

let pessoa = new Pessoa(
    "Nicolas",
    328193,
    "nicolas@gmail.com",
    31987164020
)
console.log(pessoa.exibirDados())
console.log(pessoa.atualizarContato(31999894020))