document.addEventListener('DOMContentLoaded', () => {
    // スクロールアニメーション用のIntersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 要素が15%見えたら発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // 一度表示されたら監視を解除（一度きりのアニメーション）
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // .hidden クラスを持つすべての要素を監視
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    // スムーススクロールの実装
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 初期ロード時のナビゲーションバー表示
    setTimeout(() => {
        const nav = document.querySelector('.navbar');
        if (nav) nav.classList.add('show');
    }, 100);
});
