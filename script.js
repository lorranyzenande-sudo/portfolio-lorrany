// Seleciona o formulário
const formulario = document.getElementById('formContato');

// Verifica se o formulário existe na página
if (formulario) {

    formulario.addEventListener('submit', function(event) {

        // Impede o envio real do formulário
        event.preventDefault();

        // Captura os valores digitados
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Expressão regular para validar e-mail
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Verifica se todos os campos foram preenchidos
        if (!nome || !email || !mensagem) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Verifica se o e-mail está em formato válido
        if (!emailValido.test(email)) {
            alert('Por favor, digite um e-mail válido.');
            return;
        }

        // Simulação de envio
        alert('Mensagem enviada com sucesso!');

        // Limpa os campos
        formulario.reset();
    });
}