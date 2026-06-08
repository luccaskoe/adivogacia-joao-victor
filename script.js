
/* NAV BAR */

// Menu Mobile Toggle
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navbarOverlay = document.getElementById('navbar-overlay');
const navLinks = document.querySelectorAll('.navbar__link-mobile');

// Abrir menu
navToggle.addEventListener('click', () => {
    navbarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Fechar menu
navClose.addEventListener('click', () => {
    navbarOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Fechar ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbarOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Fechar ao clicar fora
navbarOverlay.addEventListener('click', (e) => {
    if (e.target === navbarOverlay) {
        navbarOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});




/* FAQs */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const activeItem = document.querySelector(".faq-item.active");

        if(activeItem && activeItem !== item){
            activeItem.classList.remove("active");
            activeItem.querySelector(".faq-answer").style.maxHeight = 0;
        }

        item.classList.toggle("active");

        const answer = item.querySelector(".faq-answer");

        if(item.classList.contains("active")){
            answer.style.maxHeight = answer.scrollHeight + "px";
        }else{
            answer.style.maxHeight = 0;
        }

    });

});