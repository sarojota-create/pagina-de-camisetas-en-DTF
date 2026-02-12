let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(button) {
  const product = button.closest(".product");
  const name = product.querySelector("h3").innerText;
  const price = parseInt(product.dataset.price);
  const size = product.querySelector("select").value;

  const existing = cart.find(
    item => item.name === name && item.size === size
  );

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, size, qty: 1 });
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    list.innerHTML += `
      <li>
        ${item.name} (${item.size}) x${item.qty}
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="changeQty(${index},-1)">-</button>
        <button onclick="removeItem(${index})">Eliminar</button>
      </li>
    `;
  });

  totalEl.innerText = "Total: $" + total.toLocaleString("es-CO");
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function filterProducts(category) {
  document.querySelectorAll(".product").forEach(product => {
    product.style.display =
      category === "all" || product.dataset.category === category
        ? "block"
        : "none";
  });
}

function openCheckout() {
  if (!cart.length) {
    alert("Tu carrito está vacío");
    return;
  }
  document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
  document.getElementById("checkoutModal").style.display = "none";
}

function sendWhatsApp() {
  let message = "Hola, quiero hacer este pedido:%0A";

  cart.forEach(item => {
    message += `• ${item.name} (${item.size}) x${item.qty}%0A`;
  });

  window.open(
    "https://wa.me/573001234567?text=" + message,
    "_blank"
  );

  closeCheckout();
}

renderCart();


