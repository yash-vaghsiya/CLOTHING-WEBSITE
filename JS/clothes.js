

// OPEN LOGIN POPUP
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
    document.getElementById("signupPopup").style.display = "none";
}

// CLOSE LOGIN POPUP
function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

// OPEN SIGNUP POPUP
function openSignupPopup() {
    document.getElementById("signupPopup").style.display = "flex";
    document.getElementById("loginPopup").style.display = "none";
}

// CLOSE SIGNUP POPUP
function closeSignupPopup() {
    document.getElementById("signupPopup").style.display = "none";
}

// SWITCH: LOGIN → SIGNUP
document.querySelector(".create-account-button").addEventListener("click", () => {
    openSignupPopup();
});

// SWITCH: SIGNUP → LOGIN
function switchToLogin() {
    openLoginPopup();
}



// ------------------------
// AUTO LOGIN POPUP FOR NEW USERS
// ------------------------

// This function is already in your code (for opening popup)
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
}

// This function is already in your code (for closing popup)
function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

// Check login status on page load
window.onload = function () {
    let isLoggedIn = localStorage.getItem("userLoggedIn");

    // If user is not logged in → open login popup automatically
    if (!isLoggedIn) {
        setTimeout(() => {
            openLoginPopup();
        }, 800); // popup delay 800ms for smooth feel
    }
};

document.getElementById("loginOtpForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // If OTP correct → mark user as logged in
    localStorage.setItem("userLoggedIn", "true");

    alert("Login Successful!");
    closeLoginPopup();
});




/*********************************
 CART LOGIC (WORKING 100%)
**********************************/
let cart = JSON.parse(localStorage.getItem("myCart")) || [];

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

function addToCart(index) {
    const product = PRODUCTS[index];
    if (!product) return;

    cart.push(product);
    localStorage.setItem("myCart", JSON.stringify(cart));
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("myCart", JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

function clearCart() {
    if (!cart.length) return alert("Cart already empty!");
    if (!confirm("Remove all items?")) return;

    cart = [];
    localStorage.setItem("myCart", "[]");
    updateCartCount();
    renderCartItems();
}


/*********************************
 CART SIDEBAR
**********************************/
function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("cartOverlay");

    sidebar.classList.toggle("open");
    overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";

    renderCartItems();
}


/*********************************
 RENDER CART
**********************************/
function renderCartItems() {
    const container = document.getElementById("cartItemsContainer");
    const totalEl = document.getElementById("cartTotal");

    container.innerHTML = "";
    let total = 0;

    if (!cart.length) {
        container.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        totalEl.textContent = "₹0";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <div class="cart-item">
                <img src="/${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.size} | ₹${item.price}</p>
                    <button class="remove-btn" onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    totalEl.textContent = "₹" + total;
}


/*********************************
 RENDER PRODUCTS (FIXED)
**********************************/
function renderProducts(list) {
    const container = document.getElementById("perfumeList");
    container.innerHTML = "";

    list.forEach((product, index) => {
        container.innerHTML += `
            <div class="product-card">
                <img src="/${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category} - ${product.type}</p>
                <p>₹${product.price}</p>
                <p>${product.size}</p>

                <div class="product-buttons">
                    <button class="add-cart-btn" onclick="addToCart(${index})">
                        Add Cart
                    </button>

                    <button class="buy-now-btn" onclick="buyNow(${index})">
                        Buy Now
                    </button>
                </div>
            </div>
        `;
    });
}

function buyNow(index) {
    const product = PRODUCTS[index];
    if (!product) return;

    localStorage.setItem("checkoutProduct", JSON.stringify(product));
    window.location.href = "/bpoHtml/booking.html";
}


//Checkout from Cart
function checkoutFromCart() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    let total = 10;
    cart.forEach(p => total += p.price);
    const cartBundle = {
        name: `Bulk Order (${cart.length} items)`,
        price: total,
        size: "Mixed",
        note: "Bundle",
        image: cart[0].image
    };
    localStorage.setItem("checkoutProduct", JSON.stringify(cartBundle));
    window.location.href = "/bpoHtml/booking.html";
}


/*********************************
 INIT
**********************************/
window.addEventListener("load", () => {
    renderProducts(PRODUCTS);
    updateCartCount();
});

// ---------------
// slider js code
// ---------------

// ========== DATA FOR FIRST SECTION ==========
const photos = [
    { id: 1, title: "Up to 50% off <br> Stylish & elegant dresses", image: "images/brands/forevernew.jpg" },
    { id: 2, title: "Up to 70% off <br> Chic dresses & tops", image: "images/brands/twenty.jpg" },
    { id: 3, title: "Up to 30% off <br> Stylish ethnicwear", image: "images/brands/libas.jpg" },
    { id: 4, title: "Up to 40% off <br> Bestselling activewear", image: "images/brands/puma.jpg" },
    { id: 5, title: "Up to 60% off <br> Trendiest global styles", image: "images/brands/cider.jpg" },
    { id: 6, title: "Up to 25% off <br> Chic printed co-ords", image: "images/brands/lane.jpg" },
    { id: 7, title: "Up to 50% off <br> Comfort-first styles", image: "images/brands/uspolo.jpg" },
    { id: 8, title: "Up to 30% off <br> Cool casuals", image: "images/brands/store.jpg" },
    { id: 9, title: "Up to 50% off <br> Cute ethnics & casuals", image: "images/brands/pseaches.jpg" },
    { id: 10, title: "Up to 30% off <br> Aesthetic home decor", image: "images/brands/pure.jpg" }
];

// ========== REUSABLE FUNCTION TO RENDER IMAGES ==========
function renderImages(list, containerSelector, boxClass, imgClass, titleClass) {
    const container = document.querySelector(containerSelector);

    list.forEach(item => {
        const box = document.createElement("div");
        box.className = boxClass;

        const img = document.createElement("img");
        img.src = item.image;
        img.className = imgClass;

        const title = document.createElement("p");
        title.className = titleClass;
        title.innerHTML = item.title;

        box.appendChild(img);
        box.appendChild(title);
        container.appendChild(box);
    });
}

// ========== RUN BOTH SECTIONS ==========

// First Image Row
renderImages(photos, "#thirdimages", "brand-box", "brand-photo", "brand-title");

// Brand Logo Scrolling Section
const logos = [
    { id: 1, image: "images/BRANDS LOGO SCROLLING/adidas.png" },
    { id: 2,  image: "images/BRANDS LOGO SCROLLING/chanel.png" },
    { id: 3,  image: "images/BRANDS LOGO SCROLLING/ck.png" },
    { id: 4,  image: "images/BRANDS LOGO SCROLLING/levis.png" },
    { id: 5,  image: "images/BRANDS LOGO SCROLLING/LV.png" },
    { id: 6,  image: "images/BRANDS LOGO SCROLLING/nike.png" },
    { id: 7, image: "images/BRANDS LOGO SCROLLING/polo.png" },
    { id: 8,  image: "images/BRANDS LOGO SCROLLING/prada.png" },
    { id: 9,  image: "images/BRANDS LOGO SCROLLING/puma.png" },
    { id: 10,  image: "images/BRANDS LOGO SCROLLING/zara.png"},
    { id: 11,  image: "images/BRANDS LOGO SCROLLING/gucci.png"}
];

const brandScroll = document.getElementById("brandScroll");

function renderLogos(list) {
    list.forEach(item => {
        const box = document.createElement("div");
        box.className = "brand-box1";

        const img = document.createElement("img");
        img.src = item.image;
        img.className = "brand-logo";

        const title = document.createElement("p");
        title.className = "brand-title1";
        title.innerHTML = item.title;

        box.appendChild(img);
       
        brandScroll.appendChild(box);
    });
}

// Render twice for infinite loop (NO CUT)
renderLogos(logos);
renderLogos(logos);


