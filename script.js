// filepath: script.js
// National TV Marketing Website - Interactive Features
// Termasuk fitur khusus UMKM untuk orang yang tidak paham teknologi

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            menuToggle.textContent = nav.classList.contains('active') ? '✕' : '☰';
        });
    }
    
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Close mobile menu if open
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    menuToggle.textContent = '☰';
                }
                
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ============================================
    // FITUR FORM PENDAFTARAN UMKM (MULTI-STEP)
    // ============================================
    const umkmForm = document.getElementById('umkmForm');
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');
    
    // Fungsi untuk validasi step saat ini
    function validateStep(stepNumber) {
        const currentStep = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
        if (!currentStep) return true;
        
        const inputs = currentStep.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        
        return isValid;
    }
    
    // Tombol Lanjut (Next)
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetStep = parseInt(this.dataset.target);
            
            // Validasi step saat ini sebelum lanjut
            const currentStepEl = this.closest('.form-step');
            const currentStep = parseInt(currentStepEl.dataset.step);
            
            if (!validateStep(currentStep)) {
                alert('Mohon isi semua kolom yang wajib diisi terlebih dahulu!');
                return;
            }
            
            // Sembunyikan step saat ini
            currentStepEl.style.display = 'none';
            // Tampilkan step tujuan
            const nextStepEl = document.querySelector(`.form-step[data-step="${targetStep}"]`);
            if (nextStepEl) {
                nextStepEl.style.display = 'block';
                nextStepEl.classList.add('animate-in');
            }
        });
    });
    
    // Tombol Kembali (Previous)
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetStep = parseInt(this.dataset.target);
            
            // Sembunyikan step saat ini
            const currentStepEl = this.closest('.form-step');
            currentStepEl.style.display = 'none';
            
            // Tampilkan step sebelumnya
            const prevStepEl = document.querySelector(`.form-step[data-step="${targetStep}"]`);
            if (prevStepEl) {
                prevStepEl.style.display = 'block';
            }
        });
    });
    
    // Submit Form UMKM
    if (umkmForm) {
        umkmForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validasi final
            const agreeCheckbox = document.getElementById('umkmAgree');
            if (!agreeCheckbox.checked) {
                alert('Mohon centang kotak persetujuan terlebih dahulu!');
                return;
            }
            
            // Ambil data form
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Tampilkan pesan sukses dengan detail
            alert('✅ Pendaftaran Berhasil!\n\n' +
                  'Terima kasih telah mendaftar promosi di National TV.\n\n' +
                  '📱 Kami akan menghubungi Anda melalui WhatsApp dalam 24 jam.\n\n' +
                  'Data yang dikirim:\n' +
                  '- Nama: ' + (data.umkmName || '-') + '\n' +
                  '- Bisnis: ' + (data.umkmBusiness || '-') + '\n' +
                  '- Kota: ' + (data.umkmCity || '-'));
            
            // Reset form
            this.reset();
            
            // Kembalikan ke step 1
            formSteps.forEach(step => step.style.display = 'none');
            document.querySelector('.form-step[data-step="1"]').style.display = 'block';
        });
    }
    
    // Hapus class error saat user mengetik
    document.querySelectorAll('.umkm-form input, .umkm-form select').forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('error');
        });
    });
    
    // ============================================
    // FITUR CHATBOT BANTUAN
    // ============================================
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotOptions = document.querySelectorAll('.chatbot-option');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    // Toggle chatbot
    if (chatbotToggle && chatbotContainer) {
        chatbotToggle.addEventListener('click', function() {
            chatbotContainer.classList.toggle('active');
        });
    }
    
    // Tutup chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            chatbotContainer.classList.remove('active');
        });
    }
    
    // Jawaban chatbot berdasarkan pertanyaan
    const chatbotResponses = {
        'cara-daftar': '<strong>📝 Cara Mendaftar Iklan:</strong><br><br>' +
                       '1. Scroll ke bawah ke bagian "Daftar Promosi UMKM"<br>' +
                       '2. Isi nama dan nomor WhatsApp (Langkah 1)<br>' +
                       '3. Isi nama bisnis dan jenis produk (Langkah 2)<br>' +
                       '4. Pilih budget dan tujuan iklan (Langkah 3)<br>' +
                       '5. Klik "Kirim Pendaftaran"<br><br>' +
                       '✨ Sangat mudah! Tim kami akan membantu jika ada kesulitan.',
        
        'biaya': '<strong>💰 Info Biaya Iklan:</strong><br><br>' +
                 'Kami menyediakan paket khusus UMKM dengan harga terjangkau:<br><br>' +
                 '• Paket Dasar: Rp 500rb - 1jt/bulan<br>' +
                 '• Paket Menengah: Rp 1jt - 3jt/bulan<br>' +
                 '• Paket Premium: Rp 3jt - 10jt/bulan<br><br>' +
                 '📞 Hubungi kami untuk konsultasi gratis!',
        
        'umkm': '<strong>🏪 Khusus UMKM:</strong><br><br>' +
                'Kami memahami kebutuhan pelaku UMKM. Keunggulan kami:<br><br>' +
                '✅ Harga khusus UMKM<br>' +
                '✅ Gratis konsultasi marketing<br>' +
                '✅ Dibimbing dari awal sampai akhir<br>' +
                '✅ Bisa bayar setelah iklan tayang<br><br>' +
                '📝 Silakan langsung daftar di form kami!',
        
        'hubungi': '<strong>📞 Hubungi Manusia:</strong><br><br>' +
                   'Anda bisa menghubungi kami melalui:<br><br>' +
                   '• WhatsApp: +62 812-3456-7890<br>' +
                   '• Telepon: (021) 1234-5678<br>' +
                   '• Email: marketing@nationaltv.co.id<br><br>' +
                   '⏰ Jam operasional: Senin-Jumat, 08:00-17:00'
    };
    
    // Handle option clicks
    if (chatbotOptions) {
        chatbotOptions.forEach(option => {
            option.addEventListener('click', function() {
                const question = this.dataset.question;
                const response = chatbotResponses[question];
                
                if (response) {
                    addBotMessage(response);
                }
            });
        });
    }
    
    // Fungsi menambahkan pesan bot
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot';
        messageDiv.innerHTML = '<p>' + message + '</p>';
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Handle kirim pesan
    function handleChatSubmit() {
        const text = chatbotInput.value.trim();
        if (!text) return;
        
        // Tambahkan pesan user
        const userMessageDiv = document.createElement('div');
        userMessageDiv.className = 'chatbot-message user';
        userMessageDiv.innerHTML = '<p>' + text + '</p>';
        chatbotMessages.appendChild(userMessageDiv);
        
        // Reset input
        chatbotInput.value = '';
        
        // Respon otomatis sederhana
        setTimeout(() => {
            let response = '<p>Terima kasih atas pertanyaannya!</p>';
            
            const lowerText = text.toLowerCase();
            if (lowerText.includes('daftar') || lowerText.includes('cara')) {
                response = chatbotResponses['cara-daftar'];
            } else if (lowerText.includes('biaya') || lowerText.includes('harga') || lowerText.includes('uang')) {
                response = chatbotResponses['biaya'];
            } else if (lowerText.includes('umkm') || lowerText.includes('kecil') || lowerText.includes('menengah')) {
                response = chatbotResponses['umkm'];
            } else if (lowerText.includes('hubungi') || lowerText.includes('telepon') || lowerText.includes('manusia')) {
                response = chatbotResponses['hubungi'];
            } else {
                response += '<p>Untuk bantuan lebih lanjut, silakan klik opsi di atas atau hubungi kami di WhatsApp: +62 812-3456-7890</p>';
            }
            
            addBotMessage(response);
        }, 500);
    }
    
    // Event listener untuk kirim
    if (chatbotSend) {
        chatbotSend.addEventListener('click', handleChatSubmit);
    }
    
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleChatSubmit();
            }
        });
    }
    
    // ============================================
    // FITUR LAINNYA (Sudah ada sebelumnya)
    // ============================================
    
    // Schedule Tab Functionality
    const scheduleTabs = document.querySelectorAll('.schedule-tab');
    
    scheduleTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            scheduleTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            console.log('Schedule tab changed to:', this.dataset.day);
        });
    });
    
    // Header Scroll Effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Form Submission (Contact Form)
    const inquiryForm = document.getElementById('inquiryForm');
    
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            alert('Terima kasih! Pertanyaan Anda telah dikirim. Tim marketing kami akan menghubungi Anda dalam 1x24 jam.');
            
            this.reset();
        });
    }
    
    // Animation on Scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply animation to cards
    const animatedElements = document.querySelectorAll('.program-card, .news-card, .marketing-card, .schedule-item, .step-card, .testimonial-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Navbar Active Link on Scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Counter Animation for Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                
                let current = 0;
                const increment = number / 50;
                const timer = setInterval(function() {
                    current += increment;
                    if (current >= number) {
                        current = number;
                        clearInterval(timer);
                    }
                    target.textContent = current + (text.includes('+') ? '+' : '');
                }, 30);
                
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });
    
    console.log('✅ Semua fitur website telah diaktifkan!');
    console.log('📺 National TV - Siaraku, Masa Depanmu');
});
                        clearInterval(timer);
                    }
                    target.textContent = current + (text.includes('+') ? '+' : text.includes('%') ? '%' : '');
                }, 30);
                
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });
    
    // Newsletter Form (if exists in footer)
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert('Terima kasih telah berlangganan newsletter kami!');
            this.reset();
        });
    }
    
    console.log('National TV Marketing Website initialized successfully');
});