// /*********************************
//  LOGIN POPUP
// **********************************/
// function openLoginPopup() {
//     document.getElementById("loginPopup").style.display = "flex";
//     document.getElementById("signupPopup").style.display = "none";
// }

// function closeLoginPopup() {
//     document.getElementById("loginPopup").style.display = "none";
// }

// function openSignupPopup() {
//     document.getElementById("signupPopup").style.display = "flex";
//     document.getElementById("loginPopup").style.display = "none";
// }

// function closeSignupPopup() {
//     document.getElementById("signupPopup").style.display = "none";
// }

// window.addEventListener("load", () => {
//     if (!localStorage.getItem("userLoggedIn")) {
//         setTimeout(openLoginPopup, 800);
//     }
// });

// document.getElementById("loginOtpForm").addEventListener("submit", e => {
//     e.preventDefault();
//     localStorage.setItem("userLoggedIn", "true");
//     closeLoginPopup();
// });


// const form = document.getElementById('loginOtpForm');
// const email = document.getElementById('email');
// const otp = document.getElementById('otp');
// const rem = document.getElementById('rememberMe');
    
// document.addEventListener('DOMContentLoaded', () => {
//     const e = localStorage.getItem('email') || sessionStorage.getItem('email');
//     const o = localStorage.getItem('otp') || sessionStorage.getItem('otp');
//     if (e && o) {
//         email.value = e;
//         otp.value = o;
//         rem.checked = !!localStorage.getItem('email & phone');
//     }
// });

// form.addEventListener('submit', e => {
//     e.preventDefault();
//     if (rem.checked) {
//         localStorage.setItem('email', email.value);
//         localStorage.setItem('otp', otp.value);
//     } else {
//         sessionStorage.setItem('email', email.value);
//         sessionStorage.setItem('otp', otp.value);
//         localStorage.clear();
//     }
// });


// /*********************************
//  PRODUCT DATA
// **********************************/
// const PRODUCTS = [
//     { name: "White Dimonds", category: "men", type: "floral", size: "100ml", price: 300, image: "images/PERFUMES/MENPERFUMS/PERFUME1.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", size: "20ml", price: 246, image: "images/PERFUMES/MENPERFUMS/PERFUME2.jpg" },
//     { name: "Diro", category: "men", type: "Amber", size: "100ml", price: 356, image: "images/PERFUMES/MENPERFUMS/PERFUME3.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", size: "100ml", price: 500, image: "images/PERFUMES/MENPERFUMS/PERFUME4.jpg" },
//     { name: "Diro", category: "men", type: "Citrus", size: "100ml", price: 1000, image: "images/PERFUMES/MENPERFUMS/PERFUME5.jpg" },
//     { name: "CK", category: "men", type: "Amber", size: "50ml", price: 2000, image: "images/PERFUMES/MENPERFUMS/PERFUME6.jpg" },
//     { name: "Boss", category: "men", type: "Citrus", size: "100ml", price: 3000, image: "images/PERFUMES/MENPERFUMS/PERFUME7.jpg" }
// ];


// /*********************************
//  CART LOGIC (WORKING 100%)
// **********************************/

// let cart = JSON.parse(localStorage.getItem("myCart")) || [];

// function updateCartCount() {
//     document.getElementById("cart-count").textContent = cart.length;
// }

// function addToCart(index) {
//     const product = PRODUCTS[index];
//     if (!product) return;

//     cart.push(product);
//     localStorage.setItem("myCart", JSON.stringify(cart));
//     updateCartCount();
// }

// function removeFromCart(index) {
//     cart.splice(index, 1);
//     localStorage.setItem("myCart", JSON.stringify(cart));
//     updateCartCount();
//     renderCartItems();
// }

// function clearCart() {
//     if (!cart.length) return alert("Cart already empty!");
//     if (!confirm("Remove all items?")) return;

//     cart = [];
//     localStorage.setItem("myCart", "[]");
//     updateCartCount();
//     renderCartItems();
// }


// /*********************************
//  CART SIDEBAR
// **********************************/
// function toggleCart() {
//     const sidebar = document.getElementById("cartSidebar");
//     const overlay = document.getElementById("cartOverlay");

//     sidebar.classList.toggle("open");
//     overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";

//     renderCartItems();
// }


// /*********************************
//  RENDER CART
// **********************************/
// function renderCartItems() {
//     const container = document.getElementById("cartItemsContainer");
//     const totalEl = document.getElementById("cartTotal");

//     container.innerHTML = "";
//     let total = 0;

//     if (!cart.length) {
//         container.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
//         totalEl.textContent = "₹0";
//         return;
//     }

//     cart.forEach((item, index) => {
//         total += item.price;

//         container.innerHTML += `
//             <div class="cart-item">
//                 <img src="/${item.image}" alt="${item.name}">
//                 <div class="item-details">
//                     <h4>${item.name}</h4>
//                     <p>${item.size} | ₹${item.price}</p>
//                     <button class="remove-btn" onclick="removeFromCart(${index})">
//                         Remove
//                     </button>
//                 </div>
//             </div>
//         `;
//     });

//     totalEl.textContent = "₹" + total;
// }


// /*********************************
//  RENDER PRODUCTS (FIXED)
// **********************************/
// function renderProducts(list) {
//     const container = document.getElementById("perfumeList");
//     container.innerHTML = "";

//     list.forEach((product, index) => {
//         container.innerHTML += `
//             <div class="product-card">
//                 <img src="/${product.image}" alt="${product.name}">
//                 <h3>${product.name}</h3>
//                 <p>${product.category} - ${product.type}</p>
//                 <p>₹${product.price}</p>
//                 <p>${product.size}</p>

//                 <div class="product-buttons">
//                     <button class="add-cart-btn" onclick="addToCart(${index})">
//                         Add Cart
//                     </button>

//                     <button class="buy-now-btn" onclick="buyNow(${index})">
//                         Buy Now
//                     </button>
//                 </div>
//             </div>
//         `;
//     });
// }

// function buyNow(index) {
//     const product = PRODUCTS[index];
//     if (!product) return;

//     localStorage.setItem("checkoutProduct", JSON.stringify(product));
//     window.location.href = "/bpoHtml/booking.html";
// }


// //Checkout from Cart
// function checkoutFromCart() {
//     if (cart.length === 0) {
//         alert("Cart is empty!");
//         return;
//     }
//     let total = 10;
//     cart.forEach(p => total += p.price);
//     const cartBundle = {
//         name: `Bulk Order (${cart.length} items)`,
//         price: total,
//         size: "Mixed",
//         note: "Bundle",
//         image: cart[0].image
//     };
//     localStorage.setItem("checkoutProduct", JSON.stringify(cartBundle));
//     window.location.href = "/bpoHtml/booking.html";
// }

// /*********************************
//  INIT
// **********************************/
// window.addEventListener("load", () => {
//     renderProducts(PRODUCTS);
//     updateCartCount();
// });


// ==========================================================================================================================================================================



/*********************************
 1. STORAGE DETERMINER
 Checks if the user is in "Permanent" or "Temporary" mode
**********************************/
function getActiveStorage() {
    const isPersistent = localStorage.getItem("rememberUser") === "true";
    return isPersistent ? localStorage : sessionStorage;
}

/*********************************
 2. LOGIN & REMEMBER ME LOGIC
**********************************/
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
    document.getElementById("signupPopup").style.display = "none";
}

function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

document.getElementById("loginOtpForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const rememberMeChecked = document.getElementById("rememberMe").checked;
    const credentialValue = document.getElementById("credential").value;

    if (rememberMeChecked) {
        localStorage.setItem("rememberUser", "true");
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userEmail", credentialValue);
        
        // Move temporary cart to permanent storage
        const tempCart = sessionStorage.getItem("myCart");
        if (tempCart) {
            localStorage.setItem("myCart", tempCart);
            sessionStorage.removeItem("myCart");
        }
    } else {
        localStorage.setItem("rememberUser", "false"); 
        sessionStorage.setItem("userLoggedIn", "true");
        sessionStorage.setItem("userEmail", credentialValue);
    }

    alert("Login Successful!");
    closeLoginPopup();
    updateCartCount(); 
});

/*********************************
 3. PRODUCT DATA
**********************************/
const PRODUCTS = [
    { name: "White Dimonds", category: "men", type: "floral", size: "100ml", price: 300, image: "images/PERFUMES/MENPERFUMS/PERFUME1.jpg" },
    { name: "Ocean Breeze", category: "men", type: "Citrus", size: "20ml", price: 246, image: "images/PERFUMES/MENPERFUMS/PERFUME2.jpg" },
    { name: "Diro", category: "men", type: "Amber", size: "100ml", price: 356, image: "images/PERFUMES/MENPERFUMS/PERFUME3.jpg" },
    { name: "Ocean Breeze", category: "men", type: "Citrus", size: "100ml", price: 500, image: "images/PERFUMES/MENPERFUMS/PERFUME4.jpg" },
    { name: "Diro", category: "men", type: "Citrus", size: "100ml", price: 1000, image: "images/PERFUMES/MENPERFUMS/PERFUME5.jpg" },
    { name: "CK", category: "men", type: "Amber", size: "50ml", price: 2000, image: "images/PERFUMES/MENPERFUMS/PERFUME6.jpg" },
    { name: "Boss", category: "men", type: "Citrus", size: "100ml", price: 3000, image: "images/PERFUMES/MENPERFUMS/PERFUME7.jpg" }
];

/*********************************
 4. BUY NOW LOGIC (FIXED)
**********************************/
function buyNow(index) {
    const product = PRODUCTS[index];
    if (!product) return;

    localStorage.setItem("checkoutProduct", JSON.stringify(product));
    window.location.href = "/bpoHtml/booking.html";
}

/*********************************
 5. DYNAMIC CART LOGIC
**********************************/
function getCart() {
    const storage = getActiveStorage();
    return JSON.parse(storage.getItem("myCart")) || [];
}

function saveCart(cartData) {
    const storage = getActiveStorage();
    storage.setItem("myCart", JSON.stringify(cartData));
}

function updateCartCount() {
    const cart = getCart();
    const badge = document.getElementById("cart-count");
    if(badge) badge.textContent = cart.length;
}

function addToCart(index) {
    const product = PRODUCTS[index];
    let cart = getCart();
    cart.push(product);
    saveCart(cart);
    updateCartCount();
}

function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCartCount();
    renderCartItems();
}

function clearCart() {
    if (!confirm("Remove all items?")) return;
    const storage = getActiveStorage();
    storage.removeItem("myCart");
    updateCartCount();
    renderCartItems();
}

/*********************************
 6. UI RENDERING
**********************************/
function renderProducts(list) {
    const container = document.getElementById("perfumeList");
    if (!container) return;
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
            </div>`;
    });
}

function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("cartOverlay");
    sidebar.classList.toggle("open");
    overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";
    if (sidebar.classList.contains("open")) renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById("cartItemsContainer");
    const totalEl = document.getElementById("cartTotal");
    const cart = getCart();

    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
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
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>`;
    });
    totalEl.textContent = "₹" + total;
}

window.addEventListener("load", () => {
    renderProducts(PRODUCTS);
    updateCartCount();

    const loggedInLocal = localStorage.getItem("userLoggedIn");
    const loggedInSession = sessionStorage.getItem("userLoggedIn");

    if (!loggedInLocal && !loggedInSession) {
        setTimeout(openLoginPopup, 800);
    }
});
