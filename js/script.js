// Aguarda o HTML carregar completamente antes de rodar o JS
document.addEventListener("DOMContentLoaded", () => {
    
    // --- CONTROLE DO ÁLBUM DE MEMÓRIAS (CARROSSEL) ---
    const slides = document.querySelectorAll('.slide-memorias');
    const btnAnt = document.getElementById('btn-ant');
    const btnProx = document.getElementById('btn-prox');
    let slideAtual = 0;

    // Função para mostrar o slide correto
    function mostrarSlide(indice) {
        // Remove a classe 'active' de todos os slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Ajusta o índice se passar dos limites
        if (indice >= slides.length) {
            slideAtual = 0;
        } else if (indice < 0) {
            slideAtual = slides.length - 1;
        } else {
            slideAtual = indice;
        }
        
        // Adiciona 'active' apenas no slide atual
        slides[slideAtual].classList.add('active');
    }

    // Eventos dos botões
    if (btnProx && btnAnt) {
        btnProx.addEventListener('click', () => {
            mostrarSlide(slideAtual + 1);
        });

        btnAnt.addEventListener('click', () => {
            mostrarSlide(slideAtual - 1);
        });
    }

});