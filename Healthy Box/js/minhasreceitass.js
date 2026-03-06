// Pega todos os links do menu
const links = document.querySelectorAll('#menu a');

// Pega o caminho atual da página (ex: /minhasreceitas.html)
const currentPage = window.location.pathname.split('/').pop();

// Loop nos links pra comparar com a página atual
links.forEach(link => {
    const linkPage = link.getAttribute('href');

    if (linkPage === currentPage) {
        link.classList.add('active'); // adiciona classe se for a página atual
    }
});

function abrirModalBanco(receita) {
    let conteudo = '';

    // Exibe os campos, menos os técnicos
    for (const [chave, valor] of Object.entries(receita)) {
        if (['id', 'usuario_id', 'data_criacao'].includes(chave)) continue;
        const label = chave.charAt(0).toUpperCase() + chave.slice(1);
        conteudo += `${label}: ${valor ?? ''}\n`;
    }

    document.getElementById('modal-titulo').textContent = receita.remedio;
    const textarea = document.getElementById('modal-texto');
    textarea.value = conteudo.trim();
    textarea.dataset.id = receita.id;
    textarea.setAttribute('readonly', true);

    document.getElementById('modal-receita').style.display = 'block';
    document.getElementById('opcoes-container').style.display = 'flex';
    document.querySelector('.btn-salvar').disabled = true;

    window.receitaAtual = receita;
}

function habilitarEdicao() {
    const textarea = document.getElementById('modal-texto');
    textarea.removeAttribute('readonly');
    document.querySelector('.btn-salvar').disabled = false;
}

async function salvarEdicao() {
    const id = document.getElementById('modal-texto').dataset.id;
    const texto = document.getElementById('modal-texto').value;

    const linhas = texto.split('\n');
    const dados = {};

    for (let linha of linhas) {
        const partes = linha.split(':');
        if (partes.length < 2) continue;
        const chave = partes[0].trim().toLowerCase();
        const valor = partes.slice(1).join(':').trim();
        dados[chave] = valor;
    }

    // Inclui o ID da receita
    dados['id'] = id;

    try {
        const response = await fetch('../php/minhasreceitas.php?acao=editar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.mensagem) {
            alert(resultado.mensagem);
            document.getElementById('modal-texto').setAttribute('readonly', true);
            document.querySelector('.btn-salvar').disabled = true;
            carregarReceitas();
        } else {
            alert('Erro ao salvar.');
        }
    } catch (erro) {
        console.error('Erro ao salvar:', erro);
        alert('Erro na requisição.');
    }
}

