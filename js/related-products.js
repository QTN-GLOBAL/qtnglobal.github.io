
/* =====================================================
   QTN GLOBAL - RELATED PRODUCTS
   HORIZONTAL PRODUCT SLIDER
   Hiển thị sản phẩm cùng category
   Tự động đặt ngay trước footer
===================================================== */

(function () {

    "use strict";

    /* =====================================================
       CSS
    ===================================================== */

    const style = document.createElement("style");

    style.textContent = `

        .related-products-section {

            max-width: 1200px;
            margin: 45px auto 40px;
            padding: 0 15px;
            box-sizing: border-box;

        }

        .related-products-header {

            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;

        }

        .related-products-title {

            color: #0759a5;
            font-size: 24px;
            font-weight: 700;
            border-bottom: 2px solid #0759a5;
            padding-bottom: 12px;
            margin: 0;
            flex: 1;

        }

        /* =====================================================
           SLIDER CONTROLS
        ===================================================== */

        .related-products-controls {

            display: flex;
            gap: 8px;
            flex-shrink: 0;

        }

        .related-products-controls button {

            width: 36px;
            height: 36px;
            border: 1px solid #0759a5;
            border-radius: 50%;
            background: #fff;
            color: #0759a5;
            font-size: 20px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: .25s ease;

        }

        .related-products-controls button:hover {

            background: #0759a5;
            color: #fff;

        }

        .related-products-controls button:disabled {

            opacity: .35;
            cursor: not-allowed;

        }

        /* =====================================================
           SLIDER
        ===================================================== */

        .related-products-slider {

            width: 100%;
            overflow-x: auto;
            overflow-y: hidden;

            scroll-behavior: smooth;
            scrollbar-width: none;

            -ms-overflow-style: none;

            cursor: grab;

            padding: 3px 1px 12px;
            box-sizing: border-box;

        }

        .related-products-slider::-webkit-scrollbar {

            display: none;

        }

        .related-products-slider.dragging {

            cursor: grabbing;
            scroll-behavior: auto;
            user-select: none;

        }

        .related-products-grid {

            display: flex;
            gap: 18px;
            width: max-content;
            min-width: 100%;

        }

        /* =====================================================
           PRODUCT CARD
        ===================================================== */

        .related-product-card {

            display: block;
            position: relative;

            flex: 0 0 calc(
                (100% - 54px) / 4
            );

            width: calc(
                (100% - 54px) / 4
            );

            min-width: 0;

            border: 1px solid #e5e5e5;
            border-radius: 7px;
            overflow: hidden;

            background: #fff;

            text-decoration: none;
            color: #333;

            transition: .25s ease;

            box-sizing: border-box;

        }

        .related-product-card:hover {

            transform: translateY(-4px);
            box-shadow: 0 5px 18px rgba(0,0,0,.10);
            border-color: #0759a5;

        }

        .related-product-image {

            width: 100%;
            height: 210px;

            display: flex;
            align-items: center;
            justify-content: center;

            background: #fff;
            overflow: hidden;

        }

        .related-product-image img {

            width: 100%;
            height: 100%;

            object-fit: contain;

            pointer-events: none;

        }

        .related-product-info {

            padding: 13px;
            text-align: center;

        }

        .related-product-name {

            font-size: 16px;
            font-weight: 600;
            line-height: 1.5;

            color: #333;

            margin: 0;

        }

        .related-product-card:hover
        .related-product-name {

            color: #0759a5;

        }

        .related-product-brand {

            position: absolute;

            top: 8px;
            left: 8px;

            background: #0759a5;
            color: white;

            font-size: 11px;
            padding: 5px 9px;

            border-radius: 3px;
            z-index: 2;

        }

        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 992px) {

            .related-product-card {

                flex: 0 0 calc(
                    (100% - 36px) / 3
                );

                width: calc(
                    (100% - 36px) / 3
                );

            }

        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 768px) {

            .related-products-section {

                margin: 30px auto;
                padding: 0 12px;

            }

            .related-products-title {

                font-size: 20px;

            }

            .related-products-grid {

                gap: 12px;

            }

            .related-product-card {

                flex: 0 0 calc(
                    (100vw - 36px) / 2
                );

                width: calc(
                    (100vw - 36px) / 2
                );

            }

            .related-product-image {

                height: 160px;

            }

            .related-product-name {

                font-size: 14px;

            }

            .related-products-controls button {

                width: 32px;
                height: 32px;
                font-size: 17px;

            }

        }

        @media (max-width: 380px) {

            .related-product-image {

                height: 135px;

            }

        }

    `;

    document.head.appendChild(style);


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
       RENDER RELATED PRODUCTS
    ===================================================== */

    function renderRelatedProducts() {

        const footer = document.querySelector("footer");

        if (!footer) {

            console.warn(
                "RELATED PRODUCTS: Footer not found."
            );

            return;

        }

        const current =

            window.currentProduct?.product ||
            window.currentProduct ||
            window.productData;

        if (!current || !current.category) {

            console.warn(
                "RELATED PRODUCTS: Current product/category not found."
            );

            return;

        }

        if (typeof window.getProducts !== "function") {

            console.warn(
                "RELATED PRODUCTS: getProducts() not found."
            );

            return;

        }

        const allProducts = window.getProducts();

        if (!Array.isArray(allProducts)) {

            console.warn(
                "RELATED PRODUCTS: Product data is invalid."
            );

            return;

        }

        /* =====================================================
           FILTER PRODUCTS
        ===================================================== */

        const related = allProducts.filter(product => {

            return product &&

                String(product.category).toLowerCase() ===
                String(current.category).toLowerCase() &&

                String(product.id) !== String(current.id) &&

                product.id &&
                product.name &&
                product.folder;

        });

        if (related.length === 0) return;

        related.sort((a, b) => {

            return Number(a.id) - Number(b.id);

        });


        /* =====================================================
           CREATE SECTION
        ===================================================== */

        const section = document.createElement("section");

        section.className = "related-products-section";
        section.id = "relatedProducts";

        let html = `

            <div class="related-products-header">

                <h2 class="related-products-title">

                    SẢN PHẨM CÙNG DANH MỤC

                </h2>

                <div class="related-products-controls">

                    <button
                        type="button"
                        class="related-prev"
                        aria-label="Sản phẩm trước"
                    >

                        &#10094;

                    </button>

                    <button
                        type="button"
                        class="related-next"
                        aria-label="Sản phẩm tiếp theo"
                    >

                        &#10095;

                    </button>

                </div>

            </div>

            <div class="related-products-slider">

                <div class="related-products-grid">

        `;

        related.forEach(product => {

            const translated =

                typeof window.getTranslatedProduct === "function"

                    ? window.getTranslatedProduct(product) || product

                    : product;

            const detailUrl =

                typeof window.getProductDetailUrl === "function"

                    ? window.getProductDetailUrl(product)

                    : product.slug

                        ? product.slug + ".html"

                        : "chitiet.html?id=" +
                            encodeURIComponent(product.id);

            const imageUrl =

                "images/" +
                encodeURIComponent(product.category) +
                "/" +
                encodeURIComponent(product.folder) +
                "/main.jpg";

            html += `

                <a
                    class="related-product-card"
                    href="${escapeHTML(detailUrl)}"
                >

                    ${product.brand ? `

                        <span class="related-product-brand">

                            ${escapeHTML(product.brand)}

                        </span>

                    ` : ""}

                    <div class="related-product-image">

                        <img

                            src="${escapeHTML(imageUrl)}"

                            alt="${escapeHTML(translated.name)}"

                            loading="lazy"

                            onerror="this.style.visibility='hidden'"

                        >

                    </div>

                    <div class="related-product-info">

                        <h3 class="related-product-name">

                            ${escapeHTML(translated.name)}

                        </h3>

                    </div>

                </a>

            `;

        });

        html += `

                </div>

            </div>

        `;

        section.innerHTML = html;


        /* =====================================================
           INSERT BEFORE FOOTER
        ===================================================== */

        footer.parentNode.insertBefore(section, footer);


        /* =====================================================
           SLIDER CONTROLS
        ===================================================== */

        const slider =

            section.querySelector(
                ".related-products-slider"
            );

        const prevButton =

            section.querySelector(
                ".related-prev"
            );

        const nextButton =

            section.querySelector(
                ".related-next"
            );


        function updateButtons() {

            const maxScroll =

                slider.scrollWidth - slider.clientWidth;

            prevButton.disabled =
                slider.scrollLeft <= 2;

            nextButton.disabled =
                slider.scrollLeft >= maxScroll - 2;

        }


        function getScrollAmount() {

            const card =

                slider.querySelector(
                    ".related-product-card"
                );

            if (!card) return 250;

            const grid =

                section.querySelector(
                    ".related-products-grid"
                );

            const gap =

                parseFloat(
                    getComputedStyle(grid).gap
                ) || 0;

            return card.offsetWidth + gap;

        }


        prevButton.addEventListener("click", () => {

            slider.scrollBy({

                left: -getScrollAmount(),

                behavior: "smooth"

            });

        });


        nextButton.addEventListener("click", () => {

            slider.scrollBy({

                left: getScrollAmount(),

                behavior: "smooth"

            });

        });


        slider.addEventListener(
            "scroll",
            updateButtons
        );


        /* =====================================================
           DRAG WITH MOUSE
        ===================================================== */

        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;
        let moved = false;

        slider.addEventListener("mousedown", event => {

            if (event.button !== 0) return;

            isDragging = true;
            moved = false;

            startX = event.pageX;
            scrollStart = slider.scrollLeft;

            slider.classList.add("dragging");

        });

        window.addEventListener("mousemove", event => {

            if (!isDragging) return;

            const distance = event.pageX - startX;

            if (Math.abs(distance) > 5) {

                moved = true;

            }

            if (moved) {

                slider.scrollLeft =
                    scrollStart - distance;

            }

        });

        window.addEventListener("mouseup", () => {

            if (!isDragging) return;

            isDragging = false;

            slider.classList.remove("dragging");

        });


        // Ngăn click nhầm khi vừa kéo slider

        slider.addEventListener("click", event => {

            if (moved) {

                event.preventDefault();
                event.stopPropagation();

                moved = false;

            }

        }, true);


        /* =====================================================
           INITIALIZE
        ===================================================== */

        updateButtons();

        window.addEventListener(
            "resize",
            updateButtons
        );

        console.log(

            "RELATED PRODUCTS:",

            related.length,

            "products rendered as horizontal slider."

        );

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            renderRelatedProducts

        );

    } else {

        renderRelatedProducts();

    }

})();
