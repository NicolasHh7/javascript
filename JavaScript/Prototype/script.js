/*


*/
const Pessoa = {
    nome: "Nicolas",
    email:"nicolas@gmail.com",
    idade: 19,
    exibirDados(){
        console.log("==== DADOS ====")
        console.log("Nome: " + this.nome)
        console.log("Email: " + this.email)
        console.log("Idade: " + this.idade)
    },
    atualizarEmail(novoEmail){
        this.email = novoEmail
        console.log("Novo email: " + novoEmail)
        console.log("Email atualizado!!!")
    }
}
const Usuario = {
    idUser: 123456,
    status: "ativo",
    __proto__: Pessoa,
    acessarSistema(){
        console.log("Sistema acessado!!!")
    },
     exibirDados(){
        Pessoa.exibirDados.call(this)
        console.log("ID: " + this.idUser)
        console.log("Status: " + this.status)
    }
}

const Funcionario = {
    matricula: 71236812,
    cargo: "Desenvolvedor",
    __proto__: Pessoa,
    trabalhar(){
        console.log("Trabalhando...")
    },
    exibirDados(){
        Pessoa.exibirDados.call(this)
        console.log("Matrícula: " + this.matricula)
        console.log("Cargo: " + this.cargo )
    }
}

//Herança
//Usuario.__proto__ = Pessoa

Usuario.exibirDados()
Usuario.atualizarEmail("novo@gmail.com")
Funcionario.exibirDados()
Funcionario.atualizarEmail("novinho@gmail.com")