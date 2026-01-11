function processar(callbackSucesso,callbackErro){
    /*
    ações
    ...
    */
    
    
    let resultadoProcessamento = true
    if(resultadoProcessamento){
        callbackSucesso()
    }else{
       callbackErro()
    }
}
const salvarResultado = function(){
    console.log("Salvo...")
}

const erro = function(){
    console.log("erro...")
}
processar(salvarResultado,erro)