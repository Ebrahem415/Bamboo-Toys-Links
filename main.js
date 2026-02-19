        (function() {
            'use strict';

            // ------------------------------
            // 1. شاشة التحميل (Splash Screen)
            // ------------------------------
            const splash = document.getElementById('splash');
            const container = document.getElementById('mainContainer');
            function hideSplash() {
                if (splash) splash.classList.add('hidden');
                if (container) container.classList.add('visible');
            }
            window.addEventListener('load', () => setTimeout(hideSplash, 50000));
            setTimeout(hideSplash, 3000); // احتياطي

            // ------------------------------
            // 2. تأثير التموج (Ripple)
            // ------------------------------
            const linkItems = document.querySelectorAll('.link-item');
            linkItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    // إنشاء عنصر التموج
                    const ripple = document.createElement('span');
                    ripple.className = 'ripple';
                    
                    // حساب موقع النقر نسبةً إلى العنصر
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.width = ripple.style.height = `${size}px`;
                    ripple.style.left = `${x}px`;
                    ripple.style.top = `${y}px`;
                    
                    // إزالة أي تموج سابق
                    const existingRipple = this.querySelector('.ripple');
                    if (existingRipple) existingRipple.remove();
                    
                    this.appendChild(ripple);
                    
                    // إزالة التموج بعد انتهاء الأنيميشن
                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                    
                    // فتح الرابط (مع تأخير بسيط)
                    const link = this.getAttribute('data-link');
                    if (link) {
                        setTimeout(() => {
                            window.open(link, '_blank', 'noopener,noreferrer');
                        }, 200);
                    }
                });
                
                // دعم لوحة المفاتيح
                item.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.keyCode === 13) {
                        this.click();
                    }
                });
            });

            // ------------------------------
            // 3. مؤشر تقدم الصفحة (Progress Bar)
            // ------------------------------
            const progressBar = document.getElementById('progressBar');
            function updateProgressBar() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const progress = (scrollTop / scrollHeight) * 100;
                progressBar.style.width = progress + '%';
            }
            window.addEventListener('scroll', updateProgressBar);
            window.addEventListener('resize', updateProgressBar);
            updateProgressBar(); // تحديث أولي

            // ------------------------------
            // 4. زر العودة للأعلى
            // ------------------------------
            const scrollBtn = document.getElementById('scrollTopBtn');
            function toggleScrollButton() {
                if (window.pageYOffset > 300) {
                    scrollBtn.classList.add('show');
                } else {
                    scrollBtn.classList.remove('show');
                }
            }
            window.addEventListener('scroll', toggleScrollButton);
            toggleScrollButton();

            scrollBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // ------------------------------
            // 5. أداة مشاركة الصفحة (Share Button)
            // ------------------------------
            const shareBtn = document.getElementById('shareBtn');
            const toast = document.getElementById('toast');
            
            function showToast(message = 'تم نسخ الرابط!') {
                toast.textContent = message;
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }

            shareBtn.addEventListener('click', async function() {
                const shareData = {
                    title: 'BAMBOO TOYS',
                    text: 'اكتشف عالم ألعاب بامبو التعليمية المبتكرة 🎋',
                    url: window.location.href
                };

                if (navigator.share) {
                    try {
                        await navigator.share(shareData);
                        console.log('تمت المشاركة بنجاح');
                    } catch (err) {
                        if (err.name !== 'AbortError') {
                            // إذا ألغى المستخدم، لا نفعل شيئاً
                            // في حالة الخطأ، ننسخ الرابط يدوياً
                            fallbackCopy();
                        }
                    }
                } else {
                    fallbackCopy();
                }
            });

            function fallbackCopy() {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showToast('✅ تم نسخ رابط الصفحة');
                }).catch(() => {
                    showToast('❌ فشل النسخ، حاول يدوياً');
                });
            }

            // ------------------------------
            // 6. تحميل تدريجي للروابط (تحسين UX)
            // ------------------------------
            linkItems.forEach((link, index) => {
                link.style.opacity = '0';
                link.style.transform = 'translateY(15px)';
                setTimeout(() => {
                    link.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    link.style.opacity = '1';
                    link.style.transform = 'translateY(0)';
                }, 100 + (index * 100));
            });

            // ------------------------------
            // 7. تأثير hover على الأيقونات (إضافي)
            // ------------------------------
            const icons = document.querySelectorAll('.link-icon');
            icons.forEach(icon => {
                icon.addEventListener('mouseenter', function() {
                    this.style.transform = 'rotate(5deg) scale(1.1)';
                });
                icon.addEventListener('mouseleave', function() {
                    this.style.transform = 'rotate(0) scale(1)';
                });
            });
        })();
