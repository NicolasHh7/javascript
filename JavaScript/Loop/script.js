const cars = [
  {
    id: 1,
    nome: 'Civic',
    placa: 123123,
    marca: 'Honda',
    dono: {
        nome: 'Gustavo',
        idade: 30
    },
   },
    {
    id: 2,
    nome: 'Accord',
    placa: 98098,
    marca: 'Honda',
    dono: {
        nome: 'Davi',
        idade: 21
    },
   },
     {
    id: 1,
    nome: 'ZR-V',
    placa: 56757,
    marca: 'Honda',
    dono: {
        nome: 'Lucas',
        idade: 50
    },
   },
];

for(var i = 0; i < cars.length; i++){
    console.log("Carro: " + (i+1))
    console.log(cars[i].nome + " " + cars[i].placa + " " + cars[i].marca )
    console.log(cars[i].dono.nome + " " + cars[i].dono.idade)
    console.log()
}

for(let i of cars){
    console.log(cars)
}
//Index conta
cars.forEach(function(i, index){
    console.log(index)
    console.log(i)
})

while(index < 2){
    console.log("Isso é menor que 2!")
    index++;
}
