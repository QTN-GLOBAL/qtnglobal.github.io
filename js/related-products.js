
/* =====================================================
   QTN GLOBAL - RELATED PRODUCTS
   Hiển thị tất cả sản phẩm cùng category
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

        .related-products-title {
            color: #0759a5;
            font-size: 24px;
            font-weight: 700;
            border-bottom: 2px solid #0759a5;
            padding-bottom: 12px;
            margin-bottom: 22px;
        }

        .related-products-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
        }

        .related-product-card {
            display: block;
            position: relative;
            border: 1px solid #e5e5e5;
            border-radius: 7px;
            overflow: hidden;
            background: #fff;
            text-decoration: none;
            color: #333;
            transition: .25s ease;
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

        .related-product-card:hover .related-product-name {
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

        @media (max-width: 768px) {
            .related-products-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 12px;
            }

            .related-product-image {
                height: 160px;
            }

            .related-product-name {
                font-size: 14px;
            }

            .related-products-title {
                font-size: 20px;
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
            console.warn("RELATED PRODUCTS: Footer not found.");
            return;
        }

        // Sản phẩm hiện tại trên trang SEO
        const current =
            window.currentProduct?.product ||
            window.currentProduct ||
            window.productData;

        if (!current || !current.category) {
            console.warn("RELATED PRODUCTS: Current product/category not found.");
            return;
        }

        // Lấy danh sách sản phẩm chung
        if (typeof window.getProducts !== "function") {
            console.warn("RELATED PRODUCTS: getProducts() not found.");
            return;
        }

        const allProducts = window.getProducts();

        if (!Array.isArray(allProducts)) {
            console.warn("RELATED PRODUCTS: Product data is invalid.");
            return;
        }

        // Lọc sản phẩm cùng category, loại bỏ sản phẩm hiện tại
        const related = allProducts.filter(product => {

            return product &&
                String(product.category).toLowerCase() ===
                String(current.category).toLowerCase() &&
                String(product.id) !== String(current.id) &&
                product.id &&
                product.name &&
                product.folder;

        });

        // Không có sản phẩm cùng loại thì không hiển thị
        if (related.length === 0) {
            return;
        }

        // Sắp xếp theo ID
        related.sort((a, b) => Number(a.id) - Number(b.id));

        // Tạo khu vực sản phẩm
        const section = document.createElement("section");

        section.className = "related-products-section";
        section.id = "relatedProducts";

        let html = `
            <h2 class="related-products-title">
                SẢN PHẨM CÙNG DANH MỤC
            </h2>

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
                        : "chitiet.html?id=" + encodeURIComponent(product.id);

            const imageUrl =
                "images/" +
                encodeURIComponent(product.category) +
                "/" +
                encodeURIComponent(product.folder) +
                "/main.jpg";

            html += `
                <a class="related-product-card"
                   href="${escapeHTML(detailUrl)}">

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
        `;

        section.innerHTML = html;

        // Đặt ngay trước footer
        footer.parentNode.insertBefore(section, footer);

        console.log(
            "RELATED PRODUCTS:",
            related.length,
            "products rendered."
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
