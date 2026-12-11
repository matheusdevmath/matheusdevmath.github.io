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

// 3. Alternância de Abas na página de Serviços
const abasCategoria = document.querySelectorAll('.cat-tab');
const paineisCategoria = document.querySelectorAll('.cat-painel');

abasCategoria.forEach(aba => {
    aba.addEventListener('click', () => {
        abasCategoria.forEach(a => a.classList.remove('ativo'));
        paineisCategoria.forEach(p => p.classList.remove('ativo'));

        aba.classList.add('ativo');
        const alvo = document.getElementById(aba.getAttribute('data-target'));
        if (alvo) alvo.classList.add('ativo');
    });
});

// 4. Preenche automaticamente o serviço/pacote no contato.html
const params = new URLSearchParams(window.location.search);
const servicoEscolhido = params.get('servico');
const campoMensagem = document.getElementById('mensagem');

if (servicoEscolhido && campoMensagem) {
    campoMensagem.value = `Olá, Matheus! Tenho interesse no serviço: ${servicoEscolhido}.\n\nDetalhes do meu projeto: `;
}
