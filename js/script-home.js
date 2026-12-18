/* =========================
   HOME PAGE (CLEAN CORE)
   - NO SLIDER LOGIC HERE
   - ONLY DATA + RENDER + FILTER
========================= */

let allProductsCache = [];
/* =========================
   PRODUCT DETAIL URL
========================= */


function getProductDetailUrl(product) {

    // Jadever JWL - ID 1
    if (Number(product.id) === 1) {
        return "can-dien-tu-jadever-jwl.html";
    }

    // Vibra ALC - ID 2
    if (Number(product.id) === 2) {
        return "can-dem-vibra-alc.html";
    }
// Cân treo điện tử chống nước OKS-HA 3 tấn - ID 85
    if (Number(product.id) === 85) {
        return "can-treo-dien-tu-chong-nuoc-oks-ha-3-tan.html";
    }
// Cân điện tử Oneko JK-A - ID 3
if (Number(product.id) === 3) {
    return "can-dien-tu-oneko-jk-a.html";
}
 // Ohaus RC21PE - ID 4
    if (Number(product.id) === 4) {
        return "can-dien-tu-ohaus-rc21pe.html";
    }
// Cân điện tử Nhật Bản VIBRA HAW - ID 5
if (Number(product.id) === 5) {
    return "can-dien-tu-vibra-haw.html";
}
// Cân đếm Jadever JCL - ID 6
if (Number(product.id) === 6) {
    return "can-dem-jadever-jcl.html";
}
// Oneko JK-A+ - ID 7
if (Number(product.id) === 7) {
    return "can-dem-dien-tu-oneko-jk-a-plus.html";
}
// Cân đếm mẫu Ohaus RC21P - ID 8
if (Number(product.id) === 8) {
    return "can-dem-mau-ohaus-rc21p.html";
}
// Cân điện tử đếm Yaohua XK3190 A15E - ID 9
if (Number(product.id) === 9) {
    return "can-dien-tu-dem-yaohua-xk3190-a15e.html";
}
// Cân điện tử đếm EXCELL ALH4 - ID 10
if (Number(product.id) === 10) {
    return "can-dem-dien-tu-excell-alh4.html";
}
// Cân treo điện tử EXCELL  FJ5 - ID 11
if (Number(product.id) === 11) {
    return "can-treo-dien-tu-excell-fj5.html";
}
// Cân điện tử EXCELL AWH4 - ID 12
if (Number(product.id) === 12) {
    return "can-dien-tu-excell-awh4.html";
}
// Cân điện tử Excell SI-130 - ID 13
if (Number(product.id) === 13) {
    return "can-dien-tu-excell-si-130.html";
}
// Cân phân tích Excell BH - ID 14
if (Number(product.id) === 14) {
    return "can-phan-tich-excell-bh.html";
}
// Cân điện tử kỹ thuật Excell KPS - ID 15
if (Number(product.id) === 15) {
    return "can-dien-tu-ky-thuat-excell-kps.html";
}
// Cân bàn kỹ thuật Excell SI-132 - ID 16
if (Number(product.id) === 16) {
    return "can-ban-ky-thuat-excell-si-132.html";
}

// Cân bàn điện tử Excell X4252 + FB530 - ID 17
if (Number(product.id) === 17) {
    return "can-ban-dien-tu-excell-x4252-fb530.html";
}
// Cân bàn điện tử Excell F60x60-KC3 - ID 18
if (Number(product.id) === 18) {
    return "can-ban-dien-tu-excell-f60x60-kc3.html";
}
// Cân điện tử Excell AWH4 + Đèn cảnh báo 3 màu - ID 19
if (Number(product.id) === 19) {
    return "can-dien-tu-excell-awh4-den-canh-bao-3-mau.html";
}
// Cân điện tử 5 số FA10035XN - ID 20
if (Number(product.id) === 20) {
    return "can-dien-tu-5-so-fa10035xn.html";
}
// Cân điện tử Shinko GS - ID 21
if (Number(product.id) === 21) {
    return "can-dien-tu-shinko-gs.html";
}
// Cân kỹ thuật OKS – DJ - ID 22
if (Number(product.id) === 22) {
    return "can-ky-thuat-oks-dj.html";
}
// Cân điện tử chống nước cân hải sản HZ-8X - ID 23
if (Number(product.id) === 23) {
    return "can-dien-tu-chong-nuoc-hai-san-hz-8x.html";
}
// Cân điện tử chống nước mặn SUPER SS - ID 24
if (Number(product.id) === 24) {
    return "can-dien-tu-chong-nuoc-man-super-ss.html";
}
// Cân điện tử in tem IND – PP - ID 25
if (Number(product.id) === 25) {
    return "can-dien-tu-in-tem-ind-pp.html";
}
// Cân ghế ngồi inox SLH 200 - ID 26
if (Number(product.id) === 26) {
    return "can-ghe-ngoi-inox-slh-200.html";
}
// Cân ghế ngồi XK3190 A12 - ID 27
if (Number(product.id) === 27) {
    return "can-ghe-ngoi-xk3190-a12.html";
}
// Cân Bàn Điện Tử Excell X4252+KW - ID 40
if (Number(product.id) === 40) {
    return "can-ban-dien-tu-excell-x4252-kw.html";
}
// Cân điện tử Ohaus T31P 100kg - ID 41
if (Number(product.id) === 41) {
    return "can-dien-tu-ohaus-t31p-100kg.html";
}
// Cân điện tử Ohaus T31P 150kg - ID 42
if (Number(product.id) === 42) {
    return "can-dien-tu-ohaus-t31p-150kg.html";
}
// Cân điện tử Ohaus T31P 200kg - ID 43
if (Number(product.id) === 43) {
    return "can-dien-tu-ohaus-t31p-200kg.html";
}
// Cân điện tử Ohaus T31P 300kg - ID 44
if (Number(product.id) === 44) {
    return "can-dien-tu-ohaus-t31p-300kg.html";
}
// Cân điện tử Ohaus T31P 500kg - ID 45
if (Number(product.id) === 45) {
    return "can-dien-tu-ohaus-t31p-500kg.html";
}
// Cân điện tử Ohaus T31P 60kg - ID 46
if (Number(product.id) === 46) {
    return "can-dien-tu-ohaus-t31p-60kg.html";
}
// Cân điện tử Ohaus T24PE 60kg - ID 47
if (Number(product.id) === 47) {
    return "can-dien-tu-ohaus-t24pe-60kg.html";
}
// Cân điện tử Ohaus T24PE 200kg - ID 48
if (Number(product.id) === 48) {
    return "can-dien-tu-ohaus-t24pe-200kg.html";
}
// Cân điện tử Ohaus T24PE 200kg - ID 49
if (Number(product.id) === 49) {
    return "can-dien-tu-ohaus-t24pe-300kg.html";
}
    // Amway
    if ((product.brand || "").trim().toUpperCase() === "AMWAY") {
        return "amway.html?id=" + product.id;
    }

    // Các sản phẩm còn lại
    return "chitiet.html?id=" + product.id;
}


/* =========================
   BRAND ORDER
========================= */

const brandOrder = [
    "EXCELL",
    "OHAUS",
    "YAOHUA",
    "VIBRA",
    "JADEVER",
     "ONEKO",
     "FAITHFUL",
     "Shinko",
     "OKS",
     "HZ",
     "FUJI",
     "AMWAY"
];

/* =========================
   BRAND PAGINATION
========================= */

const BRANDS_PER_PAGE = 4;
const PRODUCTS_PER_PAGE = 12;

let currentBrandPage = 1;
let currentListProducts = [];
let currentListTitle = "";

/* =========================
   RENDER GRID (GENERIC)
========================= */


function renderProducts(productList = []) {

    const grid = document.getElementById("productGrid");
    if (!grid) return;

    grid.innerHTML = productList
        .filter(p => p && p.id && p.name)
        .map(p => {

            const product = getTranslatedProduct(p) || p;

            // Đường dẫn chi tiết sản phẩm
            const detailUrl = getProductDetailUrl(p);

            return `
<div class="product-card">
    <img src="images/${p.category}/${p.folder}/main.jpg">

    <div class="product-info">

        <h3>${product.name}</h3>

        <div class="product-buttons">

            <a class="detail-btn" href="${detailUrl}">
                ${t("detailBtn")}
            </a>

            <button class="quote-btn"
        onclick="${(p.brand || '').trim().toUpperCase() === 'AMWAY'
            ? 'location.href=\'amway-contact.html\''
            : 'showQuote(' + p.id + ')'}">

    ${(p.brand || '').trim().toUpperCase() === 'AMWAY'
        ? 'Liên hệ tư vấn'
        : t("quoteBtn")}

</button>

        </div>

    </div>
</div>`;
        })
        .join("");
}


/* =========================
   FILTER
========================= */

function filterProducts(category) {

    const products = getProducts();

    const filtered = category
        ? products.filter(p => p.category === category)
        : products;

    renderProductList(filtered, category);
}

function filterByBrand(brand) {

    const products = getProducts();

    const filtered = brand
        ? products.filter(p =>
            p.brand?.trim().toUpperCase() === brand.toUpperCase()
        )
        : products;

    renderProductList(filtered, brand);
}

/* =========================
   HOME RENDER BY BRAND
========================= */

function renderHomeByBrand(productList = null) {

    const products = productList || getProducts();

    const sortedProducts = [...products].sort((a, b) => {

        const aId = Number(a.id);
        const bId = Number(b.id);

        if (!isNaN(aId) && !isNaN(bId)) {
            return aId - bId;
        }

        return String(a.id ?? "").localeCompare(
            String(b.id ?? ""),
            undefined,
            {
                numeric: true,
                sensitivity: "base"
            }
        );
    });

    currentBrandPage = 1;

    renderHomeGridPage(sortedProducts);
}

/* =========================
   HOME PRODUCT GRID
   12 PRODUCTS / PAGE
========================= */


function renderHomeGridPage(products = []) {

    const container = document.getElementById("homeContainer");

    if (!container) return;

    const totalPages = Math.ceil(
        products.length / PRODUCTS_PER_PAGE
    );

    if (currentBrandPage > totalPages) {
        currentBrandPage = 1;
    }

    const start =
        (currentBrandPage - 1) * PRODUCTS_PER_PAGE;

    const pageProducts =
        products.slice(
            start,
            start + PRODUCTS_PER_PAGE
        );

    let html = `
        <div class="product-grid">
            ${pageProducts.map(p => {

                const product =
                    getTranslatedProduct(p) || p;

                const brand =
                    (p.brand || "").trim();

                // Đường dẫn chi tiết sản phẩm
                const detailUrl = getProductDetailUrl(p);

                return `
                <div class="product-card">

                    ${brand ? `
                    <div class="brand-overlay">
                        ${formatBrandName(brand)}
                    </div>
                    ` : ""}

                    <img
                        src="images/${p.category}/${p.folder}/main.jpg"
                        alt="${product.name}"
                    >

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <div class="product-buttons">

                            <a
                                class="detail-btn"
                                href="${detailUrl}"
                            >
                                ${t("detailBtn")}
                            </a>

                            <button
                                class="quote-btn"
                                onclick="${
                                    (p.brand || "")
                                        .trim()
                                        .toUpperCase() === "AMWAY"
                                        ? "location.href='amway-contact.html'"
                                        : `showQuote(${p.id})`
                                }"
                            >
                                ${
                                    (p.brand || "")
                                        .trim()
                                        .toUpperCase() === "AMWAY"
                                        ? t("contactConsultationBtn")
                                        : t("quoteBtn")
                                }
                            </button>

                        </div>

                    </div>

                </div>
                `;
            }).join("")}
        </div>
    `;

    if (totalPages > 1) {

        html += `
        <div class="brand-pagination">

            <button
                onclick="changeBrandPage(-1)"
                ${currentBrandPage === 1 ? "disabled" : ""}
            >
                ❮
            </button>
        `;

        for (let i = 1; i <= totalPages; i++) {

            html += `
            <button
                class="${i === currentBrandPage ? "active" : ""}"
                onclick="changeBrandPage(${i})"
            >
                ${i}
            </button>
            `;

        }

        html += `
            <button
                onclick="changeBrandPage(-2)"
                ${currentBrandPage === totalPages ? "disabled" : ""}
            >
                ❯
            </button>

        </div>
        `;
    }

    container.innerHTML = html;
}


/* =========================
   CHANGE HOME GRID PAGE
========================= */

function changeBrandPage(page) {

    const products = getProducts();

    const sortedProducts = [...products].sort((a, b) => {

        const aId = Number(a.id);
        const bId = Number(b.id);

        if (!isNaN(aId) && !isNaN(bId)) {
            return aId - bId;
        }

        return String(a.id ?? "").localeCompare(
            String(b.id ?? ""),
            undefined,
            {
                numeric: true,
                sensitivity: "base"
            }
        );
    });

    const totalPages = Math.ceil(
        sortedProducts.length / PRODUCTS_PER_PAGE
    );

    if (page === -1) {

        if (currentBrandPage > 1) {
            currentBrandPage--;
        }

    } else if (page === -2) {

        if (currentBrandPage < totalPages) {
            currentBrandPage++;
        }

    } else {

        currentBrandPage =
            Math.max(
                1,
                Math.min(page, totalPages)
            );
    }

    renderHomeGridPage(sortedProducts);

    const container =
        document.getElementById("homeContainer");

    if (container) {

        window.scrollTo({
            top: container.offsetTop - 20,
            behavior: "smooth"
        });
    }
}

/* =========================
   BRAND SECTION (ONLY HTML)
========================= */

function createBrandSection(brandKey, items) {

    /*
     * Compatibility only.
     * Main product listing no longer uses brand sections/sliders.
     */
    return "";
}

function renderSingleSlider(products, title) {

    /*
     * Compatibility for old callers.
     * Product categories/brands/business must use the
     * common GRID + 12 products/page renderer.
     */
    renderProductList(products || [], title || "");
}

/* =========================
   BRAND SLIDER CONTROL
   (LOGIC MOVED OUT)
========================= */

function goHomePage() {

    sessionStorage.removeItem("searchKeyword");
    sessionStorage.removeItem("filterCategory");
    sessionStorage.removeItem("filterBrand");
    sessionStorage.removeItem("filterBusiness");

    renderHomeByBrand();

    initHeroSlider();
}

/* =========================
   PRODUCT LIST PAGE
========================= */


function renderProductList(products = [], title = "") {

    currentListProducts = [...products]
        .filter(p => p && p.id && p.name)
        .sort((a, b) => {

            const aId = Number(a.id);
            const bId = Number(b.id);

            if (!isNaN(aId) && !isNaN(bId)) {
                return aId - bId;
            }

            return String(a.id ?? "").localeCompare(
                String(b.id ?? ""),
                undefined,
                {
                    numeric: true,
                    sensitivity: "base"
                }
            );
        });

    currentListTitle = title;

    renderListPage(1);
}

function renderListPage(page = 1) {

    const container =
        document.getElementById("homeContainer");

    if (!container) return;

    const totalPages = Math.ceil(
        currentListProducts.length / PRODUCTS_PER_PAGE
    );

    if (totalPages === 0) {

        container.innerHTML = `
            <div class="list-header">

                <button onclick="goHomePage()">
                    ${t("home")}
                </button>

                <h2>
                    ${formatBrandName(currentListTitle)}
                </h2>

            </div>

            <div class="product-grid"></div>
        `;

        return;
    }

    page = Math.max(
        1,
        Math.min(page, totalPages)
    );

    const start =
        (page - 1) * PRODUCTS_PER_PAGE;

    const pageProducts =
        currentListProducts.slice(
            start,
            start + PRODUCTS_PER_PAGE
        );

    let html = `
        <div class="list-header">

            <button onclick="goHomePage()">
                ${t("home")}
            </button>

            <h2>
                ${formatBrandName(currentListTitle)}
            </h2>

        </div>

        <div class="product-grid">

            ${pageProducts.map(p => {

                const product =
                    getTranslatedProduct(p) || p;

                const brand =
                    (p.brand || "").trim();

                // Đường dẫn chi tiết sản phẩm
                const detailUrl = getProductDetailUrl(p);

                return `
                <div class="product-card">

                    ${brand ? `
                    <div class="brand-overlay">
                        ${formatBrandName(brand)}
                    </div>
                    ` : ""}

                    <img
                        src="images/${p.category}/${p.folder}/main.jpg"
                        alt="${product.name}"
                    >

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <div class="product-buttons">

                            <a
                                class="detail-btn"
                                href="${detailUrl}"
                            >
                                ${t("detailBtn")}
                            </a>

                            <button
                                class="quote-btn"
                                onclick="${
                                    (p.brand || "")
                                        .trim()
                                        .toUpperCase() === "AMWAY"
                                        ? "location.href='amway-contact.html'"
                                        : `showQuote(${p.id})`
                                }"
                            >
                                ${
                                    (p.brand || "")
                                        .trim()
                                        .toUpperCase() === "AMWAY"
                                        ? t("contactConsultationBtn")
                                        : t("quoteBtn")
                                }
                            </button>

                        </div>

                    </div>

                </div>
                `;
            }).join("")}

        </div>
    `;

    if (totalPages > 1) {

        html += `
        <div class="pagination">

            <button
                onclick="changeListPage(${page - 1})"
                ${page === 1 ? "disabled" : ""}
            >
                ❮
            </button>
        `;

        for (let i = 1; i <= totalPages; i++) {

            html += `
            <button
                class="${i === page ? "active" : ""}"
                onclick="changeListPage(${i})"
            >
                ${i}
            </button>
            `;

        }

        html += `
            <button
                onclick="changeListPage(${page + 1})"
                ${page === totalPages ? "disabled" : ""}
            >
                ❯
            </button>

        </div>
        `;
    }

    container.innerHTML = html;
}


function changeListPage(page) {

    const totalPages = Math.ceil(
        currentListProducts.length / PRODUCTS_PER_PAGE
    );

    if (
        page < 1 ||
        page > totalPages
    ) {
        return;
    }

    renderListPage(page);

    const container =
        document.getElementById("homeContainer");

    if (container) {

        window.scrollTo({
            top: container.offsetTop - 20,
            behavior: "smooth"
        });
    }
}

/* =========================
   SESSION NAV
========================= */

function goHomeAndFilter(key, value) {
    sessionStorage.setItem(key, value);
    window.location.href = "index.html";
}

function goHomeAndCategory(category) {

    sessionStorage.setItem(
        "filterCategory",
        category
    );

    window.location.href =
        "index.html";
}

function goHomeAndBrand(brand) {

    sessionStorage.setItem(
        "filterBrand",
        brand
    );

    window.location.href =
        "index.html";
}

function goHomeAndBusiness(business) {

    console.log("BUSINESS CLICK:", business);

    sessionStorage.setItem("filterBusiness", business);

    window.location.href = "index.html";
}


/* =========================
   SHOW QUOTE
========================= */

function showQuote(id) {

    const product = getProducts().find(p => p.id === id);

    if (!product) return;

    if ((product.brand || "").trim().toUpperCase() === "AMWAY") {

        location.href = "amway-contact.html?id=" + id;

        return;
    }

    alert("Chức năng nhận báo giá đang được cập nhật.");

}

function renderGridWithBrand(products = [], title = "") {

    /*
     * Compatibility for old callers.
     * Use the same common GRID + 12/page renderer.
     */
    renderProductList(products, title);
}

window.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const field = params.get("field");

    if (field) {

        // dùng luôn system filter sẵn có của bạn
        sessionStorage.setItem("filterBusiness", field);

        // trigger lại flow giống index
        goHomeAndBusiness(field);

        // xoá URL để tránh lặp
        window.history.replaceState({}, "", "index.html");
    }

});