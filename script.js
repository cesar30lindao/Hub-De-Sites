/* ======================== SCRIPT.JS - Funcionalidades do Site ======================== */

// FAQ - Abrir/Fechar
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.closest('.faq-item');
        const isActive = faqItem.classList.contains('active');
        
        // Fechar todos os outros FAQ
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Alternar o atual
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Formulário de Contato
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        
        // Mensagem WhatsApp
        const message = `Olá! Gostaria de agendar um serviço.\n\nDados:\nNome: ${name}\nTelefone: ${phone}\nServiço: ${service}\nData: ${date}\nHorário: ${time}`;
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappLink = `https://wa.me/5511999999999?text=${encodedMessage}`;
        
        // Abrir WhatsApp
        window.open(whatsappLink, '_blank');
        
        // Mostrar confirmação
        alert('Obrigado! Você será redirecionado para o WhatsApp para confirmar seu agendamento.');
        
        // Limpar formulário
        contactForm.reset();
    });
}

// Smooth Scroll para Links de Navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Scroll Reveal - Animação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos
document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .step-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Contador de Audiência (estatísticas)
const countUp = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('pt-BR');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('pt-BR');
        }
    }, 16);
};

// Iniciar contador quando scroll chega na seção authority
const authoritySection = document.querySelector('.authority');
if (authoritySection) {
    let counted = false;
    window.addEventListener('scroll', () => {
        if (!counted && window.scrollY > authoritySection.offsetTop - 500) {
            document.querySelectorAll('.authority-number').forEach(el => {
                const num = parseInt(el.textContent.replace(/\D/g, ''));
                countUp(el, num);
            });
            counted = true;
        }
    });
}

// Validação de Formulário
const inputs = document.querySelectorAll('.form-group input, .form-group select');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim()) {
            this.style.borderColor = 'var(--primary)';
        } else {
            this.style.borderColor = 'var(--border)';
        }
    });
});

// Efeito de Ripple nos Botões
document.querySelectorAll('.btn-primary, .btn-service, .btn-submit').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.className = 'ripple';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Menu Mobile - Toggle
const navLinks = document.querySelectorAll('nav a:not(.cta-nav)');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Fechar menu se aberto
        const nav = document.querySelector('nav');
        if (nav.style.display === 'flex') {
            nav.style.display = 'none';
        }
    });
});

// Detectar scroll para mudar estilo do header
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY;
    const topbar = document.querySelector('.topbar');
    
    if (scrollTop > 100) {
        topbar.style.background = 'rgba(11, 18, 32, 0.95)';
        topbar.style.backdropFilter = 'blur(10px)';
    } else {
        topbar.style.background = 'var(--darker)';
        topbar.style.backdropFilter = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// Loading Lazy Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Animação de Entrada
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* Efeito de Ripple CSS */
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-service, .btn-submit {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('✓ Script carregado com sucesso');
