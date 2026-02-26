let nome_do_produto = window.prompt("Digite o nome do produto");
let valor_do_produto = window.prompt("Digite o valor do produto");
let estado_destino = window.prompt("Digite a sigla do estado de destino (exemplo: SP, RJ, MG)");
let valor = Number(valor_do_produto);
let frete = 0;

if (valor > 500)
{
  frete = 0;
}
else 
{
  if (estado_destino !== "SP") {
    frete = valor * 0.10;
  } else {
    frete = 0;
  }
}

let valor_total = valor + frete;

window.document.writeln(`Nome do produto: ${nome_do_produto} <br/>`);
window.document.writeln(`Valor do produto: R$${valor} <br/>`);
window.document.writeln(`Estado de destino: ${estado_destino} <br/>`);
window.document.writeln(`Valor do frete: R$${frete} <br/>`);
window.document.writeln(`Valor total da compra: R$${valor_total} <br/>`);