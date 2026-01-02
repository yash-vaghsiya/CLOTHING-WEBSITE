// JS/booking.js
window.onload = function () {
    // 1. Get the product data passed from the previous page
    const productData = localStorage.getItem("checkoutProduct");

    if (!productData) {
        alert("No product selected!");
        window.location.href = "finalpage.html";
        return;
    }

    const product = JSON.parse(productData);

    // 2. Display the product in the summary section
    const summaryContainer = document.getElementById("productSummary");
    document.getElementById("totalAmount").textContent = "₹" + product.price;

    summaryContainer.innerHTML = `
        <div class="summary-card">
            <img src="/${product.image}" alt="${product.name}">
            <div class="summary-details">
                <h4>${product.name}</h4>
                <p>Size: ${product.size}</p>
                <p>Note: ${product.note}</p>
                <p>Price: ₹${product.price}</p>
            </div>
        </div>
    `;

    // 3. Handle Form Submission
    document.getElementById("bookingForm").addEventListener("submit", function (e) {
        e.preventDefault();

        // Save User Info (Optional, but good for realism)
        const userDetails = {
            name: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            address: document.getElementById("address").value
        };
        localStorage.setItem("checkoutUser", JSON.stringify(userDetails));

        // Go to payment page
        window.location.href = "payment.html";
    });
};
    