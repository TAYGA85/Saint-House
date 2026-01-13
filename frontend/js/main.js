const productsContainer = document.getElementById("products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cartCount");
const token = localStorage.getItem("token");

if (token) {
  document.getElementById("authButtons").classList.add("hidden");
  document.getElementById("userInfo").classList.remove("hidden");

  const payload = JSON.parse(atob(token.split(".")[1]));
  document.getElementById("usernameDisplay").textContent = payload.username;

  document.getElementById("logoutBtn").onclick = () => {
    localStorage.removeItem("token");
    location.reload();
  };

  if (payload.role === "admin") {
    document.getElementById("adminBtn").classList.remove("hidden");
  }
}

function updateCartCount() {
  cartCount.textContent = cart.length;
}

updateCartCount();

// FETCH PRODUCTS FROM BACKEND
fetch("http://localhost:3000/api/products")
  .then(response => response.json())
  .then(products => {
    productsContainer.innerHTML = "";

    products.forEach(p => {
      const card = document.createElement("div");
      card.className =
        "border rounded p-4 shadow hover:scale-105 hover:shadow-xl transition transform opacity-0 animate-fade bg-white dark:bg-gray-800";

      card.innerHTML = `
  <img src="assets/images/${p.image || 'hoodie-black.jpg'}"
       class="w-full h-48 object-cover rounded mb-3">

  <h3 class="text-xl font-bold">${p.name}</h3>
  <p class="mt-1 text-gray-600 dark:text-gray-300">$${p.price}</p>

  <button
    class="mt-4 w-full bg-gradient-to-r from-black to-gray-800
           hover:from-gray-800 hover:to-black
           text-white py-2 rounded transition"
    onclick='addToCart(${JSON.stringify(p)})'>
<span data-i18n="addToCart">Add to cart</span>
  </button>
`;


      productsContainer.appendChild(card);
    });
  })
  .catch(err => {
    console.error("Error fetching products:", err);
  });


// SLIDER
const slider = document.getElementById("slider");
let slideIndex = 0;

setInterval(() => {
  slideIndex = (slideIndex + 1) % 3;
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
}, 3000);
function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}
