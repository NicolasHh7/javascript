
class User{
    constructor(){
        this.email = "",
        this.senha = ""
    }
    logar(){
        let emailBD = "ja@gmail.com"
        let senhaBD = "1234"

        if(senhaBD == this.senha){
            //console.log("senha válida")
            return "senha válida"
        }else{
            //console.log("senha inválida!")
            return "senha inválida"
        }

    }
}
const user = new User()
user.email = "ja@gmail.com"
user.senha = "1234"