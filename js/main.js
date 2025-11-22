// ==================== MAIN.JS - INTERATIVIDADE DA LANDING PAGE ==================== 

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar contador regressivo de 10 minutos
    initializeCountdown();

    // Smooth scroll para CTAs
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary, .cta-final');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simulação de clique no botão (você pode integrar com seu sistema de vendas)
            console.log('CTA clicado:', this.textContent);
            
            // Aqui você pode adicionar:
            // - Redirecionamento para checkout
            // - Integração com Stripe, PayPal, etc.
            // - Rastreamento de eventos (Google Analytics, Facebook Pixel)
            
            // Exemplo de alerta (remover em produção):
            // alert('Redirecionando para checkout...');
        });
    });

    // Animação de scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contador de urgência (opcional - para criar sensação de escassez)
    initializeUrgencyCounter();

    // Rastreamento de eventos (integração com Google Analytics)
    trackPageView();
});

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Inicializa o contador regressivo de 10 minutos
 */
function initializeCountdown() {
    let timeLeft = 10 * 60; // 10 minutos em segundos
    const countdownElement = document.getElementById('countdown');

    function updateCountdown() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        // Formatar com zeros à esquerda
        const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        if (countdownElement) {
            countdownElement.textContent = formattedTime;
        }

        // Mudar cor quando tempo está acabando (menos de 2 minutos)
        if (timeLeft <= 120) {
            if (countdownElement) {
                countdownElement.style.color = '#ff0055';
                countdownElement.style.animation = 'pulse 0.5s infinite';
            }
        }

        // Reiniciar contador quando chegar a zero
        if (timeLeft <= 0) {
            timeLeft = 10 * 60;
        } else {
            timeLeft--;
        }
    }

    // Atualizar a cada segundo
    updateCountdown(); // Atualizar imediatamente
    setInterval(updateCountdown, 1000);
}

/**
 * Inicializa um contador de urgência (estoque limitado)
 * Você pode customizar para mostrar estoque real do seu sistema
 */
function initializeUrgencyCounter() {
    // Simulação: mostrar quantos itens restam
    const stockRemaining = Math.floor(Math.random() * 15) + 5; // Entre 5 e 20
    console.log(`Estoque simulado: ${stockRemaining} unidades`);
    
    // Você pode adicionar lógica aqui para atualizar a página com estoque real
}

/**
 * Rastreamento de página para Google Analytics (opcional)
 */
function trackPageView() {
    // Integrar com Google Analytics ou similar
    // gtag('event', 'page_view', {
    //     'page_title': 'Relógio Poedagar - Landing Page',
    //     'page_location': window.location.href
    // });
}

/**
 * Função para rastrear cliques em CTAs (para análise de conversão)
 */
function trackCTAClick(ctaName) {
    console.log(`CTA clicado: ${ctaName}`);
    
    // Integrar com Google Analytics
    // gtag('event', 'cta_click', {
    //     'cta_name': ctaName,
    //     'page_title': document.title
    // });
}

/**
 * Função para validar e enviar dados de contato (se necessário)
 */
function submitContactForm(email, phone) {
    // Validação básica
    if (!email || !isValidEmail(email)) {
        console.error('Email inválido');
        return false;
    }
    
    console.log('Formulário enviado:', { email, phone });
    // Aqui você pode enviar os dados para seu servidor
    return true;
}

/**
 * Validação de email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Função para integração com WhatsApp (opcional)
 */
function openWhatsApp() {
    const phoneNumber = '5511999999999'; // Substitua com seu número
    const message = 'Olá! Gostaria de saber mais sobre o relógio Poedagar.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message )}`;
    window.open(whatsappUrl, '_blank');
}

/**
 * Função para copiar cupom de desconto para clipboard
 */
function copyCoupon(couponCode) {
    navigator.clipboard.writeText(couponCode).then(() => {
        alert(`Cupom "${couponCode}" copiado com sucesso!`);
    }).catch(err => {
        console.error('Erro ao copiar cupom:', err);
    });
}

// ==================== EXPORTAR FUNÇÕES (se necessário) ====================

// Para uso em módulos ES6
// export { trackCTAClick, submitContactForm, isValidEmail, openWhatsApp, copyCoupon };
