document.addEventListener('DOMContentLoaded', () => {
    
    // العناصر الرئيسية
    const statsSection = document.getElementById('stats-section');
    const scrollToProBtn = document.getElementById('scroll-to-pro-btn');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const startFreeTrialBtn = document.getElementById('start-free-trial-btn');

    // ==========================================================
    // 1. وظيفة التمرير السلس 
    // ==========================================================
    function smoothScrollTo(targetElement) {
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // ==========================================================
    // 2. وظيفة تحديث السعر ديناميكيًا 
    // ==========================================================
    function updatePrice(displayElement) {
        const quantity = parseInt(displayElement.textContent);
        const rate = parseFloat(displayElement.getAttribute('data-rate'));
        const priceElementId = displayElement.id.replace('count', 'price');
        const priceDisplay = document.getElementById(priceElementId);

        if (priceDisplay && !isNaN(quantity) && !isNaN(rate)) {
            const totalPrice = (quantity * rate).toFixed(2);
            priceDisplay.textContent = `$${totalPrice}`;
        }
    }

    // ==========================================================
    // 3. وظيفة عداد الكمية التفاعلي (+ / -)
    // ==========================================================
    document.querySelectorAll('.btn-control').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const display = document.getElementById(targetId);
            const step = parseInt(button.getAttribute('data-step'));
            const min = parseInt(display.getAttribute('data-min'));
            const max = parseInt(display.getAttribute('data-max'));
            let currentValue = parseInt(display.textContent);

            if (button.classList.contains('plus-btn')) {
                currentValue += step;
            } else if (button.classList.contains('minus-btn')) {
                currentValue -= step;
            }
            
            // تطبيق القيود والخطوات
            if (currentValue < min) currentValue = min;
            if (currentValue > max) currentValue = max;
            currentValue = Math.round(currentValue / step) * step; 

            display.textContent = currentValue;
            updatePrice(display); 
        });
    });

    // ==========================================================
    // 4. وظيفة العد التصاعدي للأرقام (Counting Animation)
    // ==========================================================
    function startCountingAnimation(entry) {
        if (entry.isIntersecting) {
            document.querySelectorAll('.stat-number').forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const suffix = stat.getAttribute('data-suffix') || '';
                let current = 0;
                const duration = 1500; // مدة العد بالملي ثانية
                const stepTime = Math.abs(Math.floor(duration / target));
                
                const timer = setInterval(() => {
                    current += 1;
                    stat.textContent = current + suffix;
                    if (current === target) {
                        clearInterval(timer);
                    }
                }, stepTime);
            });
            observer.unobserve(entry.target); // إيقاف المراقبة بعد العد مرة واحدة
        }
    }

    // Intersection Observer لمراقبة ظهور قسم الإحصائيات وبدء الحركة
    const observer = new IntersectionObserver(startCountingAnimation, {
        root: null, 
        threshold: 0.5 
    });

    // ==========================================================
    // 5. ربط الأحداث
    // ==========================================================
    
    // التمرير إلى قسم الإحصائيات (الخطط)
    scrollToProBtn.addEventListener('click', () => smoothScrollTo(statsSection));
    scrollIndicator.addEventListener('click', () => smoothScrollTo(statsSection));

    startFreeTrialBtn.addEventListener('click', () => {
        alert('جارِ تحويلك لصفحة تسجيل الدخول الآمن للاستفادة من 150 مشاهدة مجانية.');
        smoothScrollTo(statsSection); 
    });
    
    // رسالة عند الضغط على زر الشراء/الاشتراك
    document.querySelectorAll('.buy-btn, .btn-subscription').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceName = e.target.parentElement.querySelector('h3, h4').textContent;
            alert(`تم تحديد خدمة: ${serviceName}. جارِ تحويلك لصفحة الدفع الآمن.`);
        });
    });


    // ==========================================================
    // 6. التهيئة والبدء
    // ==========================================================
    updatePrice(document.getElementById('followers-count'));
    updatePrice(document.getElementById('views-count'));

    // بدء مراقبة قسم الإحصائيات لـ Count Animation
    if (statsSection) {
        observer.observe(statsSection);
    }
});