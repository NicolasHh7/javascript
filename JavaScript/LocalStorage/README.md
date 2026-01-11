# localStorage

- Salvar dados no navegador
- Capacidade máximo de 10mb
- Não possuem tempo de expiração
- Aba Application

```jsx
// 1 - Inserir dado
window.localStorage.setItem(); 
localStorage.setItem("name", "Matheus");
//Salva os dados no computador 

// 2 - resgatar dados
const name = localStorage.getItem("name");
console.log(name);

const lastName = localStorage.getItem("Lastname")
if(!lastName){
  console.log("Sem sobrenome!")
}

// 6 - limpar todos os itens
localStorage.setItem("a", 1);

console.log(typeof localStorage.getItem("a"));
//Diz o tipo de objeto que é o "a"
localStorage.clear()
```

# sessionStorage

- Salvar dados no navegador
- Capacidade máximo de5mb
- Os dados expiram quando a aba é fechada
- Aba Application

```jsx
// 1 - Inserir dado
sessionStorage.setItem("name", 12);
//Salva os dados no computador 

// 2 - resgatar dados
const num = sessionStorage.getItem("number")
console.log(num)

```

# JSON and localStorage

```jsx
const person = {
  name: "Matheus",
  age: "12",
};

//Converte JSON para string
const getperson = localStorage.setItem("person", JSON.stringify(person))

console.log(getPerson);
//Converte JSON para Inteiro
const personObject = JSON.parse(getPerson);

console.log(typeof personObject)
console.log(personObject.job)

```

# Projeto

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>localStorage e sessionStorage</title>
</head>
<body>
  <h1>localStorage e sessionStorage</h1>

  <form id="name-form">
    <h2>Preencha o formulário para continuar:</h2>
    <label for="name">Nome:</label>
    <input 
      type="text" 
      id="name" 
      name="name" 
      placeholder="Por favor digite o seu nome..." 
      required
    >
    <input type="submit" value="Enviar">
  </form>

  <div id="welcome" style="display: none;">
    <h2>Seja bem-vindo <span id="username"></span></h2>
    <button id="logout">Sair</button>
  </div>

  <script src="script.js"></script>
</body>
</html>

```

```jsx
//Recebe os atributos de cada elemento do HTML
const nameForm = document.querySelector("#name-form");
const welcomeContainer = document.querySelector("#welcome");
const logoutBtn = document.querySelector("#logout");

function checkUser() {
  const userName = localStorage.getItem("name");

  if (userName) {
    nameForm.style.display = "none";
    //Recebe o Bem-Vindo!
    welcomeContainer.style.display = "block";
	  //Coloca como nome no "span" o que o usuário digitou
    const userNameElement = document.querySelector("#username");
    userNameElement.textContent = userName;
  } else {
    nameForm.style.display = "block";
    //Não recebe o Bem Vindo!
    welcomeContainer.style.display = "none";
  }
}
// Evento que envia o formulário para o armazenamento do localStorage
nameForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameInput = document.querySelector("#name");
  localStorage.setItem("name", nameInput.value);
  nameInput.value = "";

  checkUser();
});
// Evento que desloga
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("name");
  checkUser();
});

// Chamada inicial para verificar o usuário ao carregar a página
checkUser();
```