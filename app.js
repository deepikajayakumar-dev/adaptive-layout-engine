
// ============================================================
// ADAPTIVE CONFIGURATION
// ============================================================

const configurations = {

    mobile: {

        surface: "Mobile",

        resolution: "360 × 640",

        layout: "Vertical",

        image: "Top",

        cta: "Large",

        alignment: "Center"

    },


    tablet: {

        surface: "Tablet",

        resolution: "768 × 600",

        layout: "Vertical",

        image: "Top",

        cta: "Medium",

        alignment: "Center"

    },


    desktop: {

        surface: "Desktop",

        resolution: "1440 × 900",

        layout: "Horizontal",

        image: "Left",

        cta: "Medium",

        alignment: "Left"

    },


    wide: {

        surface: "Wide Display",

        resolution: "1920 × 1080",

        layout: "Horizontal",

        image: "Left",

        cta: "Compact",

        alignment: "Left"

    }

};



// ============================================================
// CHANGE DEVICE
// ============================================================

function changeDevice(device) {

    const config =
        configurations[device];


    const frame =
        document.getElementById("deviceFrame");


    const image =
        frame.querySelector(".ad-image");


    const content =
        frame.querySelector(".ad-content");



    // Reset classes

    frame.className =
        "device " + device;



    // CTA size

    if (config.cta === "Large") {

        frame.classList.add("cta-large");

    }

    else if (config.cta === "Medium") {

        frame.classList.add("cta-medium");

    }

    else {

        frame.classList.add("cta-compact");

    }



    // Actual image position

    if (config.image === "Right") {

        image.style.order = "2";

        content.style.order = "1";

    }

    else {

        image.style.order = "1";

        content.style.order = "2";

    }



    // Text alignment

    if (config.alignment === "Center") {

        content.style.textAlign = "center";

        content.style.alignItems = "center";

    }

    else {

        content.style.textAlign = "left";

        content.style.alignItems = "flex-start";

    }



    // Update configuration

    document.getElementById("surface")
        .textContent =
        config.surface;


    document.getElementById("resolution")
        .textContent =
        config.resolution;


    document.getElementById("layout")
        .textContent =
        config.layout;


    document.getElementById("imagePosition")
        .textContent =
        config.image;


    document.getElementById("ctaSize")
        .textContent =
        config.cta;


    document.getElementById("alignment")
        .textContent =
        config.alignment;


    document.getElementById("dimensionText")
        .textContent =
        config.resolution;



    // Active button

    document
        .querySelectorAll(".device-buttons button")
        .forEach(button => {

            button.classList.remove("active");

        });


    document
        .getElementById(device + "Btn")
        .classList.add("active");

}



// ============================================================
// SHOP NOW
// ============================================================

function showProducts() {

    const products =
        document.getElementById(
            "productsSection"
        );


    products.classList.add("show");


    setTimeout(() => {

        products.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }, 100);

}



// ============================================================
// BACK TO AD
// ============================================================

function hideProducts() {

    const products =
        document.getElementById(
            "productsSection"
        );


    products.classList.remove("show");


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



// ============================================================
// ADD TO CART
// ============================================================

function addToCart(productName) {

    const message =
        document.getElementById(
            "cartMessage"
        );


    message.textContent =
        productName +
        " added to cart ✓";


    message.classList.add("show");


    setTimeout(() => {

        message.classList.remove("show");

    }, 2500);

}



// ============================================================
// DEFAULT
// ============================================================

changeDevice("mobile");
