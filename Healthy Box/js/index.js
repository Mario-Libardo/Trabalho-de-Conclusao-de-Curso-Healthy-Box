
function criarConta() {

    event.preventDefault();
    window.location.href = "cadastro.html" // Redireciona para pagina de login

}

function btnVoltar() {

    event.preventDefault();
    window.location.href = "index.html" // Redireciona para pagina de login

}

function mascaraTelefone(campo) {
    let valor = campo.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
    valor = valor.replace(/(\d{5})(\d{4})$/, '$1-$2');
    campo.value = valor;
}