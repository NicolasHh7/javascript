
//var button = document.getElementById(".calcular")
function salvar(){
  document.cadastro.nome.value = "Jamilton"
  document.cadastro.email.value = "j@gmail.com"
  document.cadastro.sexo.value = "Masculino"

  let nome = document.cadastro.nome.value
  let email = document.cadastro.email.value
  let sexo = document.cadastro.sexo.value
  console.log(nome)
  console.log(email)
  console.log(sexo)

  const obj = document.getElementByName('cadastro')
  console.log(obj)
  console.log(document.forms)
  console.log(document.forms[0])
  console.log(document.dcadastro.sexo)
  
}