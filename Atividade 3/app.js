let valor_total_do_produto = window.prompt("Digite o valor total do produto");
let valor_da_entrada = window.prompt("Digite o valor da entrada");
let percentual_de_juros = window.prompt("Digite o percentual de juros");
let parcelas = window.prompt("Digite o número de parcelas");

let valor_restante = Number(valor_total_do_produto) - Number(valor_da_entrada);
let valor_dos_juros = (Number(percentual_de_juros) / 100) * Number(valor_restante);
let valor_total = Number(valor_restante) + Number(valor_dos_juros);
let valor_de_cada_parcela = Number(valor_total) / Number(parcelas);

window.document.writeln(`Valor total do produto: R$${valor_total_do_produto} <br/>`);
window.document.writeln(`Valor da entrada: R$${valor_da_entrada} <br/>`);
window.document.writeln(`Percentual de juros: ${percentual_de_juros}% <br/>`);
window.document.writeln(`Número de parcelas: ${parcelas} <br/>`);
window.document.writeln(`Valor restante após a entrada: R$${valor_restante} <br/>`);
window.document.writeln(`Valor total dos juros aplicados: R$${valor_dos_juros} <br/>`);
window.document.writeln(`Valor de cada parcela: R$${valor_de_cada_parcela} <br/>`);