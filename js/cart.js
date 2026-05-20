// LocalStorage State Management for Cart & Wishlist

// Get Cart items
function getCart() {
  const cart = localStorage.getItem("rithik_cart");
  return cart ? JSON.parse(cart) : [];
}

// Save Cart items
function saveCart(cart) {
  localStorage.setItem("rithik_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

// Add Item to Cart
function addToCart(productId, quantity = 1, color = null, size = null) {
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Check if item with same configuration already exists
  const existingIndex = cart.findIndex(item => 
    item.id === productId && 
    item.color === color && 
    item.size === size
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
      quantity: quantity,
      color: color,
      size: size
    });
  }

  saveCart(cart);
  showToast(`${product.name} added to cart!`);
  openCartDrawer();
}

// Remove from Cart
function removeFromCart(index) {
  const cart = getCart();
  if (index > -1 && index < cart.length) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    showToast(`${removedItem.name} removed from cart.`);
  }
}

// Update Cart Quantity
function updateCartQuantity(index, quantity) {
  const cart = getCart();
  if (index > -1 && index < cart.length) {
    if (quantity <= 0) {
      removeFromCart(index);
    } else {
      cart[index].quantity = parseInt(quantity);
      saveCart(cart);
    }
  }
}

// Clear Cart
function clearCart() {
  localStorage.removeItem("rithik_cart");
  updateCartBadge();
  renderCartDrawer();
}

// Get Cart Summary
function getCartSummary() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99; // Free over ₹999
  const total = subtotal + tax + shipping;

  return { subtotal, tax, shipping, total };
}

// Get Wishlist items
function getWishlist() {
  const wishlist = localStorage.getItem("rithik_wishlist");
  return wishlist ? JSON.parse(wishlist) : [];
}

// Save Wishlist
function saveWishlist(wishlist) {
  localStorage.setItem("rithik_wishlist", JSON.stringify(wishlist));
  updateWishlistBadge();
  if (typeof renderWishlistPage === "function") {
    renderWishlistPage(); // If on the wishlist page, refresh it
  }
}

// Toggle Wishlist Item
function toggleWishlist(productId) {
  let wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed from wishlist.`);
  } else {
    wishlist.push(productId);
    showToast(`${product.name} added to wishlist!`);
  }

  saveWishlist(wishlist);
}

// Check if Item is in Wishlist
function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

// Update UI badges
function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = totalItems;
    if (totalItems > 0) {
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  });
}

function updateWishlistBadge() {
  const wishlist = getWishlist();
  document.querySelectorAll(".wishlist-count").forEach(el => {
    el.textContent = wishlist.length;
    if (wishlist.length > 0) {
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  });
}

// Toast Notification
function showToast(message) {
  const container = document.getElementById("toast-container") || createToastContainer();
  const toast = document.createElement("div");
  toast.className = "toast-message bg-charcoal text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 transform translate-y-4 opacity-0 transition-all duration-300 border border-gold/20";
  toast.innerHTML = `
    <span class="w-2 h-2 bg-gold rounded-full animate-ping"></span>
    <span class="text-sm font-medium">${message}</span>
  `;
  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.remove("translate-y-4", "opacity-0");
  }, 10);

  // Remove toast
  setTimeout(() => {
    toast.classList.add("translate-y-4", "opacity-0");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function createToastContainer() {
  const container = document.createElement("div");
  container.id = "toast-container";
  container.className = "fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none";
  document.body.appendChild(container);
  return container;
}

// Global Injector for Cart Drawer UI
function injectCartDrawer() {
  if (document.getElementById("cart-drawer-wrapper")) return;

  const drawerHTML = `
    <!-- Cart Backdrop -->
    <div id="cart-backdrop" class="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[9000] opacity-0 pointer-events-none transition-all duration-300"></div>

    <!-- Slide-out Drawer -->
    <div id="cart-drawer" class="fixed top-0 right-0 h-screen w-full sm:w-[450px] bg-card border-l border-border z-[9500] transform translate-x-full transition-transform duration-300 flex flex-col shadow-2xl">
      <!-- Drawer Header -->
      <div class="px-6 py-5 border-b border-border flex items-center justify-between">
        <h3 class="font-display text-xl font-semibold flex items-center gap-2">
          Shopping Cart 
          <span class="text-xs font-sans font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground cart-count">0</span>
        </h3>
        <button id="close-cart-btn" class="p-2 hover:bg-muted rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <!-- Drawer Body (Items) -->
      <div id="cart-drawer-items" class="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
        <!-- Dynanmic items rendered here -->
      </div>

      <!-- Drawer Footer -->
      <div class="p-6 border-t border-border bg-muted/30">
        <div class="flex flex-col gap-2 mb-6">
          <div class="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span id="cart-drawer-subtotal">₹0</span>
          </div>
          <div class="flex justify-between text-sm text-muted-foreground">
            <span>GST (5%)</span>
            <span id="cart-drawer-tax">₹0</span>
          </div>
          <div class="flex justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span id="cart-drawer-shipping">₹0</span>
          </div>
          <div class="border-t border-dashed border-border my-2"></div>
          <div class="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span id="cart-drawer-total" class="text-gold">₹0</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button id="view-cart-btn" class="w-full py-3 rounded-full border border-border text-center text-sm font-semibold hover:border-gold hover:text-gold transition-all duration-300">
            View Shop
          </button>
          <a href="checkout.html" class="w-full py-3 rounded-full bg-charcoal text-white text-center text-sm font-semibold hover:bg-gold hover:text-charcoal-foreground shadow-soft transition-all duration-300 flex items-center justify-center">
            Checkout
          </a>
        </div>
      </div>
    </div>
  `;

  const wrapper = document.createElement("div");
  wrapper.id = "cart-drawer-wrapper";
  wrapper.innerHTML = drawerHTML;
  document.body.appendChild(wrapper);

  // Bind close events
  document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-backdrop").addEventListener("click", closeCartDrawer);
  document.getElementById("view-cart-btn").addEventListener("click", () => {
    closeCartDrawer();
    window.location.href = "shop.html";
  });

  // Bind any element with global data-toggle="cart"
  document.querySelectorAll('[data-toggle="cart"]').forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });
}

// Drawer Visibility Controllers
function openCartDrawer() {
  injectCartDrawer();
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  
  if (drawer && backdrop) {
    renderCartDrawer();
    drawer.classList.remove("translate-x-full");
    backdrop.classList.remove("pointer-events-none", "opacity-0");
    backdrop.classList.add("opacity-100");
    document.body.style.overflow = "hidden"; // Disable background scrolling
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  
  if (drawer && backdrop) {
    drawer.classList.add("translate-x-full");
    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0", "pointer-events-none");
    document.body.style.overflow = ""; // Restore background scrolling
  }
}

// Render dynamic cart list inside drawer
function renderCartDrawer() {
  injectCartDrawer();
  const container = document.getElementById("cart-drawer-items");
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex-1 flex flex-col items-center justify-center text-center py-12">
        <div class="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        </div>
        <h4 class="font-display text-base font-semibold">Your cart is empty</h4>
        <p class="text-xs text-muted-foreground mt-1 max-w-xs">Looks like you haven't added anything to your cart yet.</p>
        <button onclick="closeCartDrawer(); window.location.href='shop.html'" class="mt-4 text-xs font-semibold px-4 py-2 bg-charcoal text-white rounded-full hover:bg-gold hover:text-charcoal transition-all">Shop products</button>
      </div>
    `;
    updateDrawerPrices(0, 0, 0, 0);
    return;
  }

  container.innerHTML = "";
  cart.forEach((item, index) => {
    const itemHTML = `
      <div class="flex gap-4 py-3 border-b border-border last:border-none animate-fadeIn">
        <!-- Thumbnail -->
        <a href="product.html?slug=${item.slug}" class="w-16 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 border border-border">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
        </a>

        <!-- Details -->
        <div class="flex-1 flex flex-col">
          <div class="flex justify-between items-start">
            <h4 class="text-sm font-semibold line-clamp-1">
              <a href="product.html?slug=${item.slug}" class="hover:text-gold transition-colors">${item.name}</a>
            </h4>
            <button onclick="removeFromCart(${index})" class="text-muted-foreground hover:text-rose-500 transition-colors p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
          
          <div class="flex items-center gap-2 mt-1">
            ${item.color ? `<span class="text-[10px] bg-muted px-2 py-0.5 rounded border text-muted-foreground">Color: ${item.color}</span>` : ""}
            ${item.size ? `<span class="text-[10px] bg-muted px-2 py-0.5 rounded border text-muted-foreground">Size: ${item.size}</span>` : ""}
          </div>

          <div class="flex items-center justify-between mt-auto pt-2">
            <!-- Quantity controls -->
            <div class="flex items-center border border-border rounded-full bg-background overflow-hidden">
              <button onclick="updateCartQuantity(${index}, ${item.quantity - 1})" class="w-6 h-6 flex items-center justify-center hover:bg-muted text-xs font-semibold">-</button>
              <span class="text-xs px-2 select-none">${item.quantity}</span>
              <button onclick="updateCartQuantity(${index}, ${item.quantity + 1})" class="w-6 h-6 flex items-center justify-center hover:bg-muted text-xs font-semibold">+</button>
            </div>
            <!-- Price -->
            <span class="text-sm font-semibold text-gold">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += itemHTML;
  });

  const summary = getCartSummary();
  updateDrawerPrices(summary.subtotal, summary.tax, summary.shipping, summary.total);
}

function updateDrawerPrices(subtotal, tax, shipping, total) {
  document.getElementById("cart-drawer-subtotal").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("cart-drawer-tax").textContent = `₹${tax.toLocaleString("en-IN")}`;
  document.getElementById("cart-drawer-shipping").textContent = shipping === 0 ? "FREE" : `₹${shipping}`;
  document.getElementById("cart-drawer-total").textContent = `₹${total.toLocaleString("en-IN")}`;
}

// Automatically bind drawer and update badges on load
window.addEventListener("DOMContentLoaded", () => {
  injectCartDrawer();
  updateCartBadge();
  updateWishlistBadge();
});
