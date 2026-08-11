// ==================== CONFIGURATION DU NUMÉRO WHATSAPP ====================
// Remplace "243000000000" par ton numéro WhatsApp réel (avec indicatif du pays, ex: 243 pour la RDC, 33 pour la France)
const MY_WHATSAPP_NUMBER = "243997111612"; 

// Mise à jour automatique de l'affichage dans le pied de page
document.addEventListener("DOMContentLoaded", () => {
  const footerPhone = document.getElementById("footerPhoneDisplay");
  if (footerPhone) footerPhone.textContent = "+" + MY_WHATSAPP_NUMBER;
});

// ==================== DONNÉES PRODUITS MIRNA KIMBA ====================
const products = [
  {
    id: 1,
    name: "Costume Mariage Royal",
    category: "homme",
    price: 180.00,
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500"
  },
  {
    id: 2,
    name: "Robe Soirée Satin Gold",
    category: "femme",
    price: 120.00,
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500"
  },
  {
    id: 3,
    name: "Chemise de Luxe Homme",
    category: "homme",
    price: 65.00,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
  },
  {
    id: 4,
    name: "Ensemble Tailleur Femme",
    category: "femme",
    price: 145.00,
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500"
  },
  {
    id: 5,
    name: "Sweat Streetwear Kimba",
    category: "homme",
    price: 55.00,
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500"
  },
  {
    id: 6,
    name: "Robe de Gala Élégante",
    category: "femme",
    price: 160.00,
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
  }
];

// Gestion du Panier stocké dans le navigateur (LocalStorage)
let cart = JSON.parse(localStorage.getItem('mirna_kimba_cart')) || [];

// ==================== RENDU DES PRODUITS ====================
function renderProducts(itemsToRender) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = itemsToRender.map(product => `
    <article class="product-card">
      <div class="product-img-wrapper">
        <span class="category-badge">${product.category}</span>
        <img src="${product.img}" alt="${product.name}" class="product-img" loading="lazy">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">${product.price.toFixed(2)} $</div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
          🛍️ Ajouter au Panier
        </button>
      </div>
    </article>
  `).join('');
}

// ==================== FILTRAGE ====================
function filterProducts(category, event) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if (event) event.target.classList.add('active');

  if (category === 'all') {
    renderProducts(products);
  } else {
    renderProducts(products.filter(p => p.category === category));
  }
}

// ==================== GESTION DU PANIER ====================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  toggleCart(true); // Ouvre le panier automatiquement
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) {
      removeFromCart(productId);
      return;
    }
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  localStorage.setItem('mirna_kimba_cart', JSON.stringify(cart));

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCount;
  document.getElementById('summaryCount').textContent = totalCount;

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  document.getElementById('cartTotal').textContent = totalAmount.toFixed(2) + " $";

  const cartContainer = document.getElementById('cartItems');
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart-msg">Votre panier est vide pour le moment.</p>';
  } else {
    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} $</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Supprimer">✕</button>
      </div>
    `).join('');
  }
}

function toggleCart(forceOpen = false) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');

  if (forceOpen) {
    drawer.classList.add('open');
    overlay.classList.add('active');
  } else {
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
  }
}

// ==================== DISCUTER & COMMANDER VIA WHATSAPP ====================
function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide ! Choisissez d'abord des habits.");
    return;
  }

  let message = "👑 *NOUVELLE COMMANDE - MIRNA KIMBA* 👑\n\n";
  message += "Bonjour, je souhaite commander les articles suivants :\n\n";

  cart.forEach(item => {
    message += `• *${item.name}* (x${item.qty}) - ${(item.price * item.qty).toFixed(2)} $\n`;
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  message += `\n💰 *Total Global : ${total.toFixed(2)} $*`;
  message += "\n\n📍 Merci de me confirmer la disponibilité et les modalités de livraison !";

  const encodedUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
}

function openDirectChat() {
  const message = "Bonjour *MIRNA KIMBA*, j'ai une question concernant vos collections.";
  const encodedUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
  updateCartUI();
});