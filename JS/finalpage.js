document.addEventListener("DOMContentLoaded", () => {

    const order = JSON.parse(localStorage.getItem("orderDetails"));

    if (!order) {
        document.getElementById("noOrderMsg").style.display = "block";
        return;
    }

    document.getElementById("orderId").textContent = order.orderId;
    document.getElementById("productName").textContent = order.productName;
    document.getElementById("productSize").textContent = order.productSize;
    document.getElementById("amount").textContent = order.amount;
    document.getElementById("paymentMethod").textContent = order.paymentMethod;
    document.getElementById("orderDate").textContent = order.orderDate;
    document.getElementById("deliveryDate").textContent = order.deliveryDate;

        if (order.productImage) {
    summaryContainer.innerHTML = `
        <div class="summary-card">
            <img src="/${product.image}" alt="${product.name}">
        </div>
`;
        document.getElementById("productImage").src= order.productImage;
    }

});



// ✅ ONLY USER CLICK REDIRECT
function goHome() {
    window.location.href = "/clothes.html";
}
