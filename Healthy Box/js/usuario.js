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

document.getElementById('updateForm').addEventListener('submit', function (e) {
    const confirmacao = confirm('Tem certeza que deseja atualizar as alterações?');
    if (!confirmacao) {
        e.preventDefault(); // cancela só se o usuário negar
    }
});

function mascaraTelefone(campo) {
    let valor = campo.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
    valor = valor.replace(/(\d{5})(\d{4})$/, '$1-$2');
    campo.value = valor;
}