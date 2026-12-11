// 1. Menu Responsivo (Mobile)
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('aberto');
    });

    // Fecha o menu automaticamente ao clicar em algum link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('aberto');
        });
    });
}

// 2. Filtro de Projetos por Categoria (página projetos.html)
const botoesFiltro = document.querySelectorAll('.filtro-btn');
const cardsProjeto = document.querySelectorAll('.card-projeto[data-categoria]');

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        const categoriaSelecionada = botao.getAttribute('data-categoria');

        cardsProjeto.forEach(card => {
            const categoriaCard = card.getAttribute('data-categoria');
            if (categoriaSelecionada === 'todos' || categoriaCard.includes(categoriaSelecionada)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
// 3. Pré-seleciona o serviço no formulário de contato via URL (?servico=...)
const params = new URLSearchParams(window.location.search);
const servicoEscolhido = params.get('servico');
const selectAssunto = document.getElementById('assunto');

if (servicoEscolhido && selectAssunto) {
    selectAssunto.value = servicoEscolhido;
}
