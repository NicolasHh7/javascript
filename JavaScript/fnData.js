const data = new Date()
//Com base a Data do usuário
data.ToString()

//Partes
data.setDate(data.getDate() + 30)
let d = data.getDate()
let m = data.getMonth() + 1
let a = data.getFullYear()
console.log('data: ${d}/${m}/${a}')



let h = data.getHours()
let mi = data.getMinutes()
let s = data.getSeconds()
console.log('data: ${h}/${mi}/${s}')