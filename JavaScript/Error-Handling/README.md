#   MODULES

// 01 Error - Quando acontece algo errado, uma mensagem de erro é mandada
// 02 Try - bloco que tenta executar um código que pode gerar erro
// 03 Catch - bloco que captura e trata o erro caso aconteça no try
// 04 Finally - bloco que executa sempre, com ou sem erro, geralmente usado para limpeza ou finalização
// 05 throw - lança já um erro esperado dentro da execução do código 

try{
    const dividen = window.prompt("Insira um numero para o dividendo")
    const divisor = window.prompt("Insira um numero para o divisor")
    if(divisor == 0){
        throw new Error("Não pode se dividir por 0")
    }
    if(isNaN(dividen) || isNaN(divisor) ){
        throw new Error("Não é um numero!!")
    }
    console.log(dividen / divisor)
}
catch(error){
    console.log(error)
}