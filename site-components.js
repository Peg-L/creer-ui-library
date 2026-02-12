class SiteHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.innerHTML = `
      <header class="fixed w-full z-50 mx-auto rounded-2xl px-4 pt-2 xl:pt-4 top-0">
        <nav class="bg-white/60 backdrop-blur-md px-4 py-3 xl:px-10 xl:py-6 shadow-[0px_0px_4px_0px_#ffffff80] rounded-[8px] md:rounded-lg">
          <div class="flex items-center justify-between">
            <a href="./index.html" class="flex items-center h-5 md:h-6 lg:h-[20px] 2xl:h-8">
              <img src="./assets/public/global/header-logo.png" alt="EMFUSION 安膚泫" class="h-full w-auto" />
            </a>

            <div class="hidden xl:flex items-center gap-10 sm:gap-6 2xl:gap-10 text-neutral-9 text-xl font-normal">
              <a href="./product-intro.html" class="hover:text-primary transition-colors hover:text-primary-7">產品介紹</a>
              <a href="./faq.html" class="hover:text-primary transition-colors hover:text-primary-7">常見問題</a>
              <a href="./news.html" class="hover:text-primary transition-colors hover:text-primary-7">最新消息</a>
              <a href="./certified-clinics.html" class="hover:text-primary transition-colors hover:text-primary-7">認證診所</a>
            </div>

            <button id="mobile-menu-btn" class="xl:hidden rounded-lg hover:bg-neutral-2 transition-colors text-secondary-8" aria-label="開啟選單">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-menu-backdrop" class="offcanvas-backdrop fixed inset-0  z-[60] xl:hidden bg-black/50" aria-hidden="true"></div>

        <div id="mobile-menu" class="offcanvas-menu fixed top-0 left-0 bottom-0 z-[70] xl:hidden  w-full sm:w-80 shadow-xl bg-no-repeat bg-cover bg-center"  style="background-image: url('./assets/public/global/header-mobile-bg.jpg');">
          <div class="flex flex-col h-full">
            <div class="flex items-center justify-between py-3 px-6">
              <a href="./index.html" class="flex items-center gap-3 h-5">
                <img src="./assets/public/global/header-logo.png" alt="EMFUSION 安膚泫" class="h-full w-auto" />
              </a>
              <button id="mobile-menu-close" class="p-2 rounded-full bg-neutral-1 hover:bg-neutral-2 transition-colors" aria-label="關閉選單">
                <svg class="w-6 h-6 text-neutral-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav class="flex flex-col p-10 gap-10">
              <a href="./product-intro.html" class="text-primary-8 transition-colors hover:text-primary-7 text-xl leading-[30px] flex gap-4 items-center"><span class="gradient-ring-circle"></span>產品介紹</a>
              <a href="./faq.html" class="text-primary-8 transition-colors hover:text-primary-7 text-xl leading-[30px] flex gap-4 items-center"><span class="gradient-ring-circle"></span>常見問題</a>
              <a href="./news.html" class="text-primary-8 transition-colors hover:text-primary-7 text-xl leading-[30px] flex gap-4 items-center"><span class="gradient-ring-circle"></span>最新消息</a>
              <a href="./certified-clinics.html" class="text-primary-8 transition-colors hover:text-primary-7 text-xl leading-[30px] flex gap-4 items-center"><span class="gradient-ring-circle"></span>認證診所</a>
            </nav>
          </div>
        </div>
      </header>
    `;
    }

    bindEvents() {
        const mobileMenuBtn = this.querySelector("#mobile-menu-btn");
        const mobileMenuClose = this.querySelector("#mobile-menu-close");
        const mobileMenu = this.querySelector("#mobile-menu");
        const mobileMenuBackdrop = this.querySelector("#mobile-menu-backdrop");

        const openMobileMenu = () => {
            mobileMenu.classList.add("active");
            mobileMenuBackdrop.classList.add("active");
        };

        const closeMobileMenu = () => {
            mobileMenu.classList.remove("active");
            mobileMenuBackdrop.classList.remove("active");
        };

        if (mobileMenuBtn)
            mobileMenuBtn.addEventListener("click", openMobileMenu);
        if (mobileMenuClose)
            mobileMenuClose.addEventListener("click", closeMobileMenu);
        if (mobileMenuBackdrop)
            mobileMenuBackdrop.addEventListener("click", closeMobileMenu);

        // Close mobile menu when clicking on links inside the offcanvas
        if (mobileMenu) {
            mobileMenu.querySelectorAll("a").forEach((link) => {
                link.addEventListener("click", () => closeMobileMenu());
            });
        }

        // Close menu on ESC key (global)
        this._escHandler = (e) => {
            if (e.key === "Escape" && mobileMenu.classList.contains("active"))
                closeMobileMenu();
        };
        document.addEventListener("keydown", this._escHandler);

        // Smooth scroll for same-page anchors (delegated)
        if (!window._siteSmoothScrollRegistered) {
            document.addEventListener("click", (e) => {
                const a = e.target.closest('a[href^="#"]');
                if (!a) return;
                const href = a.getAttribute("href");
                if (!href || href === "#") return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                    // if a mobile menu is open, close it
                    if (mobileMenu && mobileMenu.classList.contains("active"))
                        closeMobileMenu();
                }
            });
            window._siteSmoothScrollRegistered = true;
        }
    }

    disconnectedCallback() {
        document.removeEventListener("keydown", this._escHandler);
    }
}

class SiteFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
      <footer class="bg-neutral-2">
        <div class="mx-auto px-6 py-6 md:px-10 md:py-5">
          <div class="flex flex-col items-center md:flex-row md:items-center justify-between gap-6 md:gap-4">
            <a href="./index.html" class="flex items-end gap-2 shrink-0">
              <img src="./assets/public/global/footer-logo.png" alt="安膚泫 Logo" class="h-7 w-auto" />
            </a>
            <div class="flex flex-wrap justify-center items-center md:justify-end gap-4">
            <div class="flex gap-3 md:gap-4 items-center">  
            <a href="#" target="_blank" aria-label="Facebook" class="shrink-0">
                <img src="./assets/public/icons/icon-facebook.svg" alt="" class="w-6 h-6" />
              </a>
              <a href="#" target="_blank" aria-label="Instagram" class="shrink-0">
                <img src="./assets/public/icons/icon-instagram.svg" alt="" class="w-6 h-6" />
              </a>
              <a href="./disclaimer.html" class="bg-primary-9 text-neutral-2 px-3 py-1 rounded-full text-sm font-semibold tracking-[0.125em] shrink-0 font-noto-serif">免責聲明</a></div>
              <p class="text-neutral-9 text-sm tracking-[0.125em] text-center shrink-0 font-gen-jyuu">© 2026 EMFUSION. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    `;
    }
}

class SiteCta extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
      <section class="px-5 lg:px-10 mb-10">
        <div class="w-full bg-bg-cta rounded-[40px] inline-flex flex-col justify-center items-center gap-2.5 p-[10px]">
          <div class="px-6 py-20 md:py-20 xl:py-40 flex flex-col items-center gap-6 2xl:gap-[60px]">
            <div class="flex flex-col items-center gap-4 xl:gap-10">
              <div class="inline-flex justify-center flex-col md:flex-row items-center">
                <div class="justify-start text-neutral-1 text-[32px] md:text-4xl xl:text-6xl font-bold font-gen-jyuu leading-[48px] md:leading-[52px] xl:leading-[60px] text-blur">
                  為肌膚量身打造的
                </div>
                <div class="justify-start text-primary-7 text-[32px] md:text-4xl xl:text-6xl font-bold font-gen-jyuu leading-[48px] md:leading-[52px] xl:leading-[60px] text-blur">
                  修復旅程
                </div>
              </div>
              <div class="text-center text-neutral-9 text-sm 2xl:text-lg font-medium font-gen-jyuu leading-loose tracking-[2px]">
                EMFUSION 為肌膚打造修復系統，
                <br />透過專業評估與細緻操作，
                為不同膚況找到合適的修復方式。
              </div>
            </div>
            <a href="./certified-clinics.html" class="px-4 lg:px-6 py-2 lg:py-3 bg-primary-7 hover:bg-primary-9 rounded-[100px] drop-shadow-btn inline-flex items-center gap-6 cursor-pointer">
              <div class="text-center text-neutral-2 text-base xl:text-xl font-medium font-gen-jyuu leading-6 xl:!leading-[30px] tracking-[2px]">
                尋找認證診所
              </div>
              <div class="w-1.5 h-1.5 bg-neutral-2 rounded-[100px]"></div>
            </a>
          </div>
        </div>
      </section>
    `;
    }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
customElements.define("site-cta", SiteCta);

// Export for debugging if needed
window.SiteHeader = SiteHeader;
window.SiteFooter = SiteFooter;
window.SiteCta = SiteCta;
