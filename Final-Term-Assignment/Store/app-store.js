// ---------- DOM ELEMENTS ----------
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const brandSelect = document.getElementById("brand");
const priceRange = document.getElementById("price");
const priceVal = document.getElementById("priceVal");
const sortSelect = document.getElementById("sort");
const clearBtn = document.getElementById("clear");
const logoutBtn = document.getElementById("logout");

// ---------- DARK MODE ----------
const darkToggle = document.getElementById("darkToggle");
const html = document.documentElement;

if (localStorage.getItem("shopverse_theme") === "dark") {
  html.classList.add("dark");
  darkToggle.textContent = "Light";
}

darkToggle.addEventListener("click", () => {
  html.classList.toggle("dark");
  const mode = html.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("shopverse_theme", mode);
  darkToggle.textContent = mode === "dark" ? "Light" : "Dark";
});

// ---------- DATA ----------
let products = [];
let filteredProducts = [];

// ---------- FETCH PRODUCTS ----------
async function fetchProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=60");
    const data = await res.json();
    products = data.products || [];
    filteredProducts = [...products];

    if (products.length === 0) throw new Error("No products found");

    renderProducts(filteredProducts);
    populateFilters(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    productsContainer.innerHTML = `<p class="text-center text-red-500">⚠️ Failed to load products.</p>`;
  }
}

// ---------- RENDER ----------
function renderProducts(items) {
  productsContainer.innerHTML = "";

  if (!items.length) {
    productsContainer.innerHTML =
      `<p class="col-span-full text-center text-gray-500 dark:text-gray-400">No products found.</p>`;
    return;
  }

  items.forEach(p => {
    const card = document.createElement("div");
    card.className =
      "card rounded-xl bg-white dark:bg-gray-900 dark:border-gray-700 shadow-lg overflow-hidden border transition";
    card.innerHTML = `
      <img src="${p.thumbnail}" alt="${p.title}" class="h-48 w-full object-cover">
      <div class="p-4">
        <h3 class="font-semibold text-lg mb-1 text-gray-800 dark:text-white line-clamp-1">${p.title}</h3>
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">${p.description}</p>
        <div class="flex justify-between items-center">
          <span class="text-orange-600 dark:text-orange-400 font-semibold text-lg">$${p.price}</span>
          <span class="text-sm text-gray-500 dark:text-gray-400">${p.category}</span>
        </div>
      </div>`;
    productsContainer.appendChild(card);
  });
}

// ---------- POPULATE FILTERS ----------
function populateFilters(data) {
  const categories = [...new Set(data.map(p => p.category))];
  const brands = [...new Set(data.map(p => p.brand))];

  categorySelect.innerHTML = `<option value="">All</option>`;
  brandSelect.innerHTML = `<option value="">All</option>`;

  categories.forEach(cat => {
    categorySelect.innerHTML += `<option value="${cat}">${cat}</option>`;
  });

  brands.forEach(b => {
    if (b) brandSelect.innerHTML += `<option value="${b}">${b}</option>`;
  });
}

// ---------- FILTERS ----------
function applyFilters() {
  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const brand = brandSelect.value;
  const maxPrice = parseFloat(priceRange.value);
  const sort = sortSelect.value;

  filteredProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search);
    const matchCategory = !category || p.category === category;
    const matchBrand = !brand || p.brand === brand;
    const matchPrice = p.price <= maxPrice;
    return matchSearch && matchCategory && matchBrand && matchPrice;
  });

  if (sort === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);

  renderProducts(filteredProducts);
}

// ---------- EVENT LISTENERS ----------
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
brandSelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
priceRange.addEventListener("input", () => {
  priceVal.textContent = priceRange.value;
  applyFilters();
});
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "";
  brandSelect.value = "";
  priceRange.value = 2000;
  priceVal.textContent = "2000";
  sortSelect.value = "popular";
  filteredProducts = [...products];
  renderProducts(products);
});

// ---------- LOGOUT ----------
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("shopverse_user");
  window.location.href = "../SignIn/index.html";
});

// ---------- INIT ----------
fetchProducts();
