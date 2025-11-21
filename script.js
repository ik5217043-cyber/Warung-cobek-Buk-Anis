let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    const list = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    list.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.innerText = `${item.name} - Rp ${item.price}`;
        list.appendChild(li);
    });

    totalPrice.innerText = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let message = "Halo Warung Cobek, saya ingin memesan:%0A";
    cart.forEach(item => {
        message += `- ${item.name} : Rp ${item.price}%0A`;
    });
    message += `%0ATotal: Rp ${total}%0A`;
    message += "%0AAlamat saya: __________________";

    // nomor WA utama
    const wa = "628881907963";

    window.open(`https://wa.me/${wa}?text=${message}`, "_blank");

    cart = [];
    total = 0;
    updateCart();
}
