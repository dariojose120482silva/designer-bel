// Menu responsivo
// Seleciona o elemento do botão de menu
const menuToggle = document.querySelector('.menu-toggle');
// Seleciona o elemento da lista de links de navegação
const navLinks = document.querySelector('.nav-links');

// Adiciona um evento de clique ao botão de menu
menuToggle.addEventListener('click', () => {
    // Adiciona ou remove a classe 'active' da lista de links de navegação
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link
// Seleciona todos os links dentro da lista de links de navegação
document.querySelectorAll('.nav-links a').forEach(link => {
    // Adiciona um evento de clique a cada link
    link.addEventListener('click', () => {
        // Remove a classe 'active' da lista de links de navegação, fechando o menu
        navLinks.classList.remove('active');
    });
});

// Filtro da galeria
// Seleciona todos os botões de filtro
const filterButtons = document.querySelectorAll('.filter-btn');
// Seleciona todos os itens da galeria
const galleryItems = document.querySelectorAll('.gallery-item');

// Adiciona um evento de clique a cada botão de filtro
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove a classe 'active' de todos os botões de filtro
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona a classe 'active' ao botão clicado
        button.classList.add('active');
        
        // Obtém o valor do atributo 'data-filter' do botão clicado
        const filter = button.getAttribute('data-filter');
        
        // Itera sobre cada item da galeria
        galleryItems.forEach(item => {
            // Se o filtro for 'all' ou a categoria do item corresponder ao filtro
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                // Exibe o item
                item.style.display = 'block';
            } else {
                // Oculta o item
                item.style.display = 'none';
            }
        });
    });
});

// Formulário de contato
// Seleciona o formulário de contato pelo ID
const contactForm = document.getElementById('contactForm');

// Adiciona um evento de envio ao formulário
contactForm.addEventListener('submit', function(e) {
    // Previne o comportamento padrão de envio do formulário
    e.preventDefault();
    
    // Coleta os valores dos campos do formulário
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simula o envio do formulário com um alerta
    alert(`Obrigado, ${name}! Sua mensagem foi enviada com sucesso. Em breve entrarei em contato.`);
    
    // Limpa os campos do formulário
    contactForm.reset();
});

// Efeito de rolagem suave
// Seleciona todos os links que começam com '#'
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Adiciona um evento de clique a cada link de âncora
    anchor.addEventListener('click', function(e) {
        // Previne o comportamento padrão de clique do link
        e.preventDefault();
        
        // Obtém o valor do atributo 'href' do link
        const targetId = this.getAttribute('href');
        // Se o href for apenas '#', não faz nada
        if(targetId === '#') return;
        
        // Seleciona o elemento de destino com base no ID
        const targetElement = document.querySelector(targetId);
        // Se o elemento de destino existir
        if(targetElement) {
            // Rola a página suavemente até o elemento de destino
            window.scrollTo({
                // Define a posição de rolagem com um deslocamento de 80 pixels
                top: targetElement.offsetTop - 80,
                // Define o comportamento de rolagem como suave
                behavior: 'smooth'
            });
        }
    });
});

// Mudar estilo do menu ao rolar
// Adiciona um evento de rolagem à janela
window.addEventListener('scroll', function() {
    // Seleciona o elemento de navegação
    const nav = document.querySelector('nav');
    // Se a posição de rolagem vertical for maior que 100 pixels
    if(window.scrollY > 100) {
        // Altera o preenchimento e o fundo do menu
        nav.style.padding = '10px 0';
        nav.style.background = 'rgba(26, 26, 46, 0.98)';
    } else {
        // Restaura o preenchimento e o fundo originais do menu
        nav.style.padding = '15px 0';
        nav.style.background = 'rgba(26, 26, 46, 0.95)';
    }
});
