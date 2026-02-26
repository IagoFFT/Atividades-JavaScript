    let nome_do_funcionario = window.prompt("Digite o nome do funcionário");
    let salario_atual = window.prompt("Digite o sálario atual");
    let percentual_de_aumento = window.prompt("Digite o percentual de aumento");

    let valor_do_aumento = (Number(percentual_de_aumento / 100) * Number(salario_atual)); 
    let novo_salario = (Number(valor_do_aumento)) + (Number(salario_atual));

    window.document.writeln(`Nome do funcionário: ${nome_do_funcionario} <br/>`);
    window.document.writeln(`Salário atual: R$${salario_atual} <br/>`);
    window.document.writeln(`Percentual de aumento: ${percentual_de_aumento}% <br/>`); 
    window.document.writeln(`Novo salário após o aumento: R$${novo_salario} <br/>`);

