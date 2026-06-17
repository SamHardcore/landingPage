const botoes = document.querySelectorAll('.btn-card');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const descricao = botao.previousElementSibling;

        descricao.classList.toggle("ativa");

        if(descricao.classList.contains("ativa")) {
            botao.textContent = "Ocultar descrição";
        } else {
            botao.textContent = "Ver descrição";
        }

    });
});