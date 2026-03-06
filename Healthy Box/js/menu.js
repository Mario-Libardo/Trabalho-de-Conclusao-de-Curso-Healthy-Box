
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

