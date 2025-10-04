const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");


let cart = JSON.parse(localStorage.getItem("cart")) || [];


function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="text-gray-500">No products in the cart.</p>`;
    cartTotal.textContent = "$0.00";
    cartCount.textContent = "0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart
    .map((item, index) => {
      total += item.price;
      return `
        <div class="flex justify-between items-center border-b pb-2">
          <div>
            <span class="block font-medium">${item.name}</span>
            <span class="text-gray-500 text-sm">$${item.price}</span>
          </div>
          <button onclick="removeFromCart(${index})" 
                  class="text-red-500 hover:text-red-700">
            <i class="ri-delete-bin-6-line text-lg"></i>
          </button>
        </div>
      `;
    })
    .join("");

  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = cart.length;
}


function addToCart(name, price) {
  cart.push({ name, price });
  saveCart();      
  renderCart();
  openCart();
}


function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();     
  renderCart();
}


function openCart() {
  cartSidebar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
}
function closeCart() {
  cartSidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
}


document.addEventListener("DOMContentLoaded", () => {
  renderCart();  
  loadProducts();
});

const API_URL = "http://localhost:1337/api/products?populate=*";


async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    const products = data.data;
    const container = document.getElementById("productGrid");

    container.innerHTML = products.map(item => {
      const p = item.attributes;
      const imageUrl = p.image?.data?.attributes?.url 
        ? `http://localhost:1337${p.image.data.attributes.url}`
        : "https://via.placeholder.com/150";

      
      let stars = "";
      for (let i = 0; i < 5; i++) {
        stars += `<i class="ri-star-fill ${i < p.rating ? "text-yellow-400" : "text-gray-300"}"></i>`;
      }

      return `
        <div class="relative bg-white border rounded-2xl shadow-sm overflow-hidden p-4 flex flex-col items-center text-center group">
          <div class="relative w-full flex justify-center">
            <img src="${imageUrl}" alt="${p.title}" class="w-40 h-40 object-contain">
            <div class="absolute left-1/2 -translate-x-1/2 bottom-[-60px] opacity-0 group-hover:bottom-3 group-hover:opacity-100 transition-all duration-300">
              <button class="flex items-center gap-2 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-900 transition">
                <i class="ri-eye-line"></i> Quick shop
              </button>
            </div>
          </div>
          <h3 class="mt-16 font-medium text-gray-800">${p.title}</h3>
          <p class="text-sm text-gray-500">${p.brand}</p>
          <div class="flex justify-center my-2">${stars}</div>
          <p class="text-lg font-semibold text-gray-800">$${p.price}</p>
          <button onclick="addToCart('${p.title}', ${p.price})" 
                  class="mt-3 bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
            Add to cart
          </button>
        </div>
      `;
    }).join("");

  } catch (err) {
    console.error("Məhsulları yükləmək alınmadı:", err);
  }
}
