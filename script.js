let currentLanguage = 'uz';

function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Til tugmalarini yangilash
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(lang + 'Btn').classList.add('active');
    
    // Matnlarni yangilash
    document.querySelectorAll('[data-uz][data-ru]').forEach(element => {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = element.getAttribute('data-' + lang);
        } else {
            element.textContent = element.getAttribute('data-' + lang);
        }
    });
    
    // Sarlavhani yangilash
    document.title = lang === 'uz' 
        ? 'Mening Shaxsiy Resumem' 
        : 'Моя Резюме';
    
    // LocalStorage ga saqlash
    localStorage.setItem('preferredLanguage', lang);
    
    console.log('Til o\'zgartirildi:', lang);
}

// Sayt yuklanganda
document.addEventListener('DOMContentLoaded', function() {
    console.log('2 tilli resume sayti yuklandi!');
    
    // Oldingi tanlangan tilni yuklash
    const savedLang = localStorage.getItem('preferredLanguage') || 'uz';
    switchLanguage(savedLang);
    
    // Til tugmalariga hodisa qo'shish
    document.getElementById('uzBtn').addEventListener('click', () => switchLanguage('uz'));
    document.getElementById('ruBtn').addEventListener('click', () => switchLanguage('ru'));
    
    // Qiziqishlar ro'yxatiga interaktivlik
    const interestItems = document.querySelectorAll('.interest-item');
    
    interestItems.forEach(item => {
        item.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.1) rotate(2deg)';
        });
        
        item.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Maqsadlar ro'yxatiga animatsiya
    const goals = document.querySelectorAll('.goals li');
    goals.forEach((goal, index) => {
        goal.style.opacity = '0';
        goal.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            goal.style.transition = 'all 0.5s ease';
            goal.style.opacity = '1';
            goal.style.transform = 'translateX(0)';
        }, index * 200);
    });
    
    // Sana va vaqtni ko'rsatish
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const uzDate = now.toLocaleDateString('uz-UZ', options);
        const ruDate = now.toLocaleDateString('ru-RU', options);
        
        console.log('Ozbekcha sana:', uzDate);
        console.log('Русская дата:', ruDate);
    }
    
    updateDateTime();
    
    // Scroll animatsiyasi
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Barcha sectionlarni kuzatish
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
});