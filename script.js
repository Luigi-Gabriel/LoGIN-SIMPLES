document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');

    // Define um usuário e senha de exemplo para validação
    const validUsername = 'usuario';
    const validPassword = 'senha123';

    form.addEventListener('submit', (e) => {
        // Previne o comportamento padrão do formulário de recarregar a página
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === validUsername && password === validPassword) {
            // Se as credenciais estiverem corretas, redireciona ou mostra uma mensagem de sucesso
            alert('Login bem-sucedido!');
            // Exemplo de redirecionamento:
            // window.location.href = 'dashboard.html';
        } else {
            // Se as credenciais estiverem incorretas, mostra a mensagem de erro
            errorMessage.textContent = 'Usuário ou senha incorretos.';
            errorMessage.classList.add('visible');
        }
    });
});