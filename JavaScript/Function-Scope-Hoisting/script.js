//Scope
//Global
let num = 2
function sum(){ 
console.log(num + 3)
}
sum()

//Function 
function sum(){ 
let num = 3;
console.log(num + 3)
}
sum()

//Hoisting
//Certo
//let nome 
console.log(nome)
nome = "Nicolas"
//Error
console.log(nome)
let nome = "Nicolas"

//Hoisting
//Certo
fala(); 
function fala() {
  console.log("Olá!");
}
//Error
fala(); //
var fala = function() { 
 console.log("Oi!");
};