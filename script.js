/* ==========================================
   MENU MOBILE (HAMBÚRGUER)
   Esta função detecta o clique no ícone do 
   menu no celular e mostra/esconde a navegação.
   ========================================== */
const hamburger = document.querySelector('.header__hamburger');
const nav = document.querySelector('.header__nav');
const menuLinks = document.querySelectorAll('.header__menu a');

// Ao clicar no ícone do hambúrguer, altera a classe 'active'
hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Troca o ícone de barras para um "X" quando aberto
    const icon = hamburger.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Ao clicar em um link do menu mobile, fecha o menu automaticamente
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-xmark');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});


/* ==========================================
   ANIMAÇÃO DE SCROLL (SCROLL REVEAL)
   Esta função observa quando um elemento com 
   a classe '.reveal' entra na tela e adiciona
   a classe '.active' para disparar o CSS fade-in.
   ========================================== */
function reveal() {
    const reveals = document.querySelectorAll('.reveal');

    for (let i = 0; i < reveals.length; i++) {
        // Pega o tamanho da janela do navegador
        const windowHeight = window.innerHeight;
        // Pega a distância do elemento até o topo da tela
        const elementTop = reveals[i].getBoundingClientRect().top;
        // Ponto de gatilho para a animação começar
        const elementVisible = 100;

        // Se o elemento estiver dentro do campo de visão, adiciona a classe
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

// Escuta o evento de rolagem da página e dispara a função
window.addEventListener('scroll', reveal);

// Dispara a função uma vez no carregamento para os elementos do topo (Hero)
reveal();

/* ==========================================
   ACCORDION (FAQ / DÚVIDAS FREQUENTES)
   Esta função gerencia a abertura e fechamento
   das perguntas da seção de FAQ.
   ========================================== */
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question.addEventListener('click', () => {
        // Fecha os outros itens automaticamente (efeito sanfona)
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq__answer').style.maxHeight = null;
            }
        });

        // Alterna o estado do item clicado
        item.classList.toggle('active');
        
        // Define a altura máxima baseada no tamanho do conteúdo interno
        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});

/* ==========================================
   AVISO DE COOKIES (LGPD)
   Controla a exibição do banner e salva
   a preferência no navegador do usuário.
   ========================================== */
const cookieBanner = document.getElementById('cookieBanner');
const acceptCookiesBtn = document.getElementById('acceptCookies');

// Verifica se o usuário NÃO tem a chave 'cookiesAccepted' salva
if (!localStorage.getItem('cookiesAccepted')) {
    // Remove a classe hidden após 1 segundo para o banner subir suavemente
    setTimeout(() => {
        cookieBanner.classList.remove('hidden');
    }, 1000);
}

// Ação ao clicar no botão "Entendi e Aceito"
acceptCookiesBtn.addEventListener('click', () => {
    cookieBanner.classList.add('hidden'); // Desce o banner escondendo-o
    localStorage.setItem('cookiesAccepted', 'true'); // Salva no navegador que o usuário aceitou
});