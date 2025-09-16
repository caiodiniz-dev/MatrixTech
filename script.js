
// Matrix Rain Effect - VERSÃO FUNCIONAL
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-rain');
        if (!this.canvas) {
            console.error('Canvas matrix-rain não encontrado!');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        
        // Caracteres Matrix
        this.chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.charArray = this.chars.split('');
        
        this.fontSize = 18;
        this.drops = [];
        this.columns = 0;
        
        console.log('🌧️ Iniciando Matrix Rain...');
        this.init();
        this.animate();
        this.handleResize();
    }

    init() {
        // Definir tamanho do canvas
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        // Calcular colunas
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        
        // Inicializar drops
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.floor(Math.random() * -100);
        }
        
        console.log(`Canvas: ${this.canvas.width}x${this.canvas.height}, Colunas: ${this.columns}`);
    }

    animate() {
        // Fundo preto transparente para efeito de trilha
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Configurar fonte e cor
        this.ctx.fillStyle = '#00FF41';
        this.ctx.font = `${this.fontSize}px 'Courier New', monospace`;
        
        // Desenhar chuva
        for (let i = 0; i < this.drops.length; i++) {
            // Caractere aleatório
            const char = this.charArray[Math.floor(Math.random() * this.charArray.length)];
            
            // Posições
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            // Desenhar caractere
            this.ctx.fillText(char, x, y);
            
            // Mover drop
            this.drops[i]++;
            
            // Reset quando sair da tela
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = Math.floor(Math.random() * -100);
            }
        }
        
        // Continuar animação
        requestAnimationFrame(() => this.animate());
    }

    handleResize() {
        window.addEventListener('resize', () => {
            this.init();
        });
    }
}

// Navigation
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        // Menu mobile
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.hamburger.classList.toggle('active');
                this.navMenu.classList.toggle('active');
            });
        }

        // Fechar menu ao clicar em link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.hamburger) this.hamburger.classList.remove('active');
                if (this.navMenu) this.navMenu.classList.remove('active');
            });
        });

        // Smooth scroll
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.98)';
                this.navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 65, 0.3)';
            } else {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
                this.navbar.style.boxShadow = 'none';
            }
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.content-card, .digital-card, .prediction-card, .timeline-item, .stat-item');
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.classList.add('fade-in');
        });

        this.observeElements();
        this.animateProgressBars();
        this.animateCounters();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 500);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando Matrix Tech...');
    
    // Matrix Rain PRIMEIRO!
    const matrixRain = new MatrixRain();
    
    // Outros sistemas
    new Navigation();
    new ScrollAnimations();
    
    // CTA Button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            document.querySelector('#technology').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    console.log('✅ Matrix Tech Online!');
});

// Performance
window.addEventListener('load', () => {
    console.log('🔋 Todos os sistemas carregados!');
});
