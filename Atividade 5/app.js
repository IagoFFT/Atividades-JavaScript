let nome_do_cliente = window.prompt("Digite o nome do cliente");
let valor_do_emprestimo = window.prompt("Digite o valor do empréstimo");
let percentual_de_juros = window.prompt("Digite o percentual de juros");
let numero_de_parcelas = window.prompt("Digite o número de parcelas");

(numero_de_parcelas > 24) && window.alert("O número máximo permitido é 24 parcelas!");

let juros_totais = (Number(valor_do_emprestimo) * (Number(percentual_de_juros) / 100) * Number(numero_de_parcelas));
let valor_final = Number(valor_do_emprestimo) + Number(juros_totais);
let valor_parcela = Number(valor_final) / Number(numero_de_parcelas);

window.document.writeln(`Nome do cliente: ${nome_do_cliente} <br/>`);
window.document.writeln(`Valor do empréstimo: R$${valor_do_emprestimo} <br/>`);
window.document.writeln(`Percentual de juros: ${percentual_de_juros}% <br/>`);
window.document.writeln(`Número de parcelas: ${numero_de_parcelas} <br/>`);
window.document.writeln(`Juros totais: R$${juros_totais} <br/>`);
window.document.writeln(`Valor final com juros: R$${valor_final} <br/>`);
window.document.writeln(`Valor de cada parcela: R$${valor_parcela} <br/>`);