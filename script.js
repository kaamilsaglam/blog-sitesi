// Mobile & Desktop Hamburger Menu Logic
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Typewriter
    if (document.getElementById("typewriter")) {
        setTimeout(type, 1000); 
    }
    
    // Initialize background
    initBackground();

    // Modal Logic for Projects
    initModal();
});

// Typewriter Effect
const textArray = [
    "AI Destekli Web Tasarımı",
    "Uygulama Geliştirme",
    "SaaS Araçları",
    "Otomasyon Hizmetleri"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const typewriterElement = document.getElementById("typewriter");
    if (!typewriterElement) return;

    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; 
    } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Background Canvas
function initBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = window.innerWidth < 768 ? 20 : 40; 

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = (Math.random() * 0.5) - 0.25;
            this.speedY = (Math.random() * 0.5) - 0.25;
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let gradient = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, Math.max(canvas.width, canvas.height));
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.02)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        requestAnimationFrame(animateParticles);
    }

    createParticles();
    animateParticles();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particlesArray = [];
        createParticles();
    });
}

// Modal Logic
function initModal() {
    const modalOverlay = document.getElementById('project-modal');
    if (!modalOverlay) return;

    const closeBtn = document.querySelector('.modal-close');
    const readMoreBtns = document.querySelectorAll('.read-more');

    // Data for projects
    const projectDetails = {
        'Otonom Asistan Mimarisi': `Bu proje, şirketlerin müşteri hizmetleri yükünü hafifletmek için tasarlandı. Sistemin kalbinde, müşterilerin ne sormak istediğini "anlayan" ve onlara tıpkı bir insan gibi cevap verebilen akıllı bir yapay zeka bulunuyor. Örneğin, bir müşteri kargo durumunu sorduğunda, bot bunu anlıyor, veritabanından bilgiyi çekiyor ve saniyeler içinde cevap veriyor. Bu sayede hem müşteri beklemiyor hem de şirket maliyet tasarrufu sağlıyor.`,
        
        'Büyük Veri Yönetim Paneli': `Özellikle çok sayıda veri üreten e-ticaret siteleri veya şirketler için geliştirilmiş bir yönetim ekranı (SaaS). Klasik sistemler milyonlarca satır veriyi işlerken donar veya yavaşlar. Bu projede kurduğumuz mimari sayesinde, tüm veriler saniyeler içinde işleniyor ve grafikler halinde size sunuluyor. Yani siz çayınızı yudumlarken, şirketinizin o anki satış grafiğini, hangi ürünün daha çok ilgi gördüğünü veya nerede sorun olduğunu canlı olarak izleyebiliyorsunuz.`,
        
        'İçerik Otomasyon Sistemi': `Blog yazarları, ajanslar ve web site sahipleri için bir "dijital yazar". Bu sistem internetteki güncel trendleri takip ediyor, sizin belirlediğiniz konularda Google'da (SEO) üst sıralara çıkacak makaleler yazıyor ve bunları otomatik olarak sitenizde yayınlıyor. Sizin tek yapmanız gereken ona bir anahtar kelime vermek; gerisini araştırma, yazma ve yayınlama dahil tamamen kendisi hallediyor.`
    };

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectCard = e.target.closest('.project-card');
            const title = projectCard.querySelector('h3').innerText;
            
            document.getElementById('modal-title').innerText = title;
            document.getElementById('modal-desc').innerText = projectDetails[title] || "Detaylar hazırlanıyor...";
            
            modalOverlay.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });
}
