let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "border p-4 rounded flex justify-between items-center";

    div.innerHTML = `
      <div>
        <h3 class="font-bold">${item.name}</h3>
        <p>$${item.price}</p>
      </div>
      <button
        class="bg-red-500 text-white px-3 py-1 rounded"
        onclick="removeItem(${index})">
        Remove
      </button>
    `;

    cartItemsContainer.appendChild(div);
  });

  totalPriceEl.textContent = total;
}

// 🔥 Make functions accessible to HTML
window.removeItem = function (index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};

window.clearCart = function () {
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
};

renderCart();
