// // JS/payment.js

// window.onload = function() {
//     // Set total price from localStorage
//     const productData = JSON.parse(localStorage.getItem("checkoutProduct"));
//     if(productData) {
//         document.getElementById("payAmount").textContent = "₹" + productData.price;
//     }
// }

// // Tab Switching Logic
// function switchTab(tabId) {
//     // 1. Hide all contents
//     document.querySelectorAll('.tab-content').forEach(content => {
//         content.classList.remove('active-tab');
//     });

//     // 2. Remove active class from all sidebar buttons
//     document.querySelectorAll('.method').forEach(method => {
//         method.classList.remove('active');
//     });

//     // 3. Show clicked content
//     document.getElementById(tabId).classList.add('active-tab');
    
//     // 4. Highlight clicked button (using event.currentTarget would be cleaner, but simple approach below)
//     const methods = document.querySelectorAll('.method');
//     if(tabId === 'card') methods[0].classList.add('active');
//     if(tabId === 'qr') methods[1].classList.add('active');
//     if(tabId === 'netbanking') methods[2].classList.add('active');
//     if(tabId === 'cod') methods[3].classList.add('active');
// }

// // Payment Processing Simulation
// function processPayment() {
//     // 1. Show Loader
//     const loader = document.getElementById("loader");
//     loader.style.display = "flex";

//     // 2. Wait 3 seconds to simulate bank processing
//     setTimeout(() => {
//         loader.innerHTML = `
//             <div style="text-align:center;">
//                 <h1 style="color: #4CAF50; font-size:50px;">✔</h1>
//                 <h2>Payment Successful!</h2>
//                 <p>Redirecting to Home...</p>
//             </div>
//         `;
        
//         // 3. Redirect after success message
//         setTimeout(() => {
//             // Clear checkout data
//             localStorage.removeItem("checkoutProduct");
            
//             // Redirect to main page (ensure filename matches your main HTML file)
//             window.location.href = "perfumemen.html"; 
//         }, 2000);

//     }, 3000);
// }





// // // JS/payment.js

// // window.onload = function() {
// //     // 1. Get product data from Local Storage
// //     const productData = JSON.parse(localStorage.getItem("checkoutProduct"));
    
// //     if(productData) {
// //         const amount = productData.price;

// //         // Update the "Total to Pay" in the header
// //         document.getElementById("payAmount").textContent = "₹" + amount;

// //         // ============================================
// //         // DYNAMIC QR CODE GENERATION LOGIC
// //         // ============================================
        
// //         // This is your Business UPI ID (Replace 'yashcorporation@upi' with your real UPI ID)
// //         const upiID = "yashcorporation@upi"; 
// //         const payeeName = "Trends_Fashion";

// //         // Create the UPI String: upi://pay?pa=ID&pn=NAME&am=AMOUNT&cu=INR
// //         const upiString = `upi://pay?pa=${upiID}&pn=${payeeName}&am=${amount}&cu=INR`;

// //         // Generate the QR Code Image using a free API (goqr.me or qrserver)
// //         // const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;
// //         const qrApiUrl = `https://image2url.com/r2/bucket1/images/1766551574472-0e9f1683-6e3d-48b6-bfab-511f7319f8d6.jpg=${encodeURIComponent(upiString)}`;

// //         // Set the image source
// //         document.getElementById("qrImage").src = qrApiUrl;
        
// //         // Show text below QR
// //         document.getElementById("qrAmountText").textContent = `Paying: ₹${amount}`;
// //     } else {
// //         // If no product found, send back to home
// //         alert("No payment details found.");
// //         window.location.href = "perfumemen.html";
// //     }
// // }

// // // ... Keep the rest of your switchTab and processPayment functions below ...



// window.onload = function () {
//     const productData = JSON.parse(localStorage.getItem("checkoutProduct"));

//     if (productData) {
//         const amount = productData.price;

//         document.getElementById("payAmount").textContent = "₹" + amount;

//         // ================================
//         // QR CODE GENERATION
//         // ================================

//         const upiID = "yashvaghasiya2006@okicici"; // UPDATED LINE
//         const payeeName = "Trends Fashion";

//         const upiString = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR`;

//         const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;

//         document.getElementById("qrImage").src = qrApiUrl;
//         document.getElementById("qrAmountText").textContent = `Paying: ₹${amount}`;
//     } else {
//         alert("No payment details found.");
//         window.location.href = "perfumemen.html";
//     }
// };



// ============================================================================================================================


// // ================================
// // PAYMENT.JS – FINAL VERSION
// // ================================

// window.onload = function () {
//     const productData = JSON.parse(localStorage.getItem("checkoutProduct"));

//     if (!productData) {
//         // alert("No payment details found.");
//         // window.location.href = "perfumemen.html";

//         // CREATE ORDER DATA
// const orderData = {
//     orderId: "TRD" + Math.floor(100000 + Math.random() * 900000),
//     product: productData,
//     amount: productData.price,
//     paymentMethod: "Online Payment",
//     status: "Confirmed",
//     orderDate: new Date().toLocaleString(),
//     deliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toDateString()
// };

// // SAVE ORDER
// localStorage.setItem("orderDetails", JSON.stringify(orderData));

// // REDIRECT TO TRACKING PAGE
// window.location.href = "finalpage.html";

//         return;
//     }

//     const amount = productData.price;
//     document.getElementById("payAmount").textContent = "₹" + amount;

//     // ================================
//     // QR CODE GENERATION (UPI)
//     // ================================
//     const upiID = "yashvaghasiya2006@okicici";
//     const payeeName = "Trends Fashion";

//     const upiString = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(
//         payeeName
//     )}&am=${amount}&cu=INR`;

//     const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
//         upiString
//     )}`;

//     document.getElementById("qrImage").src = qrApiUrl;
//     document.getElementById("qrAmountText").textContent = `Paying: ₹${amount}`;
// };

// // ================================
// // TAB SWITCHING
// // ================================
// function switchTab(tabId) {
//     document.querySelectorAll(".tab-content").forEach(tab => {
//         tab.classList.remove("active-tab");
//     });

//     document.querySelectorAll(".method").forEach(btn => {
//         btn.classList.remove("active");
//     });

//     document.getElementById(tabId).classList.add("active-tab");

//     if (tabId === "card") document.getElementById("cardBtn").classList.add("active");
//     if (tabId === "qr") document.getElementById("qrBtn").classList.add("active");
//     if (tabId === "netbanking") document.getElementById("netBtn").classList.add("active");
//     if (tabId === "cod") document.getElementById("codBtn").classList.add("active");
// }

// // ================================
// // CARD PAYMENT VALIDATION
// // ================================
// function validateCardPayment() {
//     const cardNumber = document.getElementById("cardNumber").value.trim();
//     const cardName = document.getElementById("cardName").value.trim();
//     const expiry = document.getElementById("expiry").value.trim();
//     const cvv = document.getElementById("cvv").value.trim();

//     if (!/^\d{16}$/.test(cardNumber)) {
//         alert("Invalid Card Number");
//         return;
//     }

//     if (cardName.length < 3) {
//         alert("Enter Card Holder Name");
//         return;
//     }

//     if (!/^\d{2}\/\d{2}$/.test(expiry)) {
//         alert("Invalid Expiry Date (MM/YY)");
//         return;
//     }

//     if (!/^\d{3}$/.test(cvv)) {
//         alert("Invalid CVV");
//         return;
//     }

//     processPayment();
// }

// // ================================
// // NET BANKING VALIDATION
// // ================================
// function validateNetBanking() {
//     const bank = document.getElementById("bankName").value;
//     const userId = document.getElementById("bankUser").value.trim();
//     const password = document.getElementById("bankPass").value.trim();

//     if (bank === "") {
//         alert("Please select a bank");
//         return;
//     }

//     if (userId.length < 4) {
//         alert("Invalid User ID");
//         return;
//     }

//     if (password.length < 6) {
//         alert("Invalid Password");
//         return;
//     }

//     processPayment();
// }

// // ================================
// // CASH ON DELIVERY
// // ================================
// function confirmCOD() {
//     if (confirm("Confirm Cash on Delivery order?")) {
//         processPayment();
//     }
// }

// // ================================
// // QR PAYMENT (NO MANUAL CONFIRM)
// // ================================
// function qrPaymentInfo() {
//     alert(
//         "Scan the QR code and complete payment.\n" +
//         "Your order will be verified and confirmed by admin."
//     );
// }

// // ================================
// // FINAL PAYMENT PROCESS
// // ================================
// function processPayment() {
//     const loader = document.getElementById("loader");
//     loader.style.display = "flex";

//     setTimeout(() => {
//         loader.innerHTML = `
//             <div style="text-align:center;">
//                 <h1 style="color:#4CAF50;font-size:50px;">✔</h1>
//                 <h2>Order Confirmed</h2>
//                 <p>Thank you for your purchase</p>
//             </div>
//         `;

//         setTimeout(() => {
//             localStorage.removeItem("checkoutProduct");
//            window.location.href = "finalpage.html";
//         }, 2000);
//     }, 2500);
// }





// // ==================================
// // RENDER CART ITEMS WITH OFFER LOGIC
// // ==================================

// function renderCartItems() {
//     const container = document.getElementById("cartItemsContainer");
//     const totalEl = document.getElementById("cartTotal");

//     if (!container) return;

//     container.innerHTML = "";
//     let subtotal = 0;
//     let count699 = 0;

//     if (cart.length === 0) {
//         container.innerHTML = '<p class="empty-msg" style="text-align:center; padding:20px; color:#888;">Your cart is empty.</p>';
//         totalEl.textContent = "₹0";
//     } else {
//         cart.forEach((item, idx) => {
//             subtotal += item.price;
//             if (item.price === 699) count699++;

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

//         // OFFER LOGIC: ₹300 off for every COMPLETE pair (2, 4, 6...)
//         // If count is 3, Math.floor(3/2) = 1. Only 1 discount of 300 is applied.
//         let setsOfTwo = Math.floor(count699 / 2);
//         let discount = setsOfTwo * 399;
//         let finalTotal = subtotal - discount;

//         // Message logic for the "3rd" perfume (Odd numbers)
//         if (count699 % 2 !== 0) {
//             container.innerHTML += `
//                 <div style="margin-top:10px; padding:10px; background:#e8f4fd; border-radius:5px; font-size:12px; color:#0056b3; border: 1px dashed #0056b3;">
//                     💡 <strong>Tip:</strong> Add 1 more ₹699 perfume to get ₹300 OFF on the next pair!
//                 </div>
//             `;
//         }

//         // Show applied discount
//         if (discount > 0) {
//             container.innerHTML += `
//                 <div style="margin-top:10px; padding:10px; background:#fff3cd; border-radius:5px; font-size:13px; color:#856404;">
//                     ✅ Combo Applied: ₹300 off on ${setsOfTwo} pair(s).
//                 </div>
//             `;
//         }

//         totalEl.textContent = "₹" + finalTotal;
//     }
// }


// ============================================================================================================================




// ================================
// PAYMENT.JS – FINAL STABLE VERSION
// ================================

window.onload = function () {
    const productData = JSON.parse(localStorage.getItem("checkoutProduct"));

    if (!productData) {
        alert("No payment details found.");
        return;
    }

    const amount = productData.price;
    document.getElementById("payAmount").textContent = "₹" + amount;

    // ================================
    // QR CODE GENERATION
    // ================================
    const upiID = "yashvaghasiya2006@okicici";
    const payeeName = "Trends Fashion";

    const upiString = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(
        payeeName
    )}&am=${amount}&cu=INR`;

    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
        upiString
    )}`;

    document.getElementById("qrImage").src = qrApiUrl;
    document.getElementById("qrAmountText").textContent = `Paying: ₹${amount}`;
};

// ================================
// TAB SWITCHING
// ================================
function switchTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active-tab");
    });

    document.querySelectorAll(".method").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active-tab");
    event.currentTarget.classList.add("active");
}

// ================================
// FINAL PAYMENT PROCESS
// ================================
function processPayment() {
    const loader = document.getElementById("loader");
    loader.style.display = "flex";

    const productData = JSON.parse(localStorage.getItem("checkoutProduct"));

    if (!productData) {
        alert("Product data missing!");
        loader.style.display = "none";
        return;
    }

    setTimeout(() => {
        loader.innerHTML = `
            <div style="text-align:center;">
                <h1 style="color:#4CAF50;font-size:50px;">✔</h1>
                <h2>Order Confirmed</h2>
                <p>Redirecting to Order Tracking...</p>
            </div>
        `;

        // ================================
        // CREATE ORDER DETAILS
        // ================================
        const orderDetails = {
            orderId: "TRD" + Math.floor(100000 + Math.random() * 900000),
            productName: productData.name,
            productSize: productData.size,
            productImage: productData.image,
            amount: productData.price,
            paymentMethod: "Online Payment",
            orderDate: new Date().toLocaleString(),
            deliveryDate: new Date(
                Date.now() + 5 * 24 * 60 * 60 * 1000
            ).toDateString(),
            status: "Order Confirmed"
        };

        // SAVE ORDER (IMPORTANT)
        localStorage.setItem("orderDetails", JSON.stringify(orderDetails));
        console.log(JSON.stringify(orderDetails));
        

        // REDIRECT TO TRACKING PAGE
        setTimeout(() => {
            window.location.href = "finalpage.html";
        }, 800);

    }, 2500);
}
