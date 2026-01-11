/* Conceito
        Conjunto de instruções para realizar uma tarefa especifica
        Exemplo :
        => 1) Desligar a torneira;
           2) Pedir o copo de água;
           3) Ir ao mercado comprar arroz;
*/

function desligarTorneira(){
    console.log("====== DESLIGAR A TORNEIRA ====== ")
    console.log("Levantar do sofá")
    console.log("desligar torneira")
    console.log("Voltar para o sofá")
}
function pedirCopoAgua(){
     console.log("====== PEDIR COPO DE ÁGUA ====== ")
    return "Copo de agua"
}
function irMercado(dinheiro){
    console.log("====== IR AO MERCADO ======")
    console.log("Pegar transporte")
    console.log("Procurar o arroz")
    
    return "arroz"
}
desligarTorneira()
console.log(pedirCopoAgua())
console.log(irMercado(200))

