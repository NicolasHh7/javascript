
var usuarios = document.getElementById("users");
var busca = document.getElementById("busca");
const users = ["Subaru", "Emilia", "Beatrice", "Echidna", "Julius", "Regulus"];


function carregarUsuarios() {
  // 1. Primeiro, limpamos os espaços e checamos se está VAZIO de verdade ""
  if(users.length == ""){
    alert("Não possui dados!")
    return
  }else if (usuarios.innerHTML.trim() == "") {
    
    // Se estiver vazio, ENTRAMOS e carregamos os dados
    for (let indice in users) {
      usuarios.innerHTML += "<li>" + users[indice] + "</li><hr>";
    }

  } else {
    // 2. Se NÃO estiver vazio (ou seja, já tem algo lá), avisamos o usuário
    alert("Já possui dados!");
    // Não precisa de return aqui porque é a última coisa da função
  }
}


function buscarUsuario() {
  let nome = busca.value; // Pegamos o que foi digitado no input

  usuarios.innerHTML = "";

  // 2. Fazemos o laço para procurar
  for (let i = 0; i < users.length; i++) {
    let usuarioAtual = users[i];

    // 3. Se o nome digitado estiver no usuário atual...
    if (usuarioAtual.toLowerCase().includes(nome.toLowerCase())) {
      // 4. Adicionamos apenas os que combinam
      usuarios.innerHTML += "<li>" + usuarioAtual + "</li><hr>";
      return
    }
  };
  alert("Não existe esse usuário")
}

