const ADMIN_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTc2ODMxMTk0MDY1MSwidXNlcm5hbWUiOiJhZG1pbiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2ODMyMDQ1MSwiZXhwIjoxNzY4MzI0MDUxfQ.rAKMhqBhaZXB9HP4JOdLxRWv9yfNSVssDv1Ly0L9JQk";

// FETCH USERS
fetch("http://localhost:3000/api/admin/users", {
  headers: {
    Authorization: `Bearer ${ADMIN_TOKEN}`
  }
})
  .then(res => res.json())
  .then(users => {
    const usersList = document.getElementById("usersList");

    users.forEach(u => {
      const div = document.createElement("div");
      div.className = "bg-white dark:bg-gray-800 p-4 rounded flex justify-between";

      div.innerHTML = `
        <span>${u.username} (${u.role})</span>
        <button class="bg-red-500 text-white px-3 py-1 rounded"
          onclick="deleteUser(${u.id})">
          Delete
        </button>
      `;

      usersList.appendChild(div);
    });
  });

// DELETE USER
window.deleteUser = function (id) {
  fetch(`http://localhost:3000/api/admin/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${ADMIN_TOKEN}`
    }
  }).then(() => location.reload());
};

// FETCH PRODUCTS
fetch("http://localhost:3000/api/products")
  .then(res => res.json())
  .then(products => {
    const productsList = document.getElementById("productsList");

    products.forEach(p => {
      const div = document.createElement("div");
      div.className = "bg-white dark:bg-gray-800 p-4 rounded flex justify-between";

    div.innerHTML = `
  <div class="flex items-center gap-2">
    <span class="font-semibold">${p.name}</span>

    <input
      type="number"
      value="${p.price}"
      min="1"
      class="w-20 border p-1 rounded"
      id="price-${p.id}"
    />

    <button
      class="bg-blue-500 text-white px-2 py-1 rounded"
      onclick="updatePrice(${p.id})">
      Save
    </button>
  </div>

  <button
    class="bg-red-500 text-white px-3 py-1 rounded"
    onclick="deleteProduct(${p.id})">
    Delete
  </button>
`;

      productsList.appendChild(div);
    });
  });

// DELETE PRODUCT
window.deleteProduct = function (id) {
  fetch(`http://localhost:3000/api/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${ADMIN_TOKEN}`
    }
  }).then(() => location.reload());
};
// UPDATE PRODUCT PRICE
router.put("/products/:id", authMiddleware, adminMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const { price } = req.body;

  if (!price || price <= 0) {
    return res.status(400).json({ message: "Invalid price" });
  }

  const products = readJSON("products.json");
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.price = price;
  writeJSON("products.json", products);

  res.json({ message: "Price updated", product });
});
window.updatePrice = function (id) {
  const newPrice = document.getElementById(`price-${id}`).value;

  fetch(`http://localhost:3000/api/admin/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ADMIN_TOKEN}`
    },
    body: JSON.stringify({ price: Number(newPrice) })
  })
    .then(res => res.json())
    .then(() => location.reload());
};
