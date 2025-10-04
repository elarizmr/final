const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

let cart = JSON.parse(localStorage.getItem("cart")) || []; 


function openCart() {
  cartSidebar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
}
function closeCart() {
  cartSidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
}


function handleAddToCart(name, price, buttonEl) {
  const btnText = buttonEl.querySelector(".btnText");
  const btnLoader = buttonEl.querySelector(".btnLoader");

  btnText.classList.add("hidden");
  btnLoader.classList.remove("hidden");

  setTimeout(() => {
    addToCart(name, price);

    btnLoader.classList.add("hidden");
    btnText.classList.remove("hidden");
  }, 800);
}


function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart();
  renderCart();
  openCart();
}


function increaseQuantity(index) {
  cart[index].quantity++;
  saveCart();
  renderCart();
}


function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}


function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}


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
  let totalQuantity = 0;

  cartItems.innerHTML = cart
    .map((item, index) => {
      total += item.price * item.quantity;
      totalQuantity += item.quantity;
      return `
        <div class="flex justify-between items-center border-b pb-2">
          <div>
            <span class="block font-medium">${item.name}</span>
            <span class="text-gray-500 text-sm">$${item.price} x ${item.quantity}</span>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="decreaseQuantity(${index})" class="px-2 bg-gray-200 rounded">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${index})" class="px-2 bg-gray-200 rounded">+</button>
            <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700">
              <i class="ri-delete-bin-6-line text-lg"></i>
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = totalQuantity;
}


document.addEventListener("DOMContentLoaded", renderCart);
