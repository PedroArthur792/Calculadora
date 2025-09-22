function calcular(operacao) {
  const n1 = parseFloat(document.getElementById("numero1").value);
  const n2 = parseFloat(document.getElementById("numero2").value);
  const res = document.getElementById("resultado");

  if (isNaN(n1) || isNaN(n2)) {
    res.innerHTML = "Por favor, digite dois números válidos.";
    return;
  }

  let resultado;

  switch (operacao) {
    case "soma":
      resultado = n1 + n2;
      break;
    case "subtracao":
      resultado = n1 - n2;
      break;
    case "multiplicacao":
      resultado = n1 * n2;
      break;
    case "divisao":
      if (n2 === 0) {
        res.innerHTML = "Não é possível dividir por zero.";
        return;
      }
      resultado = n1 / n2;
      break;
    case "potencia":
      resultado = Math.pow(n1, n2);
      break;
    case "resto":
      if (n2 === 0) {
        res.innerHTML = "Não é possível calcular o resto por zero.";
        return;
      }
      resultado = n1 % n2;
      break;
    default:
      res.innerHTML = "Operação inválida.";
      return;
  }

  res.innerHTML = `Resultado: ${resultado}`;
}