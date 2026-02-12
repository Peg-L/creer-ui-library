/**
 * UI Components - 共用工具函式
 * 為 UI 元件庫提供常用的 JavaScript 功能
 */

const UIComponents = {
    /**
     * 初始化手機版選單
     * @param {string} menuButtonId - 選單按鈕的 ID
     * @param {string} menuId - 選單的 ID
     * @param {string} closeButtonId - 關閉按鈕的 ID（可選）
     * @param {string} backdropId - 背景遮罩的 ID（可選）
     */
    initMobileMenu(
        menuButtonId,
        menuId,
        closeButtonId = null,
        backdropId = null,
    ) {
        const menuButton = document.getElementById(menuButtonId);
        const menu = document.getElementById(menuId);
        const closeButton = closeButtonId
            ? document.getElementById(closeButtonId)
            : null;
        const backdrop = backdropId
            ? document.getElementById(backdropId)
            : null;

        if (!menuButton || !menu) {
            console.warn("找不到選單元素");
            return;
        }

        // 開啟選單
        const openMenu = () => {
            menu.classList.remove("translate-x-full", "-translate-x-full");
            menu.classList.add("translate-x-0");
            document.body.style.overflow = "hidden";

            if (backdrop) {
                backdrop.classList.remove("invisible", "opacity-0");
                backdrop.classList.add("visible", "opacity-100");
            }
        };

        // 關閉選單
        const closeMenu = () => {
            menu.classList.remove("translate-x-0");
            menu.classList.add("translate-x-full");
            document.body.style.overflow = "";

            if (backdrop) {
                backdrop.classList.remove("visible", "opacity-100");
                backdrop.classList.add("invisible", "opacity-0");
            }
        };

        // 綁定事件
        menuButton.addEventListener("click", openMenu);
        if (closeButton) closeButton.addEventListener("click", closeMenu);
        if (backdrop) backdrop.addEventListener("click", closeMenu);

        // ESC 鍵關閉
        document.addEventListener("keydown", (e) => {
            if (
                e.key === "Escape" &&
                !menu.classList.contains("translate-x-full")
            ) {
                closeMenu();
            }
        });
    },

    /**
     * 初始化下拉選單
     * @param {string} buttonId - 下拉按鈕的 ID
     * @param {string} dropdownId - 下拉選單的 ID
     */
    initDropdown(buttonId, dropdownId) {
        const button = document.getElementById(buttonId);
        const dropdown = document.getElementById(dropdownId);

        if (!button || !dropdown) {
            console.warn("找不到下拉選單元素");
            return;
        }

        // 切換下拉選單
        const toggleDropdown = (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.contains("opacity-100");

            if (isOpen) {
                closeDropdown();
            } else {
                openDropdown();
            }
        };

        // 開啟下拉選單
        const openDropdown = () => {
            dropdown.classList.remove("opacity-0", "invisible", "scale-95");
            dropdown.classList.add("opacity-100", "visible", "scale-100");
        };

        // 關閉下拉選單
        const closeDropdown = () => {
            dropdown.classList.remove("opacity-100", "visible", "scale-100");
            dropdown.classList.add("opacity-0", "invisible", "scale-95");
        };

        // 綁定事件
        button.addEventListener("click", toggleDropdown);

        // 點擊外部關閉
        document.addEventListener("click", (e) => {
            if (!button.contains(e.target) && !dropdown.contains(e.target)) {
                closeDropdown();
            }
        });

        // ESC 鍵關閉
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeDropdown();
            }
        });
    },

    /**
     * 初始化滾動變化的 Header
     * @param {string} headerId - Header 的 ID
     * @param {number} scrollThreshold - 滾動閾值（預設 100px）
     * @param {string} scrolledClass - 滾動後要添加的 class（預設 'scrolled'）
     */
    initScrollHeader(
        headerId,
        scrollThreshold = 100,
        scrolledClass = "scrolled",
    ) {
        const header = document.getElementById(headerId);

        if (!header) {
            console.warn("找不到 Header 元素");
            return;
        }

        const handleScroll = () => {
            if (window.scrollY > scrollThreshold) {
                header.classList.add(scrolledClass);
            } else {
                header.classList.remove(scrolledClass);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // 初始檢查
    },

    /**
     * 初始化平滑滾動錨點連結
     * @param {string} selector - 錨點連結的選擇器（預設 'a[href^="#"]'）
     */
    initSmoothScroll(selector = 'a[href^="#"]') {
        const links = document.querySelectorAll(selector);

        links.forEach((link) => {
            link.addEventListener("click", (e) => {
                const href = link.getAttribute("href");

                // 忽略空錨點或單純的 #
                if (!href || href === "#") return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();

                    const headerOffset = 80; // Header 高度偏移量
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition =
                        elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth",
                    });
                }
            });
        });
    },

    /**
     * 初始化所有 UI 元件（便捷函式）
     * 根據頁面上存在的元素自動初始化對應功能
     */
    initAll() {
        // 自動初始化手機版選單
        if (
            document.getElementById("mobile-menu-button") &&
            document.getElementById("mobile-menu")
        ) {
            this.initMobileMenu(
                "mobile-menu-button",
                "mobile-menu",
                "close-menu-button",
                "mobile-menu-backdrop",
            );
        }

        // 自動初始化所有下拉選單
        document
            .querySelectorAll("[data-dropdown-button]")
            .forEach((button) => {
                const dropdownId = button.getAttribute("data-dropdown-button");
                this.initDropdown(button.id, dropdownId);
            });

        // 自動初始化滾動 Header
        const scrollHeader = document.querySelector("[data-scroll-header]");
        if (scrollHeader) {
            const threshold =
                scrollHeader.getAttribute("data-scroll-threshold") || 100;
            this.initScrollHeader(scrollHeader.id, parseInt(threshold));
        }

        // 自動初始化平滑滾動
        this.initSmoothScroll();
    },
};

// 如果是在瀏覽器環境中，將 UIComponents 暴露到全域
if (typeof window !== "undefined") {
    window.UIComponents = UIComponents;
}

// 支援 ES Module
if (typeof module !== "undefined" && module.exports) {
    module.exports = UIComponents;
}
