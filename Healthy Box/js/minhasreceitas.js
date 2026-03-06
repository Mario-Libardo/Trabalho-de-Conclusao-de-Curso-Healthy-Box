const links = document.querySelectorAll('#menu a');
const currentPage = window.location.pathname.split('/').pop();
links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

let receitaAtual = null;

// 🔹 Carregar receitas do servidor
async function carregarReceitas() {
    const lista = document.getElementById('lista-receitas');
    lista.innerHTML = ''; // limpa lista

    try {
        const response = await fetch('../backend/minhasreceitas.php?acao=listar');
        const data = await response.json();

        if (data.erro) {
            console.error('Erro do servidor:', data.erro);
            alert('Erro: ' + data.erro);
            return;
        }

        data.forEach(receita => {
            const item = document.createElement('li');
            item.textContent = `${receita.remedio} (${receita.data_criacao.split(' ')[0]})`;
            item.addEventListener('click', () => abrirModalBanco(receita));
            lista.appendChild(item);
        });
    } catch (erro) {
        console.error('Erro ao carregar receitas:', erro);
        alert('Erro ao carregar receitas. Veja o console.');
    }
}

// 🔹 Abrir modal com a receita
function abrirModalBanco(receita) {
    let conteudo = '';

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

    receitaAtual = receita;
}

// 🔹 Habilitar edição
function habilitarEdicao() {
    const textarea = document.getElementById('modal-texto');
    const botaoSalvar = document.querySelector('.btn-salvar');

    const estaEditavel = !textarea.hasAttribute('readonly');

    if (estaEditavel) {
        textarea.setAttribute('readonly', true);
        botaoSalvar.disabled = true;
    } else {
        textarea.removeAttribute('readonly');
        botaoSalvar.disabled = false;
    }
}

// 🔹 Salvar alterações
async function salvarEdicao() {
    const textarea = document.getElementById('modal-texto');
    const id = textarea.dataset.id;
    const linhas = textarea.value.split('\n');

    const dados = { id };

    for (let linha of linhas) {
        const partes = linha.split(':');
        if (partes.length < 2) continue;
        const chave = partes[0].trim().toLowerCase();
        const valor = partes.slice(1).join(':').trim();
        dados[chave] = valor;
    }

    try {
        const response = await fetch('../backend/minhasreceitas.php?acao=editar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.mensagem) {
            alert(resultado.mensagem);
            textarea.setAttribute('readonly', true);
            document.querySelector('.btn-salvar').disabled = true;
            carregarReceitas();
        } else {
            alert('Erro ao salvar: ' + (resultado.erro || 'desconhecido'));
        }
    } catch (erro) {
        console.error('Erro ao salvar:', erro);
        alert('Erro na requisição.');
    }
}

// 🔹 Excluir receita
async function excluirReceita() {
    if (!receitaAtual) return;

    const confirmar = confirm('Deseja realmente excluir esta receita?');
    if (!confirmar) return;

    const id = receitaAtual.id;

    try {
        const response = await fetch(`../backend/minhasreceitas.php?acao=excluir&id=${id}`, {
            method: 'GET' // ou 'DELETE' se quiser ser mais RESTful, mas o PHP está aceitando GET
        });

        const resultado = await response.json();

        if (resultado.mensagem) {
            alert(resultado.mensagem);
            fecharModal();
            carregarReceitas();
        } else {
            alert(resultado.erro || 'Erro ao excluir receita.');
        }
    } catch (erro) {
        console.error('Erro ao excluir:', erro);
        alert('Erro ao excluir receita.');
    }
}

// 🔹 Fechar modal
function fecharModal() {
    document.getElementById('modal-receita').style.display = 'none';
    document.getElementById('opcoes-container').style.display = 'none';
    receitaAtual = null;
}

// 🔹 Carrega automaticamente
document.addEventListener('DOMContentLoaded', carregarReceitas);


const botao = document.getElementById("btnEditar");

botao.addEventListener("click", () => {
    botao.classList.toggle("ativo");
});