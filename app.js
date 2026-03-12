// Veriler
const categories = [
  { id: '1', name: 'Başlangıçlar', image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400' },
  { id: '2', name: 'Ana Yemekler', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
  { id: '3', name: 'Burgerler', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: '4', name: 'Pizzalar', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
  { id: '5', name: 'Salatalar', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
  { id: '6', name: 'Tatlılar', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },
  { id: '7', name: 'İçecekler', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },
  { id: '8', name: 'Sıcak İçecekler', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400' },
];

const products = [
  // Başlangıçlar
  { id: '1', name: 'Patates Kızartması', description: 'Çıtır çıtır patates kızartması', price: 45, categoryId: '1', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400' },
  { id: '2', name: 'Soğan Halkası', description: '7 adet soğan halkası', price: 55, categoryId: '1', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400' },
  { id: '3', name: 'Mozzarella Sticks', description: '5 adet mozzarella sticks', price: 65, categoryId: '1', image: 'https://images.unsplash.com/photo-1548340748-6d2b7d5c7c64?w=400' },
  { id: '4', name: 'Chicken Wings', description: '8 adet baharatlı kanat', price: 85, categoryId: '1', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400' },
  
  // Ana Yemekler
  { id: '5', name: 'Izgara Tavuk', description: 'Marine edilmiş ızgara tavuk göğsü', price: 120, categoryId: '2', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400' },
  { id: '6', name: 'Bonfile', description: '200g bonfile, sebzelerle', price: 180, categoryId: '2', image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c4?w=400' },
  { id: '7', name: 'Köfte', description: '5 adet ızgara köfte', price: 110, categoryId: '2', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400' },
  
  // Burgerler
  { id: '8', name: 'Classic Burger', description: '150g dana burger, cheddar, marul, domates', price: 95, categoryId: '3', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: '9', name: 'Cheeseburger', description: '150g dana burger, çift cheddar', price: 105, categoryId: '3', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400' },
  { id: '10', name: 'Chicken Burger', description: 'Çıtır tavuk, coleslaw', price: 85, categoryId: '3', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400' },
  
  // Pizzalar
  { id: '11', name: 'Margarita', description: 'Domates sos, mozzarella, fesleğen', price: 90, categoryId: '4', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
  { id: '12', name: 'Pepperoni', description: 'Domates sos, mozzarella, pepperoni', price: 110, categoryId: '4', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400' },
  { id: '13', name: 'Sucuklu Pizza', description: 'Domates sos, mozzarella, sucuk', price: 115, categoryId: '4', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  
  // Salatalar
  { id: '14', name: 'Sezar Salata', description: 'Marul, kruton, parmesan, sezar sos', price: 75, categoryId: '5', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400' },
  { id: '15', name: 'Akdeniz Salata', description: 'Domates, salatalık, zeytin, peynir', price: 70, categoryId: '5', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400' },
  
  // Tatlılar
  { id: '16', name: 'Cheesecake', description: 'Frambuaz soslu cheesecake', price: 60, categoryId: '6', image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df26?w=400' },
  { id: '17', name: 'Brownie', description: 'Sıcak brownie, vanilya dondurma', price: 55, categoryId: '6', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400' },
  { id: '18', name: 'Sufle', description: 'Çikolatalı sufle', price: 65, categoryId: '6', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400' },
  
  // İçecekler
  { id: '19', name: 'Coca Cola', description: '330ml kutu', price: 25, categoryId: '7', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400' },
  { id: '20', name: 'Fanta', description: '330ml kutu', price: 25, categoryId: '7', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400' },
  { id: '21', name: 'Ayran', description: '300ml', price: 15, categoryId: '7', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400' },
  { id: '22', name: 'Limonata', description: 'Ev yapımı limonata', price: 30, categoryId: '7', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400' },
  
  // Sıcak İçecekler
  { id: '23', name: 'Türk Kahvesi', description: 'Geleneksel Türk kahvesi', price: 30, categoryId: '8', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
  { id: '24', name: 'Çay', description: 'Bardak çay', price: 10, categoryId: '8', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400' },
  { id: '25', name: 'Espresso', description: 'Çift espresso', price: 35, categoryId: '8', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400' },
];

// URL'den parametreleri al
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    category: params.get('category'),
  };
}

// Kategori kartı oluştur
function createCategoryCard(category) {
  return `
    <a href="?category=${category.id}" class="category-card">
      <div class="category-image">
        ${category.image 
          ? `<img src="${category.image}" alt="${category.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\\'category-placeholder\\'>🍽️</span>';">`
          : '<span class="category-placeholder">🍽️</span>'
        }
      </div>
      <div class="category-name">${category.name}</div>
    </a>
  `;
}

// Ürün kartı oluştur
function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">
        ${product.image 
          ? `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\\'product-placeholder\\'>🍽️</span>';">`
          : '<span class="product-placeholder">🍽️</span>'
        }
      </div>
      <div class="product-info">
        <div>
          <div class="product-name">${product.name}</div>
          <div class="product-description">${product.description}</div>
        </div>
        <div class="product-price">${product.price} ₺</div>
      </div>
    </div>
  `;
}

// Google Maps linki (Nissara AVM, Nevşehir)
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Nissara+AVM+Nevşehir';

// Restoran bilgileri HTML'i
const restaurantInfoHTML = `
  <div class="restaurant-details">
    <div class="container">
      <div class="info-card">
        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="info-item info-link">
          <span class="info-icon">📍</span>
          <div class="info-text">
            <span class="info-label">Konum</span>
            <span class="info-value">Nevşehir Merkez, Nissara AVM ↗</span>
          </div>
        </a>
        <div class="info-item">
          <span class="info-icon">🕐</span>
          <div class="info-text">
            <span class="info-label">Çalışma Saatleri</span>
            <span class="info-value">09:00 - 18:00</span>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

// Ana sayfayı göster
function showHome() {
  const main = document.querySelector('.main');
  main.innerHTML = `
    ${restaurantInfoHTML}
    <div class="container">
      <h2 class="page-title">Kategoriler</h2>
      <p class="page-subtitle">Bir kategori seçin ve menüyü görüntüleyin</p>
      <div class="categories-grid" id="categories">
        ${categories.map(createCategoryCard).join('')}
      </div>
    </div>
  `;
  
  // Header'ı güncelle
  document.querySelector('.header-content').innerHTML = `
    <div class="restaurant-logo">🍽️</div>
    <div class="restaurant-info">
      <h1 class="restaurant-name">Lezzet Durağı</h1>
      <span class="restaurant-tagline">QR Menü</span>
    </div>
  `;
}

// Kategori sayfasını göster
function showCategory(categoryId) {
  const category = categories.find(c => c.id === categoryId);
  if (!category) {
    showHome();
    return;
  }
  
  const categoryProducts = products.filter(p => p.categoryId === categoryId);
  const main = document.querySelector('.main');
  
  main.innerHTML = `
    ${restaurantInfoHTML}
    <div class="container">
      <h2 class="page-title">${category.name}</h2>
      <p class="page-subtitle">${categoryProducts.length} ürün bulundu</p>
      <div class="products-list">
        ${categoryProducts.length > 0 
          ? categoryProducts.map(createProductCard).join('')
          : '<div class="empty-state">Bu kategoride ürün bulunmuyor</div>'
        }
      </div>
    </div>
  `;
  
  // Header'ı güncelle - geri butonu ekle
  document.querySelector('.header-content').innerHTML = `
    <button class="header-back" onclick="goHome()">←</button>
    <div class="restaurant-info" style="margin-left: 2rem;">
      <h1 class="restaurant-name">${category.name}</h1>
      <span class="restaurant-tagline">Lezzet Durağı</span>
    </div>
  `;
}

// Ana sayfaya dön
function goHome() {
  window.history.pushState({}, '', window.location.pathname);
  showHome();
}

// Sayfa yüklendiğinde
function init() {
  const params = getUrlParams();
  
  if (params.category) {
    showCategory(params.category);
  } else {
    showHome();
  }
}

// Tarayıcı geri/ileri butonları için
window.addEventListener('popstate', init);

// Başlat
document.addEventListener('DOMContentLoaded', init);
