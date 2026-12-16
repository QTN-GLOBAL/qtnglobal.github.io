
/* =====================================================
   QTN GLOBAL - RELATED PRODUCTS
   HORIZONTAL PRODUCT SLIDER
   Version: 2.0
   - Hiển thị sản phẩm cùng danh mục
   - Slider ngang, không xuống dòng
   - Nút điều hướng trái/phải
   - Kéo slider bằng chuột
   - Chờ dữ liệu sản phẩm sẵn sàng
   - Tự động chèn trước footer
===================================================== */

(function () {
    "use strict";

    /* =====================================================
       CONFIGURATION
    ===================================================== */

    const CONFIG = {
        maxAttempts: 100,
        retryInterval: 300,
        desktopCardWidth: 270,
        tabletCardWidth: 230,
        mobileGap: 12
    };

    let initAttempts = 0;
    let initTimer = null;
    let rendered = false;

    /* =====================================================
       CSS
    ===================================================== */

    function injectStyles() {

        if (document.getElementById("related-products-styles")) {
            return;
        }

        const style = document.createElement("style");

        style.id = "related-products-styles";

        style.textContent = `

            /* SECTION */

            #relatedProducts {
                width: 100%;
                max-width: 1200px;
                margin: 45px auto 40px;
                padding: 0 15px;
                box-sizing: border-box;
                clear: both;
            }

            /* HEADER */

            #relatedProducts .related-products-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 15px;
                margin-bottom: 20px;
            }

            #relatedProducts .related-products-title {
                flex: 1;
                margin: 0;
                padding-bottom: 12px;
                border-bottom: 2px solid #0759a5;
                color: #0759a5;
                font-size: 24px;
                font-weight: 700;
            }

            /* CONTROLS */

            #relatedProducts .related-products-controls {
                display: flex;
                gap: 8px;
                flex-shrink: 0;
            }

            #relatedProducts .related-products-controls button {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                padding: 0;
                border: 1px solid #0759a5;
                border-radius: 50%;
                background: #fff;
                color: #0759a5;
                font-size: 20px;
                cursor: pointer;
                transition: .25s ease;
            }

            #relatedProducts .related-products-controls button:hover {
                background: #0759a5;
                color: #fff;
            }

            #relatedProducts .related-products-controls button:disabled {
                opacity: .35;
                cursor: not-allowed;
            }

            /* SLIDER VIEWPORT */

            #relatedProducts .related-products-slider {
                display: block !important;
                width: 100% !important;
                max-width: 100%;
                overflow-x: auto !important;
                overflow-y: hidden !important;
                box-sizing: border-box;
                padding: 3px 1px 12px;
                scroll-behavior: smooth;
                scrollbar-width: none;
                -ms-overflow-style: none;
                cursor: grab;
                touch-action: pan-x pan-y;
            }

            #relatedProducts .related-products-slider::-webkit-scrollbar {
                display: none;
            }

            #relatedProducts .related-products-slider.dragging {
                cursor: grabbing;
                scroll-behavior: auto;
                user-select: none;
            }

            /* PRODUCT TRACK */

            #relatedProducts .related-products-grid {
                display: flex !important;
                flex-direction: row !important;
                flex-wrap: nowrap !important;
                justify-content: flex-start !important;
                align-items: stretch !important;
                gap: 18px;
                width: max-content !important;
                min-width: 100%;
                max-width: none !important;
            }

            /* PRODUCT CARD */

            #relatedProducts .related-product-card {
                display: block !important;
                position: relative;
                flex: 0 0 ${CONFIG.desktopCardWidth}px !important;
                width: ${CONFIG.desktopCardWidth}px !important;
                min-width: ${CONFIG.desktopCardWidth}px !important;
                max-width: ${CONFIG.desktopCardWidth}px !important;
                box-sizing: border-box;
                overflow: hidden;
                border: 1px solid #e5e5e5;
                border-radius: 7px;
                background: #fff;
                color: #333;
                text-decoration: none;
                transition: box-shadow .25s ease, border-color .25s ease;
            }

            #relatedProducts .related-product-card:hover {
                border-color: #0759a5;
                box-shadow: 0 5px 18px rgba(0,0,0,.10);
            }

            /* IMAGE */

            #relatedProducts .related-product-image {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
                height: 210px;
                overflow: hidden;
                background: #fff;
            }

            #relatedProducts .related-product-image img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: contain;
                pointer-events: none;
            }

            /* INFO */

            #relatedProducts .related-product-info {
                padding: 13px;
                text-align: center;
            }

            #relatedProducts .related-product-name {
                margin: 0;
                color: #333;
                font-size: 16px;
                font-weight: 600;
                line-height: 1.5;
            }

            #relatedProducts .related-product-card:hover
            .related-product-name {
                color: #0759a5;
            }

            /* BRAND */

            #relatedProducts .related-product-brand {
                position: absolute;
                top: 8px;
                left: 8px;
                z-index: 2;
                padding: 5px 9px;
                border-radius: 3px;
                background: #0759a5;
                color: #fff;
                font-size: 11px;
            }

            /* TABLET */

            @media (max-width: 992px) {

                #relatedProducts .related-product-card {
                    flex-basis: ${CONFIG.tabletCardWidth}px !important;
                    width: ${CONFIG.tabletCardWidth}px !important;
                    min-width: ${CONFIG.tabletCardWidth}px !important;
                    max-width: ${CONFIG.tabletCardWidth}px !important;
                }

            }

            /* MOBILE */

            @media (max-width: 768px) {

                #relatedProducts {
                    margin: 30px auto;
                    padding: 0 12px;
                }

                #relatedProducts .related-products-header {
                    gap: 8px;
                }

                #relatedProducts .related-products-title {
                    font-size: 20px;
                }

                #relatedProducts .related-products-grid {
                    gap: ${CONFIG.mobileGap}px;
                }

                #relatedProducts .related-product-card {
                    flex: 0 0 calc((100vw - 40px) / 2) !important;
                    width: calc((100vw - 40px) / 2) !important;
                    min-width: calc((100vw - 40px) / 2) !important;
                    max-width: calc((100vw - 40px) / 2) !important;
                }

                #relatedProducts .related-product-image {
                    height: 160px;
                }

                #relatedProducts .related-product-name {
                    font-size: 14px;
                }

                #relatedProducts .related-products-controls button {
                    width: 32px;
                    height: 32px;
                    font-size: 17px;
                }

            }

            @media (max-width: 380px) {

                #relatedProducts .related-product-image {
                    height: 135px;
                }

                #relatedProducts .related-products-title {
                    font-size: 18px;
                }

            }

        `;

        document.head.appendChild(style);
    }

    /* =====================================================
       HELPER
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);

    }

    /* =====================================================
       GET CURRENT PRODUCT
    ===================================================== */

    function getCurrentProduct() {

        return (
            window.currentProduct?.product ||
            window.currentProduct ||
            window.productData ||
            null
        );

    }

    /* =====================================================
       GET RELATED PRODUCTS
    ===================================================== */

    function getRelatedProducts(current) {

        if (typeof window.getProducts !== "function") {
            return null;
        }

        const allProducts = window.getProducts();

        if (!Array.isArray(allProducts)) {
            return null;
        }

        const related = allProducts.filter(product => {

            return product &&
                String(product.category).toLowerCase() ===
                String(current.category).toLowerCase() &&
                String(product.id) !== String(current.id) &&
                product.id &&
                product.name &&
                product.folder;

        });

        related.sort((a, b) => Number(a.id) - Number(b.id));

        return related;
    }

    /* =====================================================
       PRODUCT URL
    ===================================================== */

    function getProductUrl(product) {

        if (typeof window.getProductDetailUrl === "function") {

            return window.getProductDetailUrl(product);

        }

        if (product.slug) {
            return product.slug + ".html";
        }

        return "chitiet.html?id=" + encodeURIComponent(product.id);
    }

    /* =====================================================
       PRODUCT IMAGE
    ===================================================== */

    function getProductImage(product) {

        return (
            "images/" +
            encodeURIComponent(product.category) +
            "/" +
            encodeURIComponent(product.folder) +
            "/main.jpg"
        );

    }

    /* =====================================================
       CREATE PRODUCT CARD
    ===================================================== */

    function createProductCard(product) {

        const translated =
            typeof window.getTranslatedProduct === "function"
                ? window.getTranslatedProduct(product) || product
                : product;

        const name = translated.name || product.name;

        const card = document.createElement("a");

        card.className = "related-product-card";
        card.href = getProductUrl(product);

        if (product.brand) {

            const brand = document.createElement("span");

            brand.className = "related-product-brand";
            brand.textContent = product.brand;

            card.appendChild(brand);

        }

        const imageBox = document.createElement("div");

        imageBox.className = "related-product-image";

        const image = document.createElement("img");

        image.src = getProductImage(product);
        image.alt = name;
        image.loading = "lazy";

        image.addEventListener("error", function () {
            this.style.visibility = "hidden";
        }, { once: true });

        imageBox.appendChild(image);

        const info = document.createElement("div");

        info.className = "related-product-info";

        const title = document.createElement("h3");

        title.className = "related-product-name";
        title.textContent = name;

        info.appendChild(title);

        card.appendChild(imageBox);
        card.appendChild(info);

        return card;
    }

    /* =====================================================
       UPDATE SLIDER BUTTONS
    ===================================================== */

    function updateButtons(slider, prevButton, nextButton) {

        const maxScroll = Math.max(
            0,
            slider.scrollWidth - slider.clientWidth
        );

        prevButton.disabled = slider.scrollLeft <= 2;
        nextButton.disabled = slider.scrollLeft >= maxScroll - 2;

        const controlsVisible = maxScroll > 2;

        prevButton.style.display = controlsVisible ? "flex" : "none";
        nextButton.style.display = controlsVisible ? "flex" : "none";
    }

    /* =====================================================
       INITIALIZE SLIDER
    ===================================================== */

    function initializeSlider(section) {

        const slider = section.querySelector(
            ".related-products-slider"
        );

        const grid = section.querySelector(
            ".related-products-grid"
        );

        const prevButton = section.querySelector(".related-prev");
        const nextButton = section.querySelector(".related-next");

        if (!slider || !grid || !prevButton || !nextButton) {
            return;
        }

        function getScrollAmount() {

            const card = grid.querySelector(".related-product-card");

            if (!card) return 250;

            const gap = parseFloat(
                getComputedStyle(grid).gap
            ) || 0;

            return card.getBoundingClientRect().width + gap;
        }

        prevButton.addEventListener("click", function () {

            slider.scrollBy({
                left: -getScrollAmount(),
                behavior: "smooth"
            });

        });

        nextButton.addEventListener("click", function () {

            slider.scrollBy({
                left: getScrollAmount(),
                behavior: "smooth"
            });

        });

        slider.addEventListener("scroll", function () {

            updateButtons(slider, prevButton, nextButton);

        }, { passive: true });

        /* DRAG WITH MOUSE */

        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;
        let moved = false;

        slider.addEventListener("mousedown", function (event) {

            if (event.button !== 0) return;

            if (event.target instanceof Element &&
                event.target.closest("a, button")) {
                // Vẫn cho phép kéo trên thẻ sản phẩm.
            }

            isDragging = true;
            moved = false;

            startX = event.pageX;
            scrollStart = slider.scrollLeft;

            slider.classList.add("dragging");

        });

        window.addEventListener("mousemove", function (event) {

            if (!isDragging) return;

            const distance = event.pageX - startX;

            if (Math.abs(distance) > 5) {
                moved = true;
            }

            if (moved) {
                slider.scrollLeft = scrollStart - distance;
            }

        });

        window.addEventListener("mouseup", function () {

            if (!isDragging) return;

            isDragging = false;

            slider.classList.remove("dragging");

        });

        slider.addEventListener("click", function (event) {

            if (!moved) return;

            event.preventDefault();
            event.stopPropagation();

            moved = false;

        }, true);

        /* UPDATE AFTER IMAGES LOAD */

        window.addEventListener("resize", function () {

            updateButtons(slider, prevButton, nextButton);

        });

        updateButtons(slider, prevButton, nextButton);

        requestAnimationFrame(function () {
            updateButtons(slider, prevButton, nextButton);
        });

    }

    /* =====================================================
       RENDER SECTION
    ===================================================== */

    function renderRelatedProducts() {

        if (document.getElementById("relatedProducts")) {
            rendered = true;
            return true;
        }

        const footer = document.querySelector("footer");

        if (!footer || !footer.parentNode) {
            return false;
        }

        const current = getCurrentProduct();

        if (!current || !current.category) {
            return false;
        }

        const related = getRelatedProducts(current);

        if (!related || related.length === 0) {
            return false;
        }

        const section = document.createElement("section");

        section.id = "relatedProducts";
        section.className = "related-products-section";

        const header = document.createElement("div");

        header.className = "related-products-header";

        const title = document.createElement("h2");

        title.className = "related-products-title";
        title.textContent = "SẢN PHẨM CÙNG DANH MỤC";

        const controls = document.createElement("div");

        controls.className = "related-products-controls";

        const prevButton = document.createElement("button");

        prevButton.type = "button";
        prevButton.className = "related-prev";
        prevButton.setAttribute("aria-label", "Sản phẩm trước");
        prevButton.textContent = "‹";

        const nextButton = document.createElement("button");

        nextButton.type = "button";
        nextButton.className = "related-next";
        nextButton.setAttribute("aria-label", "Sản phẩm tiếp theo");
        nextButton.textContent = "›";

        controls.appendChild(prevButton);
        controls.appendChild(nextButton);

        header.appendChild(title);
        header.appendChild(controls);

        const slider = document.createElement("div");

        slider.className = "related-products-slider";

        const grid = document.createElement("div");

        grid.className = "related-products-grid";

        related.forEach(function (product) {

            grid.appendChild(createProductCard(product));

        });

        slider.appendChild(grid);

        section.appendChild(header);
        section.appendChild(slider);

        footer.parentNode.insertBefore(section, footer);

        initializeSlider(section);

        rendered = true;

        console.log(
            "RELATED PRODUCTS:",
            related.length,
            "products rendered successfully."
        );

        return true;
    }

    /* =====================================================
       INITIALIZATION
    ===================================================== */

    function initialize() {

        if (rendered || document.getElementById("relatedProducts")) {
            clearInterval(initTimer);
            return true;
        }

        initAttempts++;

        injectStyles();

        if (renderRelatedProducts()) {

            clearInterval(initTimer);

            return true;
        }

        if (initAttempts >= CONFIG.maxAttempts) {

            clearInterval(initTimer);

            console.warn(
                "RELATED PRODUCTS: Không thể khởi tạo. Kiểm tra currentProduct, category, getProducts() và footer."
            );

            return false;
        }

        return false;
    }

    function start() {

        injectStyles();

        if (initialize()) return;

        initTimer = setInterval(function () {

            initialize();

        }, CONFIG.retryInterval);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            start,
            { once: true }
        );

    } else {

        start();

    }

})();
