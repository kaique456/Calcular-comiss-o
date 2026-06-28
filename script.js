function calcular(){
  let nome = document.getElementById("nome").value;
  let venda = parseFloat(document.getElementById("venda").value);
  let porcentual = parseInt(document.getElementById("porcentual").value);

 if (isNaN(venda) || isNaN(porcentual)) {
    alert("Digite valores válidos!");
    return;
}
  let comissao = venda * (porcentual / 100);
  const salario = 2000; 
  let final = salario + comissao;


  document.getElementById("resultado").innerHTML = `
  <strong>Funcionário: </strong> ${nome} <br>
  <strong>Salário Fixo:</strong> R$: 2000.00 <br><br>
  <strong>Total De Vendas: </strong> ${venda.toFixed(2)} <br><br>
  Comissão (${porcentual}%): R$ ${comissao.toFixed(2)} <br><br>

<strong>Salário Final:</strong> R$ ${final.toFixed(2)}
  `;
}