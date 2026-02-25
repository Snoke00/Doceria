const brigadeiros = [
    {
        id: 1,
        nome: "Brigadeiro Tradicional",
        descricao: "O clÃ¡ssico brigadeiro com cobertura de chocolate granulado",
        preco: 2.50,
        imagem: "linear-gradient(135deg, #8B4513 0%, #654321 100%)",
        foto: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 2,
        nome: "Brigadeiro Branco",
        descricao: "Delicioso brigadeiro de chocolate branco com granulado branco",
        preco: 3.00,
        imagem: "linear-gradient(135deg, #F5F5DC 0%, #FFFACD 100%)",
        foto: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 3,
        nome: "Brigadeiro de Morango",
        descricao: "Brigadeiro sabor morango com cobertura de aÃ§Ãºcar cristal",
        preco: 3.50,
        imagem: "linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)",
        foto: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 4,
        nome: "Brigadeiro de Pistache",
        descricao: "Sofisticado brigadeiro de pistache com granulado de pistache",
        preco: 4.00,
        imagem: "linear-gradient(135deg, #93C572 0%, #6B8E23 100%)",
        foto: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 5,
        nome: "Brigadeiro de MaracujÃ¡",
        descricao: "Brigadeiro tropical de maracujÃ¡ com cobertura especial",
        preco: 3.50,
        imagem: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
        foto: "https://s2-receitas.glbimg.com/6IuW7ckk0HWU2JtAoofGcZfv1pY=/600x0/filters:quality(50)/https://i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2024/R/i/0BcbklQCicPudGX3bSqQ/brigadeiro-de-maracuja-ou-brulee-do-mato.jpg"
    },
    {
        id: 6,
        nome: "Brigadeiro Gourmet Nozes",
        descricao: "Brigadeiro premium com pedaÃ§os de nozes caramelizadas",
        preco: 4.50,
        imagem: "linear-gradient(135deg, #D2691E 0%, #8B4513 100%)",
        foto: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80"
    }
];

let carrinho = [];
let centoSelecionados = {};

function renderizarMenu() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    brigadeiros.forEach(brigadeiro => {
        const card = document.createElement('div');
        card.className = 'brigadeiro-card';
        card.innerHTML = `
            <div class="card-image" style="background-image: url('${brigadeiro.foto}'), ${brigadeiro.imagem};"></div>
            <div class="card-content">
                <h3>${brigadeiro.nome}</h3>
                <p>${brigadeiro.descricao}</p>
                <div class="price">R$ ${brigadeiro.preco.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button onclick="diminuirQuantidade(${brigadeiro.id})">-</button>
                    <input type="number" id="qty-${brigadeiro.id}" value="1" min="1" max="100" readonly>
                    <button onclick="aumentarQuantidade(${brigadeiro.id})">+</button>
                    <button onclick="aumentarQuantidadeN(${brigadeiro.id}, 5)">+5</button>
                    <button onclick="aumentarQuantidadeN(${brigadeiro.id}, 10)">+10</button>
                </div>
                <button class="add-to-cart-btn" onclick="adicionarAoCarrinho(${brigadeiro.id})">
                    Adicionar ao Pedido
                </button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function aumentarQuantidade(id) {
    const input = document.getElementById(`qty-${id}`);
    const valorAtual = parseInt(input.value);
    if (valorAtual < 100) input.value = valorAtual + 1;
}

function aumentarQuantidadeN(id, n) {
    const input = document.getElementById(`qty-${id}`);
    const valorAtual = parseInt(input.value);
    input.value = Math.min(valorAtual + n, 100);
}

function diminuirQuantidade(id) {
    const input = document.getElementById(`qty-${id}`);
    const valorAtual = parseInt(input.value);
    if (valorAtual > 1) input.value = valorAtual - 1;
}

function adicionarAoCarrinho(id) {
    const brigadeiro = brigadeiros.find(b => b.id === id);
    const quantidade = parseInt(document.getElementById(`qty-${id}`).value);

    const itemExistente = carrinho.find(item => item.id === id);
    if (itemExistente) {
        itemExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: brigadeiro.id,
            nome: brigadeiro.nome,
            preco: brigadeiro.preco,
            quantidade: quantidade
        });
    }

    document.getElementById(`qty-${id}`).value = 1;
    atualizarCarrinho();
    mostrarNotificacao(`${quantidade}x ${brigadeiro.nome} adicionado ao pedido!`);
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => String(item.id) !== String(id));
    atualizarCarrinho();
    mostrarNotificacao('Item removido do pedido');
}

function atualizarCarrinho() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const finalizarSection = document.getElementById('finalizarSection');

    if (carrinho.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Seu pedido estÃ¡ vazio</div>';
        cartTotal.innerHTML = '';
        checkoutBtn.disabled = true;
        finalizarSection.style.display = 'none';
        return;
    }

    checkoutBtn.disabled = false;
    finalizarSection.style.display = 'flex';

    cartItems.innerHTML = '';
    let total = 0;

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        const tagCento = item.isCento ? `<span class="cart-item-tag">Cento</span>` : '';
        const detalhe = item.detalhe
            ? `<div class="cart-item-quantity" style="font-size:0.82em;margin-top:4px">${item.detalhe}</div>`
            : `<div class="cart-item-quantity">Quantidade: ${item.quantidade}</div>`;
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.nome}${tagCento}</div>
                ${detalhe}
            </div>
            <div class="cart-item-price">R$ ${subtotal.toFixed(2)}</div>
            <button class="remove-item" onclick="removerDoCarrinho('${item.id}')">Remover</button>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.innerHTML = `<strong>Total: R$ ${total.toFixed(2)}</strong>`;
    definirDataMinima();
}

function finalizarPedido() {
    if (carrinho.length === 0) return;

    if (!validarFormulario()) return;
    if (!validarAgendamento()) return;

    const nome = document.getElementById('clienteNome').value.trim();
    const telefone = document.getElementById('clienteTelefone').value.trim();
    const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked').value;
    const dataFormatada = formatarData(document.getElementById('dataRetirada').value);
    const horario = document.getElementById('horarioRetirada').value;

    let total = 0;
    const itensPedido = carrinho.map(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        return {
            nome: item.nome,
            quantidade: item.quantidade,
            subtotal: subtotal,
            detalhe: item.detalhe || ''
        };
    });

    let entregaResumo = 'Retirada no local';
    if (tipoEntrega === 'delivery') {
        const rua = document.getElementById('endRua').value.trim();
        const numero = document.getElementById('endNumero').value.trim();
        const complemento = document.getElementById('endComplemento').value.trim();
        const bairro = document.getElementById('endBairro').value.trim();
        const cidade = document.getElementById('endCidade').value.trim();
        entregaResumo = `Delivery - ${rua}, ${numero}${complemento ? ', ' + complemento : ''} - ${bairro}, ${cidade}`;
    }

    exibirResumoPedido({
        nome: nome,
        telefone: telefone,
        entrega: entregaResumo,
        dataHora: `${dataFormatada} as ${horario}`,
        itens: itensPedido,
        total: total
    });
    limparFormularioPedido();
}

function limparFormularioPedido() {
    carrinho = [];
    document.getElementById('clienteNome').value = '';
    document.getElementById('clienteTelefone').value = '';
    document.querySelectorAll('input[name="tipoEntrega"]').forEach(r => r.checked = false);
    document.getElementById('enderecoBloco').style.display = 'none';
    ['endRua','endNumero','endComplemento','endBairro','endCidade'].forEach(id => {
        document.getElementById(id).value = '';
    });
    document.getElementById('dataRetirada').value = '';
    document.getElementById('horarioRetirada').value = '';
    document.getElementById('agendamentoConfirmado').style.display = 'none';
    atualizarCarrinho();
}

function definirDataMinima() {
    const input = document.getElementById('dataRetirada');
    const amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);
    input.min = amanha.toISOString().split('T')[0];
}

function validarFormulario() {
    let valido = true;

    const nome = document.getElementById('clienteNome');
    const telefone = document.getElementById('clienteTelefone');
    const erroNome = document.getElementById('erroNome');
    const erroTelefone = document.getElementById('erroTelefone');
    const erroEntrega = document.getElementById('erroEntrega');

    erroNome.style.display = 'none';
    erroTelefone.style.display = 'none';
    erroEntrega.style.display = 'none';
    nome.classList.remove('invalido');
    telefone.classList.remove('invalido');

    if (!nome.value.trim()) {
        erroNome.textContent = 'Informe seu nome.';
        erroNome.style.display = 'block';
        nome.classList.add('invalido');
        valido = false;
    }

    const telLimpo = telefone.value.replace(/\D/g, '');
    if (telLimpo.length < 10) {
        erroTelefone.textContent = 'Informe um telefone vÃ¡lido.';
        erroTelefone.style.display = 'block';
        telefone.classList.add('invalido');
        valido = false;
    }

    const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked');
    if (!tipoEntrega) {
        erroEntrega.textContent = 'Selecione o tipo de entrega.';
        erroEntrega.style.display = 'block';
        valido = false;
    } else if (tipoEntrega.value === 'delivery') {
        const campos = [
            { id: 'endRua',    erroId: 'erroRua',    msg: 'Informe a rua.' },
            { id: 'endNumero', erroId: 'erroNumero', msg: 'Informe o nÃºmero.' },
            { id: 'endBairro', erroId: 'erroBairro', msg: 'Informe o bairro.' },
            { id: 'endCidade', erroId: 'erroCidade', msg: 'Informe a cidade.' },
        ];
        campos.forEach(c => {
            const el = document.getElementById(c.id);
            const err = document.getElementById(c.erroId);
            err.style.display = 'none';
            el.classList.remove('invalido');
            if (!el.value.trim()) {
                err.textContent = c.msg;
                err.style.display = 'block';
                el.classList.add('invalido');
                valido = false;
            }
        });
    }

    return valido;
}

function alternarEntrega() {
    const tipo = document.querySelector('input[name="tipoEntrega"]:checked');
    const enderecoBloco = document.getElementById('enderecoBloco');
    const agendamentoTitulo = document.getElementById('agendamentoTitulo');

    if (!tipo) return;

    if (tipo.value === 'delivery') {
        enderecoBloco.style.display = 'block';
        agendamentoTitulo.textContent = 'Agendar Entrega';
    } else {
        enderecoBloco.style.display = 'none';
        agendamentoTitulo.textContent = 'Agendar Retirada';
    }
}

function mascaraTelefone(input) {
    let v = input.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else {
        v = v.replace(/^(\d{0,2})$/, '($1');
    }
    input.value = v;
}

function validarAgendamento() {
    const dataInput = document.getElementById('dataRetirada');
    const horarioInput = document.getElementById('horarioRetirada');
    const erroData = document.getElementById('erroData');
    const erroHorario = document.getElementById('erroHorario');
    const confirmado = document.getElementById('agendamentoConfirmado');

    let valido = true;

    erroData.style.display = 'none';
    erroHorario.style.display = 'none';
    dataInput.classList.remove('invalido');
    horarioInput.classList.remove('invalido');
    confirmado.style.display = 'none';

    if (!dataInput.value) {
        erroData.textContent = 'Selecione uma data.';
        erroData.style.display = 'block';
        dataInput.classList.add('invalido');
        valido = false;
    } else {
        const dataSelecionada = new Date(dataInput.value + 'T00:00:00');
        const amanha = new Date();
        amanha.setDate(amanha.getDate() + 1);
        amanha.setHours(0, 0, 0, 0);
        const diaSemana = dataSelecionada.getDay();

        if (dataSelecionada < amanha) {
            erroData.textContent = 'A data deve ser de pelo menos 1 dia a partir de hoje.';
            erroData.style.display = 'block';
            dataInput.classList.add('invalido');
            valido = false;
        } else if (diaSemana === 0) {
            erroData.textContent = 'NÃ£o atendemos aos domingos. Escolha outra data.';
            erroData.style.display = 'block';
            dataInput.classList.add('invalido');
            valido = false;
        }
    }

    if (!horarioInput.value) {
        erroHorario.textContent = 'Selecione um horÃ¡rio.';
        erroHorario.style.display = 'block';
        horarioInput.classList.add('invalido');
        valido = false;
    }

    if (valido) {
        const dataFormatada = formatarData(dataInput.value);
        document.getElementById('agendamentoTexto').textContent = `${dataFormatada} Ã s ${horarioInput.value}`;
        confirmado.style.display = 'flex';
    }

    return valido;
}

function formatarData(dataISO) {
    const [ano, mes, dia] = dataISO.split('-');
    const dias = ['domingo', 'segunda-feira', 'terÃ§a-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sÃ¡bado'];
    const d = new Date(dataISO + 'T00:00:00');
    return `${dias[d.getDay()]}, ${dia}/${mes}/${ano}`;
}

function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2)}`;
}

function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function atualizarEstadoModalAberto() {
    const resumoAberto = document.getElementById('resumoModalOverlay')?.style.display === 'flex';
    const centoAberto = document.getElementById('centoModalOverlay')?.style.display === 'flex';
    if (resumoAberto || centoAberto) {
        document.body.classList.add('modal-aberto');
    } else {
        document.body.classList.remove('modal-aberto');
    }
}

function exibirResumoPedido(resumo) {
    const overlay = document.getElementById('resumoModalOverlay');
    const body = document.getElementById('resumoModalBody');
    if (!overlay || !body) return;

    const itensHtml = resumo.itens.map(item => `
        <div class="resumo-item">
            <div>
                <div class="resumo-item-nome">${escaparHtml(item.quantidade)}x ${escaparHtml(item.nome)}</div>
                ${item.detalhe ? `<div class="resumo-item-detalhe">${escaparHtml(item.detalhe)}</div>` : ''}
            </div>
            <div class="resumo-item-valor">${formatarMoeda(item.subtotal)}</div>
        </div>
    `).join('');

    body.innerHTML = `
        <div class="resumo-bloco">
            <div class="resumo-linha"><strong>Cliente</strong><span>${escaparHtml(resumo.nome)}</span></div>
            <div class="resumo-linha"><strong>Telefone</strong><span>${escaparHtml(resumo.telefone)}</span></div>
            <div class="resumo-linha"><strong>Entrega</strong><span>${escaparHtml(resumo.entrega)}</span></div>
            <div class="resumo-linha"><strong>Data/Hora</strong><span>${escaparHtml(resumo.dataHora)}</span></div>
        </div>
        <div class="resumo-bloco">
            <div class="resumo-item-nome"><strong>Itens do pedido</strong></div>
            <div class="resumo-itens">${itensHtml}</div>
            <div class="resumo-total"><span>Total</span><span>${formatarMoeda(resumo.total)}</span></div>
        </div>
        <div class="resumo-bloco" style="margin-bottom:0">
            <div class="resumo-linha" style="justify-content:center;color:#2e7d32;font-weight:600;margin-bottom:0">
                Pedido confirmado com sucesso!
            </div>
        </div>
    `;

    overlay.style.display = 'flex';
    atualizarEstadoModalAberto();
}

function fecharResumoPedido(event) {
    const overlay = document.getElementById('resumoModalOverlay');
    if (!overlay) return false;
    if (event && event.target && event.target !== overlay) return false;
    overlay.style.display = 'none';
    atualizarEstadoModalAberto();
    return true;
}

function abrirCentoModal() {
    const overlay = document.getElementById('centoModalOverlay');
    if (!overlay) return;
    overlay.style.display = 'flex';
    atualizarEstadoModalAberto();
}

function fecharCentoModal(event) {
    const overlay = document.getElementById('centoModalOverlay');
    if (!overlay) return false;
    if (event && event.target && event.target !== overlay) return false;
    overlay.style.display = 'none';
    atualizarEstadoModalAberto();
    return true;
}

function mostrarNotificacao(mensagem) {
    const notification = document.getElementById('notification');
    notification.textContent = mensagem;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function renderizarCento() {
    const container = document.getElementById('centoSabores');
    container.innerHTML = '';
    brigadeiros.forEach(b => {
        centoSelecionados[b.id] = 0;
        const div = document.createElement('div');
        div.className = 'sabor-toggle';
        div.id = `cento-card-${b.id}`;
        div.innerHTML = `
            <span class="sabor-toggle-nome">${b.nome}</span>
            <div class="sabor-toggle-qty">
                <button onclick="centoAjustar(${b.id}, -1)">-</button>
                <span id="cento-qty-${b.id}">0</span>
                <button onclick="centoAjustar(${b.id}, 1)">+</button>
                <button onclick="centoAjustar(${b.id}, 5)">+5</button>
                <button onclick="centoAjustar(${b.id}, 10)">+10</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function centoAjustar(id, delta) {
    const total = Object.values(centoSelecionados).reduce((a, b) => a + b, 0);
    const novo = centoSelecionados[id] + delta;

    if (novo < 0) return;
    if (delta > 0 && total >= 100) return;

    centoSelecionados[id] = novo;
    document.getElementById(`cento-qty-${id}`).textContent = novo;

    const card = document.getElementById(`cento-card-${id}`);
    if (novo > 0) card.classList.add('selecionado');
    else card.classList.remove('selecionado');

    atualizarResumoCento();
}

function atualizarResumoCento() {
    const total = Object.values(centoSelecionados).reduce((a, b) => a + b, 0);
    const contador = document.getElementById('centoContador');
    const btn = document.getElementById('addCentoBtn');
    const listaResumo = document.getElementById('centoListaResumo');
    const totalValorEl = document.getElementById('centoTotalValor');
    const contadorCompact = document.getElementById('centoCompactContador');
    const totalCompact = document.getElementById('centoCompactTotal');
    const openBtn = document.getElementById('centoOpenBtn');

    contador.textContent = `${total} / 100`;
    contador.className = 'cento-contador' + (total > 100 ? ' excesso' : '');

    let valorTotal = 0;
    listaResumo.innerHTML = '';
    brigadeiros.forEach(b => {
        const qty = centoSelecionados[b.id];
        if (qty > 0) {
            const subtotal = qty * b.preco;
            valorTotal += subtotal;
            const linha = document.createElement('div');
            linha.className = 'cento-resumo-linha';
            linha.innerHTML = `<span>${qty}x ${b.nome}</span><span>R$ ${subtotal.toFixed(2)}</span>`;
            listaResumo.appendChild(linha);
        }
    });

    const valorComDesconto = valorTotal * 0.9;
    totalValorEl.innerHTML = total === 100
        ? `<s style="color:#aaa;font-size:0.8em">R$ ${valorTotal.toFixed(2)}</s> R$ ${valorComDesconto.toFixed(2)}`
        : `R$ ${valorTotal.toFixed(2)}`;

    if (contadorCompact) contadorCompact.textContent = `${total} / 100`;
    if (totalCompact) totalCompact.textContent = `R$ ${(total === 100 ? valorComDesconto : valorTotal).toFixed(2)}`;
    if (openBtn) {
        openBtn.textContent = total < 100
            ? `Selecionar Sabores (faltam ${100 - total})`
            : 'Cento pronto: revisar sabores';
    }

    btn.disabled = total !== 100;
    btn.textContent = total < 100
        ? `Adicionar Cento ao Pedido (faltam ${100 - total})`
        : 'Adicionar Cento ao Pedido';
}

function adicionarCentoAoCarrinho() {
    const total = Object.values(centoSelecionados).reduce((a, b) => a + b, 0);
    if (total !== 100) return;

    let valorTotal = 0;
    const saboresDesc = [];
    brigadeiros.forEach(b => {
        const qty = centoSelecionados[b.id];
        if (qty > 0) {
            valorTotal += qty * b.preco;
            saboresDesc.push(`${qty}x ${b.nome}`);
        }
    });

    carrinho.push({
        id: `cento-${Date.now()}`,
        nome: 'Cento de Brigadeiros',
        detalhe: saboresDesc.join(', '),
        preco: valorTotal * 0.9,
        quantidade: 1,
        isCento: true
    });

    brigadeiros.forEach(b => {
        centoSelecionados[b.id] = 0;
        document.getElementById(`cento-qty-${b.id}`).textContent = 0;
        document.getElementById(`cento-card-${b.id}`).classList.remove('selecionado');
    });

    atualizarResumoCento();
    atualizarCarrinho();
    mostrarNotificacao('Cento de brigadeiros adicionado ao pedido!');
    fecharCentoModal();
}

document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (fecharResumoPedido()) return;
    fecharCentoModal();
});

renderizarMenu();
renderizarCento();
atualizarCarrinho();
atualizarResumoCento();


