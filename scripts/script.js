// Темная/светлая тема
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.setTheme(this.currentTheme);
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        const icon = this.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(this.currentTheme);
    }
}

// Анимация "Типичный кодер"
class CoderAnimation {
    constructor() {
        this.outputElement = document.getElementById('codeOutput');
        this.codeSnippets = [
            'function welcome() {\n  return "Hello, World!";\n}',
            '<?php\nclass Developer {\n  public $skills = ["Go", "JS", "HTML"];\n}',
            'const developer = {\n  name: "Max_M",\n  passion: "создавать крутые вещи"\n};',
            '#include <iostream>\nint main() {\n  std::cout << "I ❤ coding";\n}'
        ];
        this.currentSnippet = 0;
        this.isDeleting = false;
        this.text = '';
        this.init();
    }

    init() {
        this.typeWriter();
    }

    typeWriter() {
        const fullText = this.codeSnippets[this.currentSnippet];
        const speed = this.isDeleting ? 50 : 100;

        if (this.isDeleting) {
            this.text = fullText.substring(0, this.text.length - 1);
        } else {
            this.text = fullText.substring(0, this.text.length + 1);
        }

        this.outputElement.innerHTML = this.text.replace(/\n/g, '<br>');
        this.outputElement.scrollTop = this.outputElement.scrollHeight;

        if (!this.isDeleting && this.text === fullText) {
            setTimeout(() => {
                this.isDeleting = true;
                this.typeWriter();
            }, 2000);
        } else if (this.isDeleting && this.text === '') {
            this.isDeleting = false;
            this.currentSnippet = (this.currentSnippet + 1) % this.codeSnippets.length;
            setTimeout(() => this.typeWriter(), 500);
        } else {
            setTimeout(() => this.typeWriter(), speed);
        }
    }
}

// Плавная прокрутка к якорям
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимация при прокрутке
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Ховер-эффекты для карточек
function initCardHoverEffects() {
    document.querySelectorAll('.skill-category, .timeline-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    new ThemeManager();
    new CoderAnimation();
    initSmoothScrolling();
    initScrollAnimations();
    initCardHoverEffects();
});

class ScrollToTop {
    constructor() {
        this.button = document.getElementById('scrollToTop');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                this.button.classList.add('show');
            } else {
                this.button.classList.remove('show');
            }
        });

        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Модальные окна для контактов
class ContactManager {
    constructor() {
        this.phoneModal = document.getElementById('phoneModal');
        this.emailModal = document.getElementById('emailModal');
        this.init();
    }

    init() {
        // Обработчики кнопок
        document.querySelector('.phone-btn').addEventListener('click', () => this.openPhoneModal());
        document.querySelector('.email-btn').addEventListener('click', () => this.openEmailModal());

        // Закрытие модальных окон
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => this.closeModals());
        });

        // Закрытие по клику вне модального окна
        window.addEventListener('click', (e) => {
            if (e.target === this.phoneModal || e.target === this.emailModal) {
                this.closeModals();
            }
        });

        // Копирование номера телефона
        document.getElementById('copyPhoneBtn').addEventListener('click', () => this.copyPhoneNumber());

        // Отправка email формы
        document.getElementById('emailForm').addEventListener('submit', (e) => this.handleEmailSubmit(e));
    }

    openPhoneModal() {
        this.phoneModal.style.display = 'block';
    }

    openEmailModal() {
        this.emailModal.style.display = 'block';
        // Очищаем форму при открытии
        document.getElementById('emailForm').reset();
        this.hideEmailStatus();
    }

    closeModals() {
        this.phoneModal.style.display = 'none';
        this.emailModal.style.display = 'none';
        this.hideEmailStatus();
    }

    copyPhoneNumber() {
        const phoneNumber = document.querySelector('.phone-number').textContent;
        navigator.clipboard.writeText(phoneNumber).then(() => {
            this.showPhoneStatus('Номер скопирован в буфер обмена!', 'success');
        }).catch(() => {
            this.showPhoneStatus('Не удалось скопировать номер', 'error');
        });
    }

    handleEmailSubmit(e) {
        e.preventDefault();

        const subject = document.getElementById('emailSubject').value;
        const message = document.getElementById('emailMessage').value;
        const email = 'your.email@example.com'; // ЗАМЕНИТЕ НА ВАШ РЕАЛЬНЫЙ EMAIL

        // Валидация
        if (!subject.trim() || !message.trim()) {
            this.showEmailStatus('Пожалуйста, заполните все поля', 'error');
            return;
        }

        // Создаем URL для Gmail с предзаполненными данными
        const gmailUrl = this.createGmailUrl(email, subject, message);

        this.showEmailStatus('Открывается Gmail...', 'success');

        // Открываем Gmail в новом окне
        setTimeout(() => {
            window.open(gmailUrl, '_blank', 'width=800,height=600');
            this.closeModals();
        }, 500);
    }

    createGmailUrl(to, subject, body) {
        // Кодируем параметры для URL
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);

        // URL для создания нового письма в Gmail
        return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodedSubject}&body=${encodedBody}`;
    }


    showPhoneStatus(message, type) {
        let statusElement = document.querySelector('#phoneModal .status-message');
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.className = 'status-message';
            document.querySelector('#phoneModal .modal-actions').appendChild(statusElement);
        }

        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;

        setTimeout(() => {
            statusElement.textContent = '';
            statusElement.className = 'status-message';
        }, 3000);
    }

    showEmailStatus(message, type) {
        const statusElement = document.getElementById('emailStatus');
        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;
    }

    hideEmailStatus() {
        const statusElement = document.getElementById('emailStatus');
        statusElement.textContent = '';
        statusElement.className = 'status-message';
    }
}

// Анимация прогресс-баров навыков
class SkillsAnimation {
    constructor() {
        this.levelBars = document.querySelectorAll('.level-bar');
        this.hasAnimated = false;
        this.init();
    }

    init() {
        // Запускаем анимацию при попадании в зону видимости
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateSkillBars();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.3 });

        const skillsSection = document.querySelector('#skills');
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    }

    animateSkillBars() {
        this.levelBars.forEach((bar, index) => {
            const level = bar.getAttribute('data-level');
            // Устанавливаем задержку для последовательной анимации
            setTimeout(() => {
                bar.style.width = level + '%';
            }, index * 150); // 150ms задержка между каждым навыком
        });
    }
}


// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    new ThemeManager();
    new CoderAnimation();
    new ScrollToTop();
    new ContactManager();
    new SkillsAnimation(); // ← добавьте эту строку
    initSmoothScrolling();
    initScrollAnimations();
    initCardHoverEffects();
});
