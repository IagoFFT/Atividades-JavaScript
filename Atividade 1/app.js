    let nome_do_produto = window.prompt("Digite seu nome do produto");
    let valor_do_produto = window.prompt("Digite o valor do produto");
    let percentual_de_desconto = window.prompt("Digite o percentual de desconto");

    let valor_do_desconto = (Number(percentual_de_desconto / 100) * Number(valor_do_produto)); 
    let valor_final_com_desconto = (Number(valor_do_produto)) - (Number(valor_do_desconto));

    window.document.writeln(`Nome do produto: ${nome_do_produto} <br/>`);
    window.document.writeln(`Valor do produto: R$${valor_do_produto} <br/>`);
    window.document.writeln(`Percentual do desconto: ${percentual_de_desconto}% <br/>`) 
    window.document.writeln(`Valor  final com desconto aplicado: R$${valor_final_com_desconto} <br/>`);

