    let nome_do_vendedor = window.prompt("Digite seu nome do vendedor");
    let valor_total_vendido = window.prompt("Digite o valor total vendido");
    let percentual_de_comissão = window.prompt("Digite o percentual de comissão");

    let valor_de_comissão = (Number(percentual_de_comissão / 100) * Number(valor_total_vendido)); 
    let valor_total = (Number(valor_total_vendido)) + (Number(valor_de_comissão));

    window.document.writeln(`Nome do vendedor: ${nome_do_vendedor} <br/>`);
    window.document.writeln(`Valor total vendido: R$${valor_total_vendido} <br/>`);
    window.document.writeln(`Percentual da comissão: ${percentual_de_comissão}% <br/>`) 
    window.document.writeln(`Valor  final com desconto aplicado: R$${valor_total} <br/>`);

