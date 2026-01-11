var Gasolina = document.getElementById("combustivel-gasolina")
var Alcool = document.getElementById("combustivel-alcool")
//var button = document.getElementById(".calcular")
var resultado = document.getElementById("resultado")

function calcular(){
    if(Gasolina.value == 0 || Alcool.value == 0){
        alert("Ponha um numero para comparar!")
        return
    }else if(Gasolina.value > Alcool.value){
        resultado.innerHTML = "<p>O alcool é mais barato!</p>"
        Alcool.value = " "
        Gasolina.value = " "
    }else{
        resultado.innerHTML = "<p>A gasolina é mais barata!</p>"
        Alcool.value = " "
        Gasolina.value = " "
    }
    
}
