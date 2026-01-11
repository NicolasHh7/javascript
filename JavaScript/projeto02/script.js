
//var button = document.getElementById(".calcular")
var resultado = document.getElementById("resultado")

const frasesMotivacionais = [
  "O conhecimento é a única sede que não se pode saciar totalmente.",
  "A persistência é o caminho para desvendar os mistérios do mundo.",
  "Não tema o erro, pois ele é apenas um dado a mais em sua busca.",
  "Sua curiosidade é a chama que ilumina a escuridão do desconhecido.",
  "Grandes feitos começam com a coragem de dar o primeiro passo.",
  "O limite do seu mundo é definido pelo limite do seu entendimento.",
  "Cada desafio superado é uma página escrita no livro da sua evolução.",
  "A sabedoria não está em ter todas as respostas, mas em nunca parar de perguntar.",
  "Transforme sua incerteza em combustível para novas descobertas.",
  "O destino favorece aqueles que buscam a verdade incansavelmente."
];

function frase(){
    const fraseDoDia = frasesMotivacionais[Math.floor(Math.random() * frasesMotivacionais.length)];
    resultado.innerHTML = "<p> " + fraseDoDia + "</p>"
}
