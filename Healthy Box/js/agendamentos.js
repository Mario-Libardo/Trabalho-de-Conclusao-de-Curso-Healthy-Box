// Variáveis globais para manter controle do mês/ano atual e data selecionada
let mesAtual = new Date().getMonth();
let anoAtual = new Date().getFullYear();
let diaSelecionado = null;

// Função para obter nome do mês
function getNomeMes(mes) {
    const meses = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril',
        'Maio', 'Junho', 'Julho', 'Agosto',
        'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    return meses[mes];
}

// Função para renderizar o calendário
function renderCalendario() {
    const dataAtual = new Date();
    const tbody = document.getElementById('dias-calendario');
    tbody.innerHTML = '';

    // Atualiza cabeçalho com mês e ano
    const header = document.getElementById('mes-ano');
    header.textContent = `${getNomeMes(mesAtual)} ${anoAtual}`;

    const primeiroDia = new Date(anoAtual, mesAtual, 1).getDay();
    const ultimoDia = new Date(anoAtual, mesAtual + 1, 0).getDate();

    let linha = document.createElement('tr');
    let diaContador = 1;

    // Células vazias antes do primeiro dia
    for (let i = 0; i < primeiroDia; i++) {
        const celulaVazia = document.createElement('td');
        linha.appendChild(celulaVazia);
    }

    // Cria os dias do mês
    while (diaContador <= ultimoDia) {
        if (linha.children.length === 7) {
            tbody.appendChild(linha);
            linha = document.createElement('tr');
        }

        const coluna = document.createElement('td');
        const diaAtual = diaContador; // Captura o valor correto!
        coluna.textContent = diaAtual;

        // Marca dia atual
        const hoje = new Date();
        if (diaContador === hoje.getDate() && mesAtual === hoje.getMonth() && anoAtual === hoje.getFullYear()) {
            coluna.classList.add('dia-atual');
        }

        // Fim de semana
        const diaSemana = new Date(anoAtual, mesAtual, diaContador).getDay();
        if (diaSemana === 0 || diaSemana === 6) {
            coluna.classList.add('fim-de-semana');
        }

        // Clique no dia
        coluna.addEventListener('click', () => {
            // Remove destaque anterior
            const todasTd = document.querySelectorAll('#dias-calendario td');
            todasTd.forEach(td => td.classList.remove('selecionado'));

            // Marca novo dia
            coluna.classList.add('selecionado');
            diaSelecionado = diaAtual; // Usa a variável correta capturada
            document.getElementById('data-selecionada').textContent = `Anotação para ${diaSelecionado}/${mesAtual + 1}/${anoAtual}`;
            document.getElementById('anotacao-texto').value = '';
            document.getElementById('anotacao-container').style.display = 'block';
            document.getElementById('formulario-container').style.display = 'block';
        });

        linha.appendChild(coluna);
        diaContador++;
    }

    // Última linha
    if (linha.children.length > 0) {
        tbody.appendChild(linha);
    }
}

// Função para mudar mês
function mudarMes(direcao) {
    mesAtual += direcao;
    if (mesAtual < 0) {
        mesAtual = 11;
        anoAtual--;
    } else if (mesAtual > 11) {
        mesAtual = 0;
        anoAtual++;
    }
    // Re-renderiza calendário
    renderCalendario();
    // Esconde anotação ao mudar mês
    document.getElementById('anotacao-container').style.display = 'none';
}

function maisAno(direcao){

    anoAtual++;
  
    renderCalendario();
    // Esconde anotação ao mudar mês
    document.getElementById('anotacao-container').style.display = 'none';

}

function menosAno(direcao){

    anoAtual--;
  
    renderCalendario();
    // Esconde anotação ao mudar mês
    document.getElementById('anotacao-container').style.display = 'none';

}

// Função para salvar anotação em arquivo .txt
function salvarFormulario() {
    if (diaSelecionado === null) {
        alert("Selecione uma data antes de salvar.");
        return;
    }

    const campos = [
        "remedio", "indicacao", "dose", "intervalo", "duracao",
        "forma", "efeitos", "contraindicacoes", "interacoes",
        "armazenamento", "precaucoes", "validade", "anotacao-texto"
    ];

    let conteudo = `Data: ${diaSelecionado}/${mesAtual + 1}/${anoAtual}\n\n`;

    campos.forEach(id => {
        const valor = document.getElementById(id).value;
        conteudo += `${id.charAt(0).toUpperCase() + id.slice(1)}: ${valor}\n`;
    });

    const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);

    const nomeRemedio = document.getElementById("remedio").value.trim().replace(/\s+/g, "_");
    const nomeArquivo = `Medicamento:${nomeRemedio}-${diaSelecionado}/${mesAtual + 1}/${anoAtual}`;
    link.download = `${nomeArquivo}.txt`;
    link.click();

    // Salva também no localStorage!
    localStorage.setItem(nomeArquivo, conteudo);
    console.log(`Salvando no localStorage: ${nomeArquivo}`);

    alert("Dados salvos com sucesso!");
    document.getElementById("formulario-medicamento").reset();
    document.getElementById("formulario-container").style.display = "none";
    document.getElementById("anotacao-container").style.display = "none";
}

// Inicializa o calendário ao carregar a página
document.addEventListener('DOMContentLoaded', renderCalendario);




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

