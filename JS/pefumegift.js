// // OPEN LOGIN POPUP
// function openLoginPopup() {
//     document.getElementById("loginPopup").style.display = "flex";
//     document.getElementById("signupPopup").style.display = "none";
// }

// // CLOSE LOGIN POPUP
// function closeLoginPopup() {
//     document.getElementById("loginPopup").style.display = "none";
// }

// // OPEN SIGNUP POPUP
// function openSignupPopup() {
//     document.getElementById("signupPopup").style.display = "flex";
//     document.getElementById("loginPopup").style.display = "none";
// }

// // CLOSE SIGNUP POPUP
// function closeSignupPopup() {
//     document.getElementById("signupPopup").style.display = "none";
// }

// // SWITCH: LOGIN → SIGNUP
// document.querySelector(".create-account-button").addEventListener("click", () => {
//     openSignupPopup();
// });

// // SWITCH: SIGNUP → LOGIN
// function switchToLogin() {
//     openLoginPopup();
// }



// // ------------------------
// // AUTO LOGIN POPUP FOR NEW USERS
// // ------------------------

// // This function is already in your code (for opening popup)
// function openLoginPopup() {
//     document.getElementById("loginPopup").style.display = "flex";
// }

// // This function is already in your code (for closing popup)
// function closeLoginPopup() {
//     document.getElementById("loginPopup").style.display = "none";
// }

// // Check login status on page load
// window.onload = function () {
//     let isLoggedIn = localStorage.getItem("userLoggedIn");

//     // If user is not logged in → open login popup automatically
//     if (!isLoggedIn) {
//         setTimeout(() => {
//             openLoginPopup();
//         }, 800); // popup delay 800ms for smooth feel
//     }
// };

// document.getElementById("loginOtpForm").addEventListener("submit", function (e) {
//     e.preventDefault();

//     // If OTP correct → mark user as logged in
//     localStorage.setItem("userLoggedIn", "true");

//     alert("Login Successful!");
//     closeLoginPopup();
// });


// // ------------------------
// // END OF LOGIN POPUP CODE
// // ------------------------ 

// // =======================
// // PRODUCT DATA
// // =======================
// const PRODUCTS = [
//     { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 1150, image: "images/PERFUMES/GIFT PERFUMS/PERFUME1.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 1050, image: "images/PERFUMES/GIFT PERFUMS/PERFUME2.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME3.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME4.jpg" },
//     { name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME5.jpg" },
//     { name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME6.jpg" },
//      { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME7.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME8.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME9.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME10.jpg" },
//     { name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME11.jpg" },
//     { name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME12.jpg" },
//      { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME13.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME14.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME15.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME16.jpg" },
//     { name: "Boss", category: "men", type: "Citrus", note: "wode-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME17.jpg" }
// ];

// // =======================
// // CART LOGIC
// // =======================
// let cart = JSON.parse(localStorage.getItem('myCart')) || [];

// function updateCartCount() {
//     const countElement = document.getElementById('cart-count');
//     if (countElement) countElement.textContent = cart.length;
// }

// // // =======================
// // ADD TO CART (No Auto-Open)
// // =======================
// function addToCart(price) {
//     // Find the product based on price
//     const product = PRODUCTS.find(p => p.price === price);

//     if (product) {
//         // 1. Add to array
//         cart.push(product);

//         // 2. Save to storage
//         localStorage.setItem('myCart', JSON.stringify(cart));

//         // 3. Update the red counter badge only
//         updateCartCount();

//         // 4. Optional: Show a quick popup or alert so user knows it worked
//         // alert("Item added to cart!"); 

//         // REMOVED: openCartSidebar();  <-- This line was causing it to open automatically
//     } else {
//         console.error("Product not found");
//     }
// }

// // Buy Now (Direct)
// function buyNow(price) {
//     const product = PRODUCTS.find(p => p.price === price);
//     if (product) {
//         localStorage.setItem("checkoutProduct", JSON.stringify(product));
//         window.location.href = "/bpoHtml/booking.html";
//     }
// }

// // Render Cart Items
// function renderCartItems() {
//     const container = document.getElementById("cartItemsContainer");
//     const totalEl = document.getElementById("cartTotal");

//     // Check if container exists
//     if (!container) return;

//     container.innerHTML = "";
//     let totalPrice = 0;

//     if (cart.length === 0) {
//         container.innerHTML = '<p class="empty-msg" style="text-align:center; padding:20px; color:#888;">Your cart is empty.</p>';
//     } else {
//         cart.forEach((item, idx) => {
//             totalPrice += item.price;
//             container.innerHTML += `
//                 <div class="cart-item">
//                     <img src="${item.image}" alt="${item.name}">
//                     <div class="item-details">
//                         <h4>${item.name}</h4>
//                         <p>${item.size} | ₹${item.price}</p>
//                         <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
//                     </div>
//                 </div>
//             `;
//         });
//     }

//     totalEl.textContent = "₹" + totalPrice;
// }

// // Remove Item
// function removeFromCart(index) {
//     cart.splice(index, 1);
//     localStorage.setItem('myCart', JSON.stringify(cart));
//     updateCartCount();
//     renderCartItems();
// }

// // Toggle Sidebar
// function toggleCart() {
//     const sidebar = document.getElementById("cartSidebar");
//     const overlay = document.getElementById("cartOverlay");

//     if (sidebar.classList.contains("open")) {
//         sidebar.classList.remove("open");
//         overlay.style.display = "none";
//     } else {
//         openCartSidebar();
//     }
// }

// function openCartSidebar() {
//     renderCartItems();
//     document.getElementById("cartSidebar").classList.add("open");
//     document.getElementById("cartOverlay").style.display = "block";
// }

// // Checkout from Cart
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


// // =======================
// // RENDER PRODUCTS
// // =======================
// function renderProducts(list) {
//     const container = document.getElementById("perfumeList");
//     if (!container) return;

//     container.innerHTML = "";

//     list.forEach(product => {
//         container.innerHTML += `
//             <div class="product-card">
//                 <img src="/${product.image}" alt="${product.name}">
//                 <h3>${product.name}</h3>
//                 <p>${product.category} - ${product.type}</p>
//                 <p>₹${product.price}</p>
//                 <p>${product.note}</p>
//                 <p>${product.size}</p>

//                 <div style="display: flex; gap: 10px; padding-top: 10px;">
//                     <button class="buy-btn" style="flex:1; background:#333; opacity:1; transform:none; pointer-events:auto;" 
//                             onclick="addToCart(${product.price})">Add Cart</button>
//                     <button class="buy-btn" style="flex:1; background:goldenrod; color:black; opacity:1; transform:none; pointer-events:auto;" 
//                             onclick="buyNow(${product.price})">Buy Now</button>
//                 </div>
//             </div>
//         `;
//     });
// }

// // =======================
// // INITIALIZATION
// // =======================
// window.onload = function () {
//     renderProducts(PRODUCTS);
//     updateCartCount();

//     // Optional: Auto open cart if items exist on load
//     // if(cart.length > 0) openCartSidebar();
// };


// // =======================
// // FILTER LOGIC
// // =======================
// function filterPerfumes() {
//     const minPrice = parseInt(document.getElementById("minPrice").value);
//     const maxPrice = parseInt(document.getElementById("maxPrice").value);

//     // Update labels
//     document.getElementById("minPriceText").textContent = minPrice;
//     document.getElementById("maxPriceText").textContent = maxPrice;

//     // Get checked boxes
//     const selectedSizes = Array.from(document.querySelectorAll(".sizeCheckbox:checked")).map(cb => cb.value);
//     renderProducts(filtered);
// }

// //=======================
// // FILTER TOGGLE LOGIC
// // ======================
// document.querySelectorAll(".filter-section label").forEach(label => {
//     label.addEventListener("click", () => {
//         const options = label.nextElementSibling;
//         options.style.display = options.style.display === "block" ? "none" : "block";
//     });
// });

// // =======================
// // FILTER FUNCTION
// // =======================
// function filterPerfumes() {
//     const minPrice = parseInt(document.getElementById("minPrice").value) || 0;
//     const maxPrice = parseInt(document.getElementById("maxPrice").value) || Infinity;

//     document.getElementById("minPriceText").textContent = minPrice;
//     document.getElementById("maxPriceText").textContent = maxPrice;

//     // Get selected sizes
//     const selectedSizes = Array.from(document.querySelectorAll(".sizeCheckbox:checked"))
//         .map(cb => cb.value);

//     // Get selected notes
//     const selectedNotes = Array.from(document.querySelectorAll(".noteCheckbox:checked"))
//         .map(cb => cb.value);

//     // Filter products
//     const filtered = PRODUCTS.filter(product => {
//         const matchPrice = product.price >= minPrice && product.price <= maxPrice;
//         const matchSize = selectedSizes.length === 0 || selectedSizes.includes(product.size);
//         const matchNote = selectedNotes.length === 0 || selectedNotes.includes(product.note);
//         return matchPrice && matchSize && matchNote;
//     });

//     renderProducts(filtered);
// }

// // Attach listeners
// document.getElementById("minPrice").addEventListener("input", filterPerfumes);
// document.getElementById("maxPrice").addEventListener("input", filterPerfumes);

// // Size checkboxes
// document.querySelectorAll(".sizeCheckbox").forEach(cb => cb.addEventListener("change", filterPerfumes));

// // Note checkboxes (missing in your code)
// document.querySelectorAll(".noteCheckbox").forEach(cb => cb.addEventListener("change", filterPerfumes));



// // ============================================
// // CLEAR CART FUNCTION (Must be Global)
// // ============================================
// function clearCart() {
//     console.log("Clear button clicked!"); // This helps check if it works in Console

//     // 1. Check if empty
//     if (cart.length === 0) {
//         alert("Your cart is already empty.");
//         return;
//     }

//     // 2. Confirm action
//     if (confirm("Are you sure you want to delete all items?")) {

//         // 3. Wipe the array
//         cart = [];

//         // 4. Wipe Local Storage
//         localStorage.setItem('myCart', JSON.stringify(cart));

//         // 5. Update the Screen
//         updateCartCount(); // Sets badge to 0

//         // Force the container to empty immediately
//         const container = document.getElementById("cartItemsContainer");
//         const totalEl = document.getElementById("cartTotal");

//         container.innerHTML = '<p class="empty-msg" style="text-align:center; padding:20px; color:#888;">Your cart is empty.</p>';
//         totalEl.textContent = "₹0";
//     }
// }
// =========================================================================================================================================================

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


// /*********************************
//  PRODUCT DATA
// **********************************/
// const PRODUCTS = [
//     { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 1150, image: "images/PERFUMES/GIFT PERFUMS/PERFUME1.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 1050, image: "images/PERFUMES/GIFT PERFUMS/PERFUME2.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME3.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME4.jpg" },
//     { name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME5.jpg" },
//     { name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME6.jpg" },
//     { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME7.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME8.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME9.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME10.jpg" },
//     { name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME11.jpg" },
//     { name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME12.jpg" },
//     { name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME13.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME14.jpg" },
//     { name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME15.jpg" },
//     { name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME16.jpg" },
//     { name: "Boss", category: "men", type: "Citrus", note: "wode-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME17.jpg" }
// ];


// /*********************************
//  CART LOGIC
// **********************************/
// let cart = JSON.parse(localStorage.getItem("myCart")) || [];

// function updateCartCount() {
//     document.getElementById("cart-count").textContent = cart.length;
// }

// function addToCart(id) {
//     const product = PRODUCTS.find(p => p.id === id);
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
//  RENDER PRODUCTS
//  (BUTTON CLASSES FIXED)
// **********************************/
// function renderProducts(list) {
//     const container = document.getElementById("perfumeList");
//     container.innerHTML = "";

//     list.forEach(product => {
//         container.innerHTML += `
//             <div class="product-card">
//                 <img src="/${product.image}" alt="${product.name}">
//                 <h3>${product.name}</h3>
//                 <p>${product.category} - ${product.type}</p>
//                 <p>₹${product.price}</p>
//                 <p>${product.size}</p>

//                 <div class="product-buttons">
//                     <!-- ADD CART : DARK BUTTON -->
//                     <button class="add-cart-btn" onclick="addToCart(${product.id})">
//                         Add Cart
//                     </button>

//                     <!-- BUY NOW : YELLOW BUTTON -->
//                     <button class="buy-now-btn" onclick="buyNow(${product.id})">
//                         Buy Now
//                     </button>
//                 </div>
//             </div>
//         `;
//     });
// }

// function buyNow(id) {
//     const product = PRODUCTS.find(p => p.id === id);
//     if (!product) return;

//     localStorage.setItem("checkoutProduct", JSON.stringify(product));
//     window.location.href = "/bpoHtml/booking.html";
// }


// /*********************************
//  INIT
// **********************************/
// window.addEventListener("load", () => {
//     renderProducts(PRODUCTS);
//     updateCartCount();
// });



// =========================================================================================================================================================



/*********************************
 LOGIN POPUP
**********************************/
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
    document.getElementById("signupPopup").style.display = "none";
}

function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

function openSignupPopup() {
    document.getElementById("signupPopup").style.display = "flex";
    document.getElementById("loginPopup").style.display = "none";
}

function closeSignupPopup() {
    document.getElementById("signupPopup").style.display = "none";
}

window.addEventListener("load", () => {
    if (!localStorage.getItem("userLoggedIn")) {
        setTimeout(openLoginPopup, 800);
    }
});

document.getElementById("loginOtpForm").addEventListener("submit", e => {
    e.preventDefault();
    localStorage.setItem("userLoggedIn", "true");
    closeLoginPopup();
});


/*********************************
 PRODUCT DATA (ID FIXED ✅)
**********************************/
const PRODUCTS = [
    { id: 1, name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 1150, image: "images/PERFUMES/GIFT PERFUMS/PERFUME1.jpg" },
    { id: 2, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 1050, image: "images/PERFUMES/GIFT PERFUMS/PERFUME2.jpg" },
    { id: 3, name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME3.jpg" },
    { id: 4, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME4.jpg" },
    { id: 5, name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 999, image: "images/PERFUMES/GIFT PERFUMS/PERFUME5.jpg" },
    { id: 6, name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME6.jpg" },
    { id: 7, name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME7.jpg" },
    { id: 8, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 490, image: "images/PERFUMES/GIFT PERFUMS/PERFUME8.jpg" },
    { id: 9, name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME9.jpg" },
    { id: 10, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 550, image: "images/PERFUMES/GIFT PERFUMS/PERFUME10.jpg" },
    { id: 11, name: "Diro", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME11.jpg" },
    { id: 12, name: "CK", category: "men", type: "Amber", note: "Amber-note", size: "50ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME12.jpg" },
    { id: 13, name: "White Dimonds", category: "men", type: "floral", note: "floral-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME13.jpg" },
    { id: 14, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "20ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME14.jpg" },
    { id: 15, name: "Diro", category: "men", type: "Amber", note: "Amber-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME15.jpg" },
    { id: 16, name: "Ocean Breeze", category: "men", type: "Citrus", note: "citrus-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME16.jpg" },
    { id: 17, name: "Boss", category: "men", type: "Citrus", note: "wode-note", size: "100ml", price: 499, image: "images/PERFUMES/GIFT PERFUMS/PERFUME17.jpg" }
];


/*********************************
 CART LOGIC (FIXED ✅)
**********************************/
let cart = JSON.parse(localStorage.getItem("myCart")) || [];

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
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
 RENDER PRODUCTS
**********************************/
function renderProducts(list) {
    const container = document.getElementById("perfumeList");
    container.innerHTML = "";

    list.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="/${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category} - ${product.type}</p>
                <p>₹${product.price}</p>
                <p>${product.size}</p>

                <div class="product-buttons">
                    <button class="add-cart-btn" onclick="addToCart(${product.id})">
                        Add Cart
                    </button>

                    <button class="buy-now-btn" onclick="buyNow(${product.id})">
                        Buy Now
                    </button>
                </div>
            </div>
        `;
    });
}

function buyNow(id) {
    const product = PRODUCTS.find(p => p.id === id);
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
