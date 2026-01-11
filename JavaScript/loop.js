
let postagens = [
    "A curiosidade é o primeiro passo para desvendar os segredos do universo.",
    "O conhecimento acumulado é o único tesouro que ninguém pode lhe roubar.",
    "Cada dúvida que surge é uma oportunidade de expandir os horizontes da mente."
];

let num = 1
// 1 | 2 | 3 | 4

console.log("============= POSTAGENS =============")
/* 
    while(num <= 2){
        console.log("IMAGEM " + num)
        console.log( postagens[num] )
        console.log("=============")
        num = num + 1
    } 
*/
while(num <= postagens.length){
    console.log("IMAGEM " + num)
    console.log( postagens[num] )
    console.log("=============")
    num = num + 1
}

