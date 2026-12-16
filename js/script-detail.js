/* =====================================================
   QTN GLOBAL
   PRODUCT DETAIL SCRIPT
   VERSION 1.1

   PART 1:
   LOAD PRODUCT
   HIỂN THỊ:
   - Tên sản phẩm
   - Hãng
   - Xuất xứ
   - Mô tả trong TAB MÔ TẢ
===================================================== */


// =====================================================
// 1. LẤY ID HOẶC SLUG TỪ URL
// =====================================================

const urlParams = new URLSearchParams(location.search);

const detailId = Number(urlParams.get("id"));

const requestedSlug = location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/i, "");


// =====================================================
// 2. TÌM SẢN PHẨM THEO ID HOẶC SLUG
// =====================================================

const rawProduct = products.find(p =>
    p.id === detailId ||
    p.slug === requestedSlug
);

const product = rawProduct
    ? (getTranslatedProduct(rawProduct) || rawProduct)
    : null;


// LƯU SẢN PHẨM HIỆN TẠI

window.currentProduct = product;

// =====================================================
// 3. HIỂN THỊ THÔNG TIN SẢN PHẨM
// =====================================================

if(product){


    // TÊN

    const name =
    document.getElementById("productName");


    if(name){

        name.innerText =
        product.name;

    }


    // HÃNG

    const brand =
    document.getElementById("productBrand");


    if(brand){

        brand.innerText =
        product.brand || "";

    }


    // XUẤT XỨ

    const origin =
    document.getElementById("productOrigin");


    if(origin){

        origin.innerText =
        product.origin || "";

    }


    // =================================================
    // MÔ TẢ
    // HIỂN THỊ TRONG TAB MÔ TẢ
    // =================================================

    const tabDescription =
    document.getElementById(
        "productTabDescription"
    );


    if(tabDescription){

        const sectionDescription =
            product.sections?.description ||
            product.description ||
            "";


        tabDescription.innerHTML =
            sectionDescription;

    }

}


/* =====================================================
   PART 2:
   PRODUCT IMAGE SLIDER

   Chức năng:
   - Ảnh chính
   - Thumbnail
   - Click đổi ảnh
===================================================== */


if(product){


    const imageList = [];


    for(let i = 1; i <= 5; i++){


        imageList.push(

            `images/${product.category}/${product.folder}/${i}.jpg`

        );


    }


    // HIỂN THỊ ẢNH CHÍNH

    const mainImage =
    document.getElementById("mainImage");


    if(mainImage){

        mainImage.src =
        imageList[0];

    }


    // TẠO THUMBNAIL

    const thumbList =
    document.getElementById("thumbList");


    if(thumbList){


        let html = "";


        imageList.forEach((img,index)=>{


            html += `

            <img 
                src="${img}"
                data-index="${index}"
                onclick="changeDetailImage(${index})"
                onerror="this.style.display='none'"
            >

            `;


        });


        thumbList.innerHTML =
        html;


    }


    // ĐỔI ẢNH KHI CLICK

    window.changeDetailImage =
    function(index){


        if(mainImage){

            mainImage.src =
            imageList[index];

        }


        document
        .querySelectorAll("#thumbList img")
        .forEach(img=>{

            img.classList.remove("active");

        });


        const active =
        document.querySelector(
            '#thumbList img[data-index="' + index + '"]'
        );


        if(active){

            active.classList.add("active");

        }


    };


    // ACTIVE ẢNH ĐẦU TIÊN

    setTimeout(()=>{


        const first =
        document.querySelector("#thumbList img");


        if(first){

            first.classList.add("active");

        }


    },100);


}


/* =====================================================
   PART 2.1:
   AUTO IMAGE SLIDER

   Chức năng:
   - Tự động đổi ảnh
   - Chạy vòng lặp
   - Không ảnh hưởng thumbnail
===================================================== */


if(product){


    let autoIndex = 0;


    setInterval(()=>{


        const thumbs =
        document.querySelectorAll("#thumbList img");


        if(thumbs.length <= 1){

            return;

        }


        autoIndex++;


        if(autoIndex >= thumbs.length){

            autoIndex = 0;

        }


        if(window.changeDetailImage){

            window.changeDetailImage(autoIndex);

        }


    },4000);


}



/* =====================================================
   PART 3:
   RELATED PRODUCTS - HORIZONTAL SLIDER

   - 4 sản phẩm trên desktop
   - 2 sản phẩm trên mobile
   - Không xuống dòng
   - Tự động chạy ngang
   - Hover dừng
   - Không tạo nhiều animation
===================================================== */

(function () {

    "use strict";

    let animationId = null;
    let position = 0;
    let speed = 0.5;
    let running = true;

    function renderRelatedProducts() {

        if (!rawProduct) return;

        const track = document.getElementById("relatedProducts");

        const windowBox = document.querySelector(
            ".related-slider-window"
        );

        if (!track || !windowBox) return;

        const related = products.filter(p =>
            p.category === rawProduct.category &&
            Number(p.id) !== Number(rawProduct.id)
        );

        window.relatedProducts = related;

        if (!related.length) {
            track.innerHTML = "";
            return;
        }

        let html = "";

        related.forEach(p => {

            const item = getTranslatedProduct(p) || p;

            const detailUrl =
                Number(p.id) === 1
                    ? "can-dien-tu-jadever-jwl.html"
                    : Number(p.id) === 2
                    ? "can-dem-vibra-alc.html"
                    : Number(p.id) === 85
                    ? "can-treo-dien-tu-chong-nuoc-oks-ha-3-tan.html"
                    : "chitiet.html?id=" + p.id;

            html += `
                <div class="related-card">

                    <a href="${detailUrl}">

                        <img
                            src="images/${p.category}/${p.folder}/main.jpg"
                            alt="${item.name}"
                            loading="lazy"
                        >

                        <p>${item.name}</p>

                    </a>

                </div>
            `;

        });

        // Nhân đôi nội dung để tạo vòng lặp

        track.innerHTML = html + html;

        position = 0;
        running = true;

        track.style.transform = "translateX(0px)";

        startRelatedSlider();

    }

    function startRelatedSlider() {

        const track = document.getElementById(
            "relatedProducts"
        );

        const windowBox = document.querySelector(
            ".related-slider-window"
        );

        if (!track || !windowBox) return;

        // Hủy animation cũ nếu có

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        position = 0;

        function move() {

            if (running) {

                const halfWidth = track.scrollWidth / 2;

                if (halfWidth > 0) {

                    position -= speed;

                    if (Math.abs(position) >= halfWidth) {
                        position = 0;
                    }

                    track.style.transform =
                        `translate3d(${position}px, 0, 0)`;

                }

            }

            animationId = requestAnimationFrame(move);

        }

        // Tránh gắn sự kiện nhiều lần

        if (!windowBox.dataset.relatedEvents) {

            windowBox.addEventListener("mouseenter", () => {
                running = false;
            });

            windowBox.addEventListener("mouseleave", () => {
                running = true;
            });

            windowBox.dataset.relatedEvents = "true";

        }

        animationId = requestAnimationFrame(move);

    }

    window.renderRelatedProducts = renderRelatedProducts;

    // Đợi DOM và dữ liệu sản phẩm sẵn sàng

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            renderRelatedProducts
        );

    } else {

        renderRelatedProducts();

    }

})();


/* =====================================================
   PART 4:
   SPECIFICATION TABLE
===================================================== */


function renderSpecification(){


    if(
        !product ||
        !Array.isArray(product.specs)
    ){

        return;

    }


    let tableHTML = "";

    let textArray = [];


    product.specs.forEach(spec => {


        if(
            typeof spec === "string" &&
            spec.includes("<table")
        ){

            tableHTML = spec;

        }else{


            if(
                spec !== null &&
                spec !== undefined &&
                String(spec).trim() !== ""
            ){

                textArray.push(
                    "✓ " + String(spec).trim()
                );

            }

        }

    });


    const temp =
    document.createElement("div");


    temp.innerHTML =
    tableHTML;


    const oldTable =
    temp.querySelector("table");


    if(!oldTable){

        return;

    }


    const firstRow =
    oldTable.querySelector("tr");


    let columnCount = 2;


    if(firstRow){

        const cells =
        firstRow.querySelectorAll("th, td");


        if(cells.length > 0){

            columnCount =
            cells.length;

        }

    }


    let tableRows = "";


    oldTable
    .querySelectorAll("tr")
    .forEach(row => {


        tableRows += `

        <tr>

            ${row.innerHTML}

        </tr>

        `;

    });


    let finalTable = `

    <table class="spec-main-table">

        <tbody>

            ${tableRows}

        </tbody>

    `;


    if(textArray.length > 0){


        finalTable += `

        <tbody class="spec-text-body">

        `;


        for(
            let i = 0;
            i < textArray.length;
            i += columnCount
        ){


            finalTable += `

            <tr>

            `;


            for(
                let col = 0;
                col < columnCount;
                col++
            ){


                const text =
                textArray[i + col] || "";


                finalTable += `

                <td>

                    ${text}

                </td>

                `;

            }


            finalTable += `

            </tr>

            `;

        }


        finalTable += `

        </tbody>

        `;

    }


    finalTable += `

    </table>

    `;


    const tableBox =
    document.getElementById(
        "productTableSpecs"
    );


    if(tableBox){

        tableBox.innerHTML =
        finalTable;

    }


    const textBox =
    document.getElementById(
        "productTextSpecs"
    );


    if(textBox){

        textBox.innerHTML = "";

    }

}


setTimeout(() => {

    renderSpecification();

}, 300);


/* =====================================================
   PART 5:
   PRODUCT TAB CONTROL
===================================================== */


function openProductTab(event, tabId){


    const target =
    document.getElementById(tabId);


    if(!target){

        return;

    }


    const isOpen =
    target.classList.contains("active");


    // đóng toàn bộ nội dung tab

    document
    .querySelectorAll(".tab-content")
    .forEach(tab=>{

        tab.classList.remove("active");

    });


    // bỏ trạng thái nút

    document
    .querySelectorAll(".tab-buttons button")
    .forEach(btn=>{

        btn.classList.remove("active");

    });


    // nếu trước đó chưa mở
    // thì mở

    if(!isOpen){

        target.classList.add("active");

        event.currentTarget.classList.add("active");

    }

}


/* =====================================================
   PART 6:
   PRODUCT MANUAL PDF
===================================================== */


function renderProductManual(){


    const box =
    document.getElementById("productManual");


    if(!box){

        return;

    }


    if(!product.manual){

        box.innerHTML = "";

        return;

    }


    box.innerHTML = `

    <div class="manual-box">

        <h3>
            HƯỚNG DẪN SỬ DỤNG
        </h3>

        <p>
            Tài liệu hướng dẫn sử dụng sản phẩm:
        </p>

        <a class="btn-manual"
           href="${product.manual}"
           target="_blank">

            📄 XEM HƯỚNG DẪN PDF

        </a>

        <a class="btn-manual download"
           href="${product.manual}"
           download>

            ⬇ TẢI FILE PDF

        </a>

    </div>

    `;

}


setTimeout(()=>{

    renderProductManual();

},800);