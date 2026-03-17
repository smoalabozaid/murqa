document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Logic
    const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
    const mobileMenu = document.querySelector('#mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // 2. Scroll Reveal Animation
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger on load

    // 3. Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Smooth Anchor Scrolling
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

    // 5. Automatic Image Slider
    const slides = document.querySelectorAll('.slide-item');
    if (slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;

        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % totalSlides;
            slides[currentSlide].classList.add('active');
        };

        setInterval(nextSlide, 3000); // Change image every 3 seconds
    }

    // 6. AI Chatbot Functionality
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbot');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');

    if (chatbotToggle && chatbotContainer) {
        // Toggle chatbot
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.add('active');
        });

        chatbotClose.addEventListener('click', () => {
            chatbotContainer.classList.remove('active');
        });

        // Language detection and responses
        const isEnglish = window.location.pathname.includes('/en/');

        function getBotResponse(userMessage) {
            const message = userMessage.toLowerCase().trim();

            if (isEnglish) {
                // Greetings
                if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
                    return "Hello! Welcome to Al Murqab Law Firm 👋\nHow can I help you today?\n• Our services\n• Contact us\n• Working hours";
                }
                // Services
                if (message.includes('service') || message.includes('lawyer') || message.includes('law') || message.includes('legal') || message.includes('case')) {
                    return "We specialize in 9 legal areas:\n\n1. ⚖️ Criminal Law\n2. 📜 Civil Law\n3. 💼 Commercial Law\n4. 🏢 Corporate Law\n5. 🏛️ Administrative Law\n6. 🏠 Real Estate Law\n7. 👷 Labor Law\n8. 👨‍👩‍👧 Family Law\n9. 🤝 Arbitration & Dispute Resolution\n\nContact us for a free consultation!";
                }
                // Working hours
                if (message.includes('hour') || message.includes('time') || message.includes('open') || message.includes('working') || message.includes('schedule') || message.includes('available')) {
                    return "🕐 Working Hours:\n\n• Sunday – Thursday: 9:00 AM – 6:00 PM\n• Saturday: 2:00 PM – 6:00 PM\n• Friday: Closed";
                }
                // Contact
                if (message.includes('contact') || message.includes('location') || message.includes('address') || message.includes('phone') || message.includes('email') || message.includes('where') || message.includes('call')) {
                    return "📍 Address: Salwa Road – Al Jazeera Petrol Station, Doha, Qatar\n📞 Phone: +974 71900190\n📧 Email: info@almurqablaw.com\n\n🕐 Sunday – Thursday: 9AM – 6PM\n🕐 Saturday: 2PM – 6PM";
                }
                return "Thank you for reaching out! You can:\n• Ask about our services\n• Ask for contact details\n• Ask about working hours\n\nOr call us directly: +974 71900190";
            } else {
                // Greetings Arabic
                if (message.includes('مرحبا') || message.includes('سلام') || message.includes('السلام') || message.includes('اهلا') || message.includes('أهلا') || message.includes('هلا')) {
                    return "مرحباً بك في مكتب المرقاب للمحاماة! 👋\nكيف يمكنني مساعدتك اليوم؟\n• خدماتنا القانونية\n• التواصل معنا\n• ساعات العمل";
                }
                // Services Arabic
                if (message.includes('خدم') || message.includes('محامي') || message.includes('قضي') || message.includes('قانون') || message.includes('تخصص') || message.includes('مجال')) {
                    return "نتخصص في 9 مجالات قانونية:\n\n1. ⚖️ القانون الجنائي\n2. 📜 القانون المدني\n3. 💼 القانون التجاري\n4. 🏢 قانون الشركات\n5. 🏛️ القانون الإداري\n6. 🏠 القانون العقاري\n7. 👷 قانون العمل\n8. 👨‍👩‍👧 قانون الأسرة\n9. 🤝 التحكيم وتسوية النزاعات\n\nتواصل معنا للحصول على استشارة مجانية!";
                }
                // Working hours Arabic
                if (message.includes('ساعة') || message.includes('ساعات') || message.includes('وقت') || message.includes('أوقات') || message.includes('دوام') || message.includes('متاح') || message.includes('مفتوح')) {
                    return "🕐 ساعات العمل:\n\n• الأحد – الخميس: 9:00 صباحاً – 6:00 مساءً\n• السبت: 2:00 مساءً – 6:00 مساءً\n• الجمعة: إجازة";
                }
                // Contact Arabic
                if (message.includes('تواصل') || message.includes('موقع') || message.includes('عنوان') || message.includes('هاتف') || message.includes('تلفون') || message.includes('بريد') || message.includes('اتصل') || message.includes('ايميل')) {
                    return "📍 العنوان: طريق سلوى – محطة بترول الجزيرة، الدوحة، قطر\n📞 الهاتف: 71900190\n📧 البريد: info@almurqablaw.com\n\n🕐 الأحد – الخميس: 9 ص – 6 م\n🕐 السبت: 2 م – 6 م";
                }
                return "شكراً لتواصلك معنا! يمكنك:\n• السؤال عن خدماتنا\n• السؤال عن معلومات التواصل\n• السؤال عن ساعات العمل\n\nأو اتصل بنا مباشرة: 71900190";
            }
        }

        function addMessage(message, isUser = false) {
            const messageDiv = document.createElement('div');
            messageDiv.className = isUser ? 'user-message' : 'bot-message';
            messageDiv.innerHTML = `<p>${message.replace(/\n/g, '<br>')}</p>`;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function sendMessage() {
            const message = chatbotInput.value.trim();
            if (message === '') return;

            addMessage(message, true);
            chatbotInput.value = '';

            setTimeout(() => {
                const response = getBotResponse(message);
                addMessage(response, false);
            }, 500);
        }

        chatbotSend.addEventListener('click', sendMessage);
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});
