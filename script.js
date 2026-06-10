let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (!Array.isArray(cart)) {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
}

function formatMoney(value) {
    if (value >= 1000000) {
        return (value / 1000000) + "M";
    } else if (value >= 1000) {
        return (value / 1000) + "K";
    } else {
        return value;
    }
}

function addToCart(button, name, price) {

    const card = button.closest(".card");
    const image = card.querySelector("img").src;

    cart.push({
        name: name,
        price: price,
        image: image
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    renderCart();
    showToast("Produs adăugat în coș!");
}

function updateCartCount() {
    const counter = document.getElementById("count");

    if (counter) {
        counter.innerText = cart.length;
    }
}

function renderCart() {
    const container = document.getElementById("cart-products");
    const totalBox = document.getElementById("total");

    if (!container || !totalBox) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price || 0;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div style="display:flex;align-items:center;gap:12px;">

                <img 
                    src="${item.image}"
                    alt="${item.name}"
                    style="
                        width:60px;
                        height:60px;
                        object-fit:cover;
                        border-radius:10px;
                    "
                >

                <span>${item.name}</span>
            </div>

            <span>${formatMoney(item.price)}</span>

            <button onclick="removeItem(${index})">
                ❌
            </button>
        `;

        container.appendChild(div);
    });

    totalBox.innerText = `Total: ${formatMoney(total)}`;
}

function removeItem(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    renderCart();
    showToast("Produs eliminat!");
}

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

updateCartCount();
renderCart();