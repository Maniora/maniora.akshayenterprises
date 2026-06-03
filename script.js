// WhatsApp enquiry form builder
function buildWALink() {
    const nameEl = document.getElementById('fname');
    const phoneEl = document.getElementById('fphone');
    const productEl = document.getElementById('fproduct');
    const msgEl = document.getElementById('fmsg');
    
    if (!nameEl || !phoneEl) return;
    
    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const product = productEl ? productEl.value : '';
    const msg = msgEl ? msgEl.value.trim() : '';
    
    let text = 'Hello Akshay Enterprises,\n\n';
    if (name) text += `Name: ${name}\n`;
    if (phone) text += `Phone: ${phone}\n`;
    if (product) text += `Interest: ${product}\n`;
    if (msg) text += `Message: ${msg}`;
    
    const btn = document.getElementById('waEnquiryBtn');
    if (btn) {
        btn.href = `https://wa.me/919618687929?text=${encodeURIComponent(text)}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Add event listeners to form inputs
    ['fname', 'fphone', 'fproduct', 'fmsg'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', buildWALink);
    });
    
    // Initialize link
    buildWALink();

    // Scroll reveal animation (Intersection Observer)
    const fadeEls = document.querySelectorAll('.reveal-on-scroll');
    if (fadeEls.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
        
        fadeEls.forEach(el => observer.observe(el));
    }
    
    // Number counter animation
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    const duration = 1500; // 1.5 seconds
                    const increment = target / (duration / 16); // ~60fps
                    
                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.1 }); // Lowered from 0.5 to trigger reliably
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
});
