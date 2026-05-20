// General App Interactivity, Theme Switcher & Global Layout Injector

// Initialize Theme
function initTheme() {
  const currentTheme = localStorage.getItem("rithik_theme") || "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);
}

// Toggle Theme
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("rithik_theme", newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  if (!toggleBtn) return;
  
  if (theme === "dark") {
    // Show Sun icon
    toggleBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
    `;
  } else {
    // Show Moon icon
    toggleBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    `;
  }
}

// Dynamic Header & Footer Injection (DRY layouts)
function injectLayouts() {
  const header = document.getElementById("global-header");
  const footer = document.getElementById("global-footer");

  // Define active class for current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (header) {
    header.innerHTML = `
      <nav class="glass-nav border-b border-border shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            <!-- Brand Logo -->
            <a href="index.html" class="flex items-center gap-2">
              <span class="font-display text-2xl font-bold tracking-tight text-foreground flex items-center">
                Rithik's <span class="text-gold ml-1.5 font-normal font-sans italic">Mart</span>
              </span>
            </a>

            <!-- Desktop Navigation Links -->
            <div class="hidden md:flex items-center gap-8">
              <a href="index.html" class="text-sm font-medium hover:text-gold transition-colors ${currentPage === "index.html" ? "text-gold font-semibold" : "text-foreground"}">Home</a>
              <a href="shop.html" class="text-sm font-medium hover:text-gold transition-colors ${currentPage === "shop.html" ? "text-gold font-semibold" : "text-foreground"}">Shop Catalog</a>
              <a href="wishlist.html" class="text-sm font-medium hover:text-gold transition-colors ${currentPage === "wishlist.html" ? "text-gold font-semibold" : "text-foreground"}">Wishlist</a>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-4">
              <!-- Search Box -->
              <div class="relative hidden sm:block">
                <input type="text" id="global-search" placeholder="Search product..." class="w-48 lg:w-64 pl-10 pr-4 py-2 text-xs rounded-full border border-border bg-card focus:outline-none focus:border-gold transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <div id="search-suggestions" class="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-lg z-[99] hidden max-h-80 overflow-y-auto"></div>
              </div>

              <!-- Theme Toggle -->
              <button id="theme-toggle-btn" onclick="toggleTheme()" class="p-2.5 rounded-full hover:bg-muted text-foreground transition-colors" aria-label="Toggle Theme">
                <!-- Icon injected dynamically -->
              </button>

              <!-- Profile Dropdown Container -->
              <div id="profile-container" class="relative flex items-center"></div>

              <!-- Wishlist Icon -->
              <a href="wishlist.html" class="relative p-2.5 rounded-full hover:bg-muted text-foreground transition-colors" aria-label="Wishlist">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <span class="wishlist-count absolute -top-1 -right-1 w-5 h-5 bg-gold text-charcoal-foreground text-[10px] font-bold rounded-full flex items-center justify-center hidden shadow-sm">0</span>
              </a>

              <!-- Shopping Cart Icon -->
              <button onclick="openCartDrawer()" class="relative p-2.5 rounded-full hover:bg-muted text-foreground transition-colors" aria-label="Shopping Cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <span class="cart-count absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center hidden shadow-sm">0</span>
              </button>

              <!-- Mobile Menu Toggle -->
              <button id="mobile-menu-btn" class="p-2.5 rounded-full hover:bg-muted text-foreground transition-colors md:hidden" aria-label="Toggle Navigation">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Navigation Menu -->
        <div id="mobile-menu" class="hidden md:hidden border-t border-border bg-card px-4 py-4 flex flex-col gap-3 shadow-inner">
          <!-- Search inside mobile -->
          <div class="relative w-full mb-2">
            <input type="text" id="mobile-search" placeholder="Search product..." class="w-full pl-10 pr-4 py-2 text-xs rounded-full border border-border bg-muted focus:outline-none focus:border-gold">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>
          <a href="index.html" class="text-sm font-medium py-2 border-b border-border/50 hover:text-gold ${currentPage === "index.html" ? "text-gold" : "text-foreground"}">Home</a>
          <a href="shop.html" class="text-sm font-medium py-2 border-b border-border/50 hover:text-gold ${currentPage === "shop.html" ? "text-gold" : "text-foreground"}">Shop Catalog</a>
          <a href="wishlist.html" class="text-sm font-medium py-2 border-b border-border/50 hover:text-gold ${currentPage === "wishlist.html" ? "text-gold" : "text-foreground"}">Wishlist</a>
          <div id="mobile-profile-item" class="border-t border-border/50 pt-2 flex flex-col gap-2"></div>
        </div>
      </nav>
    `;

    // Initialize theme icon in navbar
    const currentTheme = localStorage.getItem("rithik_theme") || "light";
    updateThemeIcon(currentTheme);

    // Bind Mobile toggle
    const mobBtn = document.getElementById("mobile-menu-btn");
    const mobMenu = document.getElementById("mobile-menu");
    if (mobBtn && mobMenu) {
      mobBtn.addEventListener("click", () => {
        mobMenu.classList.toggle("hidden");
      });
    }

    // Bind Desktop search input
    bindSearchInput(document.getElementById("global-search"), document.getElementById("search-suggestions"));
    bindSearchInput(document.getElementById("mobile-search"));

    // Render profile details
    renderProfileMenu();
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="bg-card border-t border-border">
        <div class="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="font-display text-xl font-bold tracking-tight text-foreground">
              Rithik's <span class="text-gold font-normal font-sans italic">Mart</span>
            </h3>
            <p class="text-xs text-muted-foreground mt-4 leading-relaxed max-w-xs">
              Considered goods, beautifully made. A premium, hand-picked collection of luxury, home-kitchen, electronics, beauty, and fashion goods.
            </p>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Quick Links</h4>
            <div class="flex flex-col gap-2.5">
              <a href="index.html" class="text-xs text-muted-foreground hover:text-gold transition-colors">Home</a>
              <a href="shop.html" class="text-xs text-muted-foreground hover:text-gold transition-colors">Shop Catalog</a>
              <a href="wishlist.html" class="text-xs text-muted-foreground hover:text-gold transition-colors">Wishlist</a>
            </div>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Customer Care</h4>
            <div class="flex flex-col gap-2.5">
              <a href="#" class="text-xs text-muted-foreground hover:text-gold transition-colors">Support Center</a>
              <a href="#" class="text-xs text-muted-foreground hover:text-gold transition-colors">Shipping & Returns</a>
              <a href="#" class="text-xs text-muted-foreground hover:text-gold transition-colors">Secure Payments</a>
            </div>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Store Newsletter</h4>
            <p class="text-xs text-muted-foreground mb-4">Subscribe to receive luxury collection launches and exclusive offers.</p>
            <form class="flex gap-2" onsubmit="event.preventDefault(); alert('Thank you for subscribing!'); this.reset();">
              <input type="email" placeholder="Your email..." required class="flex-1 px-4 py-2.5 text-xs rounded-full border border-border bg-muted focus:outline-none focus:border-gold">
              <button type="submit" class="px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-gold hover:text-charcoal transition-all">Subscribe</button>
            </form>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 py-6 border-t border-border sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p class="text-[10px] text-muted-foreground">&copy; 2026 Rithik's Premium Mart. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="text-[10px] text-muted-foreground hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" class="text-[10px] text-muted-foreground hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    `;
  }
}

// Search Functionality binding
function bindSearchInput(inputEl, suggestionsEl = null) {
  if (!inputEl) return;

  // Handle enter key to redirect to shop.html?search=...
  inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const query = inputEl.value.trim();
      if (query) {
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
      }
    }
  });

  if (!suggestionsEl) return;

  // Search input typing suggest popup
  inputEl.addEventListener("input", () => {
    const query = inputEl.value.trim().toLowerCase();
    if (!query) {
      suggestionsEl.classList.add("hidden");
      return;
    }

    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.categoryName.toLowerCase().includes(query)
    ).slice(0, 5);

    if (matches.length === 0) {
      suggestionsEl.innerHTML = `
        <div class="px-4 py-3 text-xs text-muted-foreground text-center">No products found</div>
      `;
    } else {
      suggestionsEl.innerHTML = "";
      matches.forEach(product => {
        const item = document.createElement("a");
        item.href = `product.html?slug=${product.slug}`;
        item.className = "flex items-center gap-3 px-4 py-2.5 hover:bg-muted border-b border-border last:border-none transition-colors";
        item.innerHTML = `
          <img src="${product.image}" class="w-8 h-10 object-cover rounded bg-muted" alt="">
          <div>
            <p class="text-xs font-semibold text-foreground line-clamp-1">${product.name}</p>
            <p class="text-[10px] text-gold mt-0.5">₹${product.price.toLocaleString("en-IN")}</p>
          </div>
        `;
        suggestionsEl.appendChild(item);
      });
    }
    suggestionsEl.classList.remove("hidden");
  });

  // Hide suggestions popup when clicking outside
  document.addEventListener("click", (e) => {
    if (!inputEl.contains(e.target) && !suggestionsEl.contains(e.target)) {
      suggestionsEl.classList.add("hidden");
    }
  });
}

// Render Dynamic user profile menu
function renderProfileMenu() {
  const container = document.getElementById("profile-container");
  const mobileContainer = document.getElementById("mobile-profile-item");
  const authUser = localStorage.getItem("rithik_auth_user");

  if (authUser) {
    const user = JSON.parse(authUser);
    const shortName = user.name ? user.name.split(" ")[0] : "Account";

    // 1. Desktop Profile Menu
    if (container) {
      container.innerHTML = `
        <div class="relative group">
          <button class="flex items-center gap-1.5 p-2 rounded-full hover:bg-muted text-foreground transition-colors" aria-label="User Profile">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span class="text-xs font-semibold hidden lg:inline-block max-w-[80px] truncate">${shortName}</span>
          </button>
          <!-- Dropdown menu -->
          <div class="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-xl shadow-lg py-2 z-[99] hidden group-hover:block hover:block animate-fadeIn">
            <div class="px-4 py-2 border-b border-border/60">
              <p class="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Logged in as</p>
              <p class="text-xs font-bold text-foreground truncate mt-0.5">${user.name || user.email}</p>
            </div>
            <button onclick="handleLogout()" class="w-full text-left px-4 py-2.5 text-xs text-rose-500 hover:bg-muted font-semibold transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              Sign Out
            </button>
          </div>
        </div>
      `;
    }

    // 2. Mobile profile menu item
    if (mobileContainer) {
      mobileContainer.innerHTML = `
        <div class="px-2 py-1.5">
          <p class="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Logged in as</p>
          <p class="text-xs font-bold text-foreground mt-0.5">${user.name || user.email}</p>
        </div>
        <button onclick="handleLogout()" class="text-sm font-semibold text-rose-500 py-2 text-left hover:text-rose-600 transition-colors flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Sign Out
        </button>
      `;
    }
  } else {
    // 1. Desktop Profile Menu (Not Logged In)
    if (container) {
      container.innerHTML = `
        <a href="login.html" class="p-2.5 rounded-full hover:bg-muted text-foreground transition-colors" aria-label="Login Account">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </a>
      `;
    }

    // 2. Mobile Profile Menu Item (Not Logged In)
    if (mobileContainer) {
      mobileContainer.innerHTML = `
        <a href="login.html" class="text-sm font-semibold py-2 text-gold transition-colors flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          Customer Sign In
        </a>
      `;
    }
  }
}

function handleLogout() {
  localStorage.removeItem("rithik_auth_user");
  if (typeof showToast === "function") {
    showToast("Logged out successfully.");
  } else {
    alert("Logged out successfully.");
  }
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

// Global initialization
initTheme();
injectLayouts();
