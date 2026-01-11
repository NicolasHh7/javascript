function calcularSalario(salario, desconto){
    desconto = isNan(desconto) ? 0 : desconto
    return salario - desconto
}
let resultado = calcularSalario(100, 50)