/*
============== HERANÇA ==============
*/
class Pessoa{
    constructor(nome,email,idade){
        this.nome = nome
        this.email = email
        this.idade = idade
    }
    exibirDados(){
        console.log("======= DADOS =======")
        console.log("Nome: " + this.nome)
        console.log("Email: " + this.email)
        console.log("Idade: " + this.idade)
    }
    atualizarEmail(novoEmail){
        this.email = novoEmail
        console.log("Novo email: " + novoEmail)
        console.log("Email atualizado!!!")
    }
}
class Usuario extends Pessoa{
    constructor(nome,email,idade,idUser,status){
        super(nome,email,idade)
        this.idUser = idUser
        this.status = status
    }
    exibirDados(){
        console.log("======= DADOS =======")
        console.log("Nome: " + this.nome)
        console.log("Email: " + this.email)
        console.log("Idade: " + this.idade)
        console.log("ID: " + this.idUser)
        console.log("Status: " + this.status)
    }
}
class Funcionario extends Pessoa{
    constructor(nome,email,idade, matricula,cargo){
        super(nome,email,idade)
        this.matricula = matricula
        this.cargo = cargo
    }
     trabalhar(){
        console.log("Trabalhando...")
    }
    exibirDados(){
        console.log("======= DADOS =======")
        console.log("Nome: " + this.nome)
        console.log("Email: " + this.email)
        console.log("Idade: " + this.idade)
        console.log("Matrícula: " + this.matricula)
        console.log("Cargo: " + this.cargo )
    }
}

const user_1 = new Pessoa("Nicolas", "nicolas@gmail.com", 19)
const user_2 = new Usuario("Nicolas", "nicolas@gmail.com", 19, 123456, "ativo")
const user_3 = new Funcionario("Nicolas", "nicolas@gmail.com", 19, 987654, "Ativo")
console.log(user_1.exibirDados())
console.log(user_2.exibirDados())
console.log(user_3.exibirDados())


