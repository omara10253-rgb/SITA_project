document.addEventListener('DOMContentLoaded', () => {
    
    // 1. شريط الإعلان (Banner)
    const saleEndDate = new Date('2026-02-13');
    if (new Date() < saleEndDate) {
        if (!document.querySelector('.global-sale-banner')) {
            const banner = document.createElement('div');
            banner.style.cssText = `
                background: #ff3b30; 
                color: white; 
                text-align: center; 
                padding: 4px 0; 
                font-size: 11px; 
                font-weight: bold; 
                position: relative; 
                width: 100%; 
                z-index: 9999;
                line-height: 1.2;
                letter-spacing: 0.5px;
            `;
            banner.innerText = "🔥 Winter Sale: 12% OFF until February 12th! 🔥";
            banner.classList.add('global-sale-banner');
            document.body.prepend(banner);
        }
    }

    // 2. المنيو والغطاء (Side Menu)
    const menuToggle = document.getElementById('menu-toggle');
    const sideMenu = document.getElementById('side-menu');
    const closeBtn = document.getElementById('close-btn');
    const menuOverlay = document.getElementById('menu-overlay');

    if (menuToggle) {
        menuToggle.onclick = () => {
            sideMenu.classList.add('active');
            menuOverlay.classList.add('active');
        };
    }
    const closeMenu = () => {
        if(sideMenu) sideMenu.classList.remove('active');
        if(menuOverlay) menuOverlay.classList.remove('active');
    };
    if (closeBtn) closeBtn.onclick = closeMenu;
    if (menuOverlay) menuOverlay.onclick = closeMenu;

    // 3. دالة الخصم العالمية (الأرقام الثابتة - الـ Manual)
    window.applyDiscounts = () => {
        const today = new Date();
        const saleEnd = new Date('2026-02-13');
        if (today >= saleEnd) return;

        document.querySelectorAll('.price, .product-price-tag').forEach(priceTag => {
            if (priceTag.getAttribute('data-applied') === 'true') return;

            let text = priceTag.innerText.replace(/[^\d]/g, ' ').trim(); 
            let numbers = text.split(/\s+/).filter(n => n.length > 0);

            if (numbers.length > 0) {
                let originalPrice = parseInt(numbers[0]);
                let discountedPrice = originalPrice; // القيمة الافتراضية

                // --- السيستم اليدوي للأرقام ---
                if (originalPrice === 1500) {
                    discountedPrice = 1300; // الجاكيت
                } else if (originalPrice === 800) {
                    discountedPrice = 700;  // الراوند
                } else if (originalPrice === 750) {
                    discountedPrice = 650;  // الهودي
                } else {
                    // لو فيه رقم تاني غير دول، يخصم 12% تلقائي احتياطي
                    discountedPrice = Math.floor(originalPrice * 0.88);
                }
                // -----------------------------

                priceTag.innerHTML = `
                    <span style="text-decoration: line-through; color: #888; font-size: 0.85em; margin-right: 8px;">${originalPrice} EGP</span>
                    <span class="new-price" style="color: #ff3b30; font-weight: bold;">${discountedPrice} EGP</span>
                `;
                priceTag.setAttribute('data-applied', 'true');
            }
        });
    };

    window.applyDiscounts();

    // 4. السيرش وأنيميشن اللوجو
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.getElementById('search-input');
    const logo = document.querySelector('.logo');

    if (searchBox && searchInput) {
        searchBox.onclick = (e) => {
            e.stopPropagation();
            searchBox.classList.add('active');
            searchInput.focus();
            if (window.innerWidth <= 768 && logo) {
                logo.style.transform = "translateX(-25px) scale(0.85)";
                logo.style.opacity = "0.7";
            }
        };

        searchInput.oninput = () => {
            const term = searchInput.value.toLowerCase().trim();
            document.querySelectorAll('.product-card').forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                card.style.display = title.includes(term) ? "" : "none";
            });
        };

        document.onclick = (e) => {
            if (!searchBox.contains(e.target)) {
                searchBox.classList.remove('active');
                if (logo) {
                    logo.style.transform = "translateX(0) scale(1)";
                    logo.style.opacity = "1";
                }
            }
        };
    }

    // 5. نقل البيانات (تنظيف السعر قبل الإرسال)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.options-btn');
        if (btn) {
            const card = btn.closest('.product-card');
            const name = card.querySelector('h3').innerText;
            const img = card.querySelector('img').src;
            const priceElement = card.querySelector('.price');
            
            let priceText = priceElement.innerText.replace(/[^\d]/g, ' ').trim();
            let nums = priceText.split(/\s+/).filter(n => n.length > 0);
            let finalPrice = nums[nums.length - 1]; 

            window.location.href = `product-details.html?name=${encodeURIComponent(name)}&price=${encodeURIComponent(finalPrice + " EGP")}&img=${encodeURIComponent(img)}`;
        }
    });

    // 6. تحديث عداد الكارت
    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem('sitaCart')) || [];
        const cartCount = document.getElementById('cart-count');
        if (cartCount) cartCount.innerText = cart.length;
    };
    updateCartCount();
});