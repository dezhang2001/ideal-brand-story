// ========================================
// 全局状态管理
// ========================================

class BookController {
    constructor() {
        this.currentIndex = -1; // -1 表示封面
        this.totalPages = 4;
        this.isAnimating = false;

        this.cover = document.querySelector('.book-cover');
        this.pages = Array.from(document.querySelectorAll('.page'));
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentPageEl = document.querySelector('.current-page');

        this.init();
    }

    init() {
        // 显示封面
        this.cover.classList.add('active');

        // 绑定按钮事件（仅保留按钮翻页）
        this.prevBtn.addEventListener('click', () => this.prevPage());
        this.nextBtn.addEventListener('click', () => this.nextPage());

        // 初始化按钮状态
        this.updateButtons();
    }

    nextPage() {
        if (this.isAnimating) return;

        if (this.currentIndex < this.totalPages - 1) {
            this.isAnimating = true;

            // 隐藏当前页面
            if (this.currentIndex === -1) {
                this.cover.classList.remove('active');
                this.cover.classList.add('exiting');
            } else {
                const currentPage = this.pages[this.currentIndex];
                currentPage.classList.remove('active');
                currentPage.classList.add('exiting');

                // 重置滚动位置
                const scrollable = currentPage.querySelector('.scrollable');
                if (scrollable) scrollable.scrollTop = 0;
            }

            // 显示下一页
            this.currentIndex++;
            const nextPage = this.pages[this.currentIndex];

            setTimeout(() => {
                nextPage.classList.add('active');
                nextPage.classList.remove('exiting');

                // 清除封面的exiting类
                if (this.cover.classList.contains('exiting')) {
                    this.cover.classList.remove('exiting');
                }

                // 清除上一页的exiting类
                this.pages.forEach((page, idx) => {
                    if (idx !== this.currentIndex && page.classList.contains('exiting')) {
                        page.classList.remove('exiting');
                    }
                });

                this.updateButtons();
                this.updatePageIndicator();

                setTimeout(() => {
                    this.isAnimating = false;
                }, 800);
            }, 100);
        }
    }

    prevPage() {
        if (this.isAnimating) return;

        if (this.currentIndex >= 0) {
            this.isAnimating = true;

            // 隐藏当前页面
            const currentPage = this.pages[this.currentIndex];
            currentPage.classList.remove('active');
            currentPage.classList.add('exiting');

            // 重置滚动位置
            const scrollable = currentPage.querySelector('.scrollable');
            if (scrollable) scrollable.scrollTop = 0;

            // 显示上一页
            this.currentIndex--;

            setTimeout(() => {
                if (this.currentIndex === -1) {
                    this.cover.classList.add('active');
                    this.cover.classList.remove('exiting');
                } else {
                    const prevPage = this.pages[this.currentIndex];
                    prevPage.classList.add('active');
                    prevPage.classList.remove('exiting');
                }

                // 清除当前页的exiting类
                currentPage.classList.remove('exiting');

                this.updateButtons();
                this.updatePageIndicator();

                setTimeout(() => {
                    this.isAnimating = false;
                }, 800);
            }, 100);
        }
    }

    updateButtons() {
        // 更新上一页按钮
        this.prevBtn.disabled = this.currentIndex <= -1;

        // 更新下一页按钮
        this.nextBtn.disabled = this.currentIndex >= this.totalPages - 1;
    }

    updatePageIndicator() {
        if (this.currentIndex === -1) {
            this.currentPageEl.textContent = '封面';
        } else {
            this.currentPageEl.textContent = `Part ${this.currentIndex + 1}`;
        }
    }
}

// ========================================
// 页面内滚动优化
// ========================================

class ScrollOptimizer {
    constructor() {
        this.scrollables = document.querySelectorAll('.scrollable');
        this.init();
    }

    init() {
        this.scrollables.forEach(scrollable => {
            let isScrolling;

            scrollable.addEventListener('scroll', () => {
                // 清除定时器
                window.clearTimeout(isScrolling);

                // 添加滚动中的样式
                scrollable.style.scrollBehavior = 'smooth';

                // 设置定时器，滚动停止后执行
                isScrolling = setTimeout(() => {
                    scrollable.style.scrollBehavior = 'auto';
                }, 66);
            }, { passive: true });
        });
    }
}

// ========================================
// 视觉增强效果
// ========================================

class VisualEnhancer {
    constructor() {
        this.init();
    }

    init() {
        // 鼠标移动视差效果
        this.setupParallax();

        // 页面可见性检测
        this.setupVisibility();
    }

    setupParallax() {
        const bookContainer = document.querySelector('.book-container');

        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;

            const rotateY = xPercent * 3;
            const rotateX = -yPercent * 3;

            bookContainer.style.transform = `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
            `;
        });

        // 鼠标离开时重置
        document.addEventListener('mouseleave', () => {
            bookContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }

    setupVisibility() {
        // 页面可见性变化时的处理
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // 页面隐藏时暂停动画
                document.body.style.animationPlayState = 'paused';
            } else {
                // 页面显示时恢复动画
                document.body.style.animationPlayState = 'running';
            }
        });
    }
}

// ========================================
// 性能优化
// ========================================

class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        // 预加载下一页
        this.preloadNextPage();

        // 懒加载非关键资源
        this.lazyLoadResources();
    }

    preloadNextPage() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const page = entry.target;
                    page.classList.add('preloaded');
                }
            });
        }, {
            rootMargin: '100px'
        });

        document.querySelectorAll('.page').forEach(page => {
            observer.observe(page);
        });
    }

    lazyLoadResources() {
        // 如果有图片或其他资源，这里进行懒加载
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                // 空闲时加载非关键资源
                console.log('Idle time: loading non-critical resources');
            });
        }
    }
}

// ========================================
// 辅助功能
// ========================================

class AccessibilityHelper {
    constructor() {
        this.init();
    }

    init() {
        // 添加ARIA标签
        this.addAriaLabels();

        // 焦点管理
        this.setupFocusManagement();
    }

    addAriaLabels() {
        const pages = document.querySelectorAll('.page');
        pages.forEach((page, index) => {
            page.setAttribute('role', 'article');
            page.setAttribute('aria-label', `Part ${index + 1}`);
        });

        const cover = document.querySelector('.book-cover');
        cover.setAttribute('role', 'banner');
        cover.setAttribute('aria-label', '品牌故事封面');
    }

    setupFocusManagement() {
        // 当页面切换时，将焦点移到新页面
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('active')) {
                        target.focus();
                    }
                }
            });
        });

        document.querySelectorAll('.page').forEach(page => {
            page.setAttribute('tabindex', '-1');
            observer.observe(page, { attributes: true });
        });
    }
}

// ========================================
// 初始化应用
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // 初始化书籍控制器
    const book = new BookController();

    // 初始化滚动优化
    const scrollOptimizer = new ScrollOptimizer();

    // 初始化视觉增强
    const visualEnhancer = new VisualEnhancer();

    // 初始化性能优化
    const performanceOptimizer = new PerformanceOptimizer();

    // 初始化辅助功能
    const accessibilityHelper = new AccessibilityHelper();

    // 添加加载完成的类
    document.body.classList.add('loaded');

    console.log('📖 理想汽车品牌故事已加载');
});

// ========================================
// 调试工具（生产环境可删除）
// ========================================

if (process.env.NODE_ENV !== 'production') {
    window.bookDebug = {
        getCurrentPage: () => window.bookController?.currentIndex,
        goToPage: (index) => {
            if (window.bookController) {
                window.bookController.currentIndex = index - 2;
                window.bookController.nextPage();
            }
        }
    };
}
