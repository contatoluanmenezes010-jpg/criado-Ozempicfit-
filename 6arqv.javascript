// FUNÇÃO PARA INICIAR PAGAMENTO VIA GATEWAY (CARTAO/BOLETO/PIX)
function iniciarPagamentoGateway(plano, desconto) {
    // Pega e-mail do usuário
    const emailUsuario = prompt("Digite seu e-mail para realizar o pagamento:");
    if (!emailUsuario) return;

    // Valores dos planos
    const planos = {
        premium_mensal: { valor: 19.90, nome: "Premium Mensal" },
        premium_anual: { valor: 199.90, nome: "Premium Anual" }
    };

    // Calcula valor com desconto
    const valorFinal = planos[plano].valor - (planos[plano].valor * (desconto / 100));

    // Cria sessão de pagamento no Mercado Pago (inclui PIX como opção)
    fetch('https://api.mercadopago.com/checkout/preferences', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer SEU_TOKEN_DE_ACESSO_MERCADO_PAGO'
        },
        body: JSON.stringify({
            items: [
                {
                    title: `Controle+Glicemia - ${planos[plano].nome}`,
                    quantity: 1,
                    unit_price: valorFinal,
                    currency_id: 'BRL'
                }
            ],
            payer: {
                email: emailUsuario
            },
            payment_methods: {
                excluded_payment_types: [], // Não exclui nenhuma opção
                installments: 12 // Permite parcelamento em até 12x
            },
            back_urls: {
                success: 'https://www.controlemaisglicemia.com.br/pagamento-aprovado.html',
                failure: 'https://www.controlemaisglicemia.com.br/pagamento-recusado.html',
                pending: 'https://www.controlemaisglicemia.com.br/pagamento-pendente.html'
            },
            auto_return: 'approved'
        })
    })
    .then(response => response.json())
    .then(data => {
        // Redireciona para a página de pagamento do Mercado Pago (com PIX disponível)
        window.location.href = data.init_point;
    })
    .catch(error => {
        alert("Erro ao iniciar pagamento. Tente novamente mais tarde.");
        console.error(error);
    });
}

// FUNÇÃO PARA GERAR PIX DINÂMICO (opcional, para futuro)
function gerarPixDinamico(valor, descricao) {
    fetch('https://api.mercadopago.com/v1/payments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer SEU_TOKEN_DE_ACESSO_MERCADO_PAGO'
        },
        body: JSON.stringify({
            transaction_amount: valor,
            description: descricao,
            payment_method_id: 'pix',
            payer: {
                email: 'usuario@exemplo.com'
            }
        })
    })
    .then(response => response.json())
    .then(data => {
        // Mostra o código QR do PIX dinâmico
        console.log("Código QR do PIX:", data.point_of_interaction.transaction_data.qr_code);
        console.log("Chave PIX dinâmica:", data.point_of_interaction.transaction_data.qr_code_base64);
    });
}
