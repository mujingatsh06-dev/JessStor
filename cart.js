// --- SYSTEM DE PANIER PARTAGÉ (JESS-SHOP) ---

(function() {
    // 1. CSS PROGRAMMATIQUE DU PANIER COULISSANT
    const css = `
        .cart-drawer-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.6);
            z-index: 9998;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
            backdrop-filter: blur(3px);
        }
        .cart-drawer-overlay.open {
            opacity: 1;
            visibility: visible;
        }
        .cart-drawer {
            position: fixed;
            top: 0;
            right: 0;
            width: 400px;
            max-width: 100%;
            height: 100vh;
            background: white;
            z-index: 9999;
            box-shadow: -8px 0 25px rgba(0, 0, 0, 0.15);
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cart-drawer.open {
            transform: translateX(0);
        }
        .cart-drawer-header {
            padding: 20px;
            border-bottom: 1px solid #f0f0f0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .cart-drawer-header h3 {
            margin: 0;
            font-size: 1.25rem;
            color: #222;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .cart-drawer-header h3 i {
            color: #e31837;
        }
        .close-cart-btn {
            background: none;
            border: none;
            font-size: 1.8rem;
            cursor: pointer;
            color: #888;
            transition: color 0.2s;
            line-height: 1;
        }
        .close-cart-btn:hover {
            color: #e31837;
        }
        .cart-drawer-items {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .cart-empty-message {
            text-align: center;
            color: #888;
            margin-top: 40px;
            font-size: 0.95rem;
        }
        .cart-item {
            display: flex;
            align-items: center;
            background: #fafafa;
            border: 1px solid #f0f0f0;
            padding: 12px;
            border-radius: 10px;
            gap: 12px;
            animation: fadeIn 0.3s ease;
        }
        .cart-item img {
            width: 60px;
            height: 60px;
            object-fit: cover;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
        }
        .cart-item-details {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        .cart-item-title {
            font-weight: bold;
            font-size: 0.95rem;
            color: #333;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 170px;
        }
        .cart-item-price {
            color: #e31837;
            font-weight: bold;
            font-size: 0.9rem;
        }
        .cart-item-qty-control {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 4px;
        }
        .qty-btn {
            background: white;
            border: 1px solid #ddd;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            font-weight: bold;
            font-size: 0.85rem;
            transition: all 0.2s;
            color: #555;
        }
        .qty-btn:hover {
            border-color: #e31837;
            color: #e31837;
            background: #fdf2f4;
        }
        .qty-val {
            font-size: 0.9rem;
            font-weight: 600;
            width: 20px;
            text-align: center;
        }
        .remove-item-btn {
            background: none;
            border: none;
            color: #a0aec0;
            cursor: pointer;
            padding: 5px;
            transition: color 0.2s;
            font-size: 1.05rem;
        }
        .remove-item-btn:hover {
            color: #ef4444;
        }
        .cart-drawer-footer {
            padding: 20px;
            border-top: 1px solid #f0f0f0;
            background: #fafafa;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .cart-total-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 1.1rem;
            font-weight: bold;
            color: #222;
        }
        .cart-total-price {
            color: #e31837;
            font-size: 1.25rem;
        }
        .checkout-btn {
            background: #e31837;
            color: white;
            border: none;
            padding: 14px;
            border-radius: 8px;
            font-weight: bold;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
            width: 100%;
        }
        .checkout-btn:hover {
            background: #c1122a;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(227, 24, 55, 0.2);
        }
        .checkout-btn:disabled {
            background: #cbd5e0;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        /* Badge Pulse Effect */
        @keyframes pulseBadge {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }
        .pulse-animation {
            animation: pulseBadge 0.3s ease;
        }
    `;

    // 2. INJECTION DU STYLE DANS LE HEAD
    const styleEl = document.createElement('style');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    // 3. INJECTION DU TEMPLATE DU TIROIR
    const drawerHtml = `
        <div id="cart-drawer-overlay" class="cart-drawer-overlay"></div>
        <div id="cart-drawer" class="cart-drawer">
            <div class="cart-drawer-header">
                <h3><i class="fas fa-shopping-cart"></i> Mon Panier</h3>
                <button class="close-cart-btn" id="cart-drawer-close">&times;</button>
            </div>
            <div class="cart-drawer-items" id="cart-drawer-items-list">
                <!-- Les articles seront générés ici -->
            </div>
            <div class="cart-drawer-footer">
                <div class="cart-total-row">
                    <span>Sous-total :</span>
                    <span class="cart-total-price" id="cart-drawer-subtotal">0.00 $</span>
                </div>
                <button class="checkout-btn" id="cart-drawer-checkout-btn">
                    <i class="fas fa-shopping-bag"></i> Passer la commande
                </button>
            </div>
        </div>
    `;

    // Fonction d'initialisation du DOM
    function initCartDom() {
        if (document.getElementById('cart-drawer')) return;
        
        const container = document.createElement('div');
        container.innerHTML = drawerHtml;
        document.body.appendChild(container);

        // Liaison des événements de fermeture
        document.getElementById('cart-drawer-close').addEventListener('click', toggleCartDrawer);
        document.getElementById('cart-drawer-overlay').addEventListener('click', toggleCartDrawer);
        
        // Liaison du checkout
        document.getElementById('cart-drawer-checkout-btn').addEventListener('click', processCheckout);

        // Liaison de l'icône de panier dans le header
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            // Remplacer l'icône par un élément cliquable propre si ce n'est pas le cas
            cartIcon.addEventListener('click', function(e) {
                e.preventDefault();
                toggleCartDrawer();
            });
        }
    }

    // 4. LOGIQUE DE DONNÉES DU PANIER
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem('jess_shop_cart')) || [];
        } catch {
            return [];
        }
    }

    function saveCart(cart) {
        try {
            localStorage.setItem('jess_shop_cart', JSON.stringify(cart));
        } catch (e) {
            console.error("Erreur de sauvegarde du panier", e);
        }
        renderCart();
    }

    // Ouvrir / Fermer le tiroir
    function toggleCartDrawer() {
        initCartDom();
        const drawer = document.getElementById('cart-drawer');
        const overlay = document.getElementById('cart-drawer-overlay');
        if (drawer && overlay) {
            drawer.classList.toggle('open');
            overlay.classList.toggle('open');
        }
    }

    // Ajouter un article au panier
    function addToCart(name, price, imageUrl) {
        initCartDom();
        let cart = getCart();
        const cleanPrice = parseFloat(price);
        
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: cleanPrice,
                image: imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=150&q=80',
                quantity: 1
            });
        }
        
        saveCart(cart);
        
        // Ouvrir le panier
        toggleCartDrawer();

        // Animer l'icône de panier
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.classList.remove('pulse-animation');
            // Force reflow
            void badge.offsetWidth;
            badge.classList.add('pulse-animation');
        }

        // Afficher un toast personnalisé si la page prend en charge showToast
        if (window.showToast) {
            window.showToast(`"${name}" ajouté au panier !`);
        } else {
            console.log(`"${name}" ajouté au panier !`);
        }
    }

    // Changer la quantité
    function updateQuantity(name, change) {
        let cart = getCart();
        const item = cart.find(item => item.name === name);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.name !== name);
            }
            saveCart(cart);
        }
    }

    // Retirer un article
    function removeFromCart(name) {
        let cart = getCart();
        cart = cart.filter(item => item.name !== name);
        saveCart(cart);
        
        if (window.showToast) {
            window.showToast(`"${name}" retiré du panier`, 'fa-trash');
        }
    }

    // Rendre le panier dans le DOM
    function renderCart() {
        initCartDom();
        const cart = getCart();
        const itemsList = document.getElementById('cart-drawer-items-list');
        const subtotalEl = document.getElementById('cart-drawer-subtotal');
        const checkoutBtn = document.getElementById('cart-drawer-checkout-btn');
        const badgeCount = document.getElementById('cart-count');

        if (!itemsList) return;

        // Calcul du nombre total d'articles et du total
        let totalItems = 0;
        let subtotal = 0;

        itemsList.innerHTML = '';

        if (cart.length === 0) {
            itemsList.innerHTML = `<div class="cart-empty-message">Votre panier est vide.</div>`;
            checkoutBtn.disabled = true;
        } else {
            checkoutBtn.disabled = false;
            cart.forEach(item => {
                totalItems += item.quantity;
                subtotal += item.price * item.quantity;

                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                
                // Fallback image si nécessaire
                const imgUrl = item.image;
                
                itemEl.innerHTML = `
                    <img src="${imgUrl}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=150&q=80'">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">${item.price.toFixed(2)} $</div>
                        <div class="cart-item-qty-control">
                            <button class="qty-btn dec-qty-btn" data-name="${item.name}">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn inc-qty-btn" data-name="${item.name}">+</button>
                        </div>
                    </div>
                    <button class="remove-item-btn" data-name="${item.name}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;

                // Attacher les écouteurs d'événements
                itemEl.querySelector('.dec-qty-btn').addEventListener('click', () => updateQuantity(item.name, -1));
                itemEl.querySelector('.inc-qty-btn').addEventListener('click', () => updateQuantity(item.name, 1));
                itemEl.querySelector('.remove-item-btn').addEventListener('click', () => removeFromCart(item.name));

                itemsList.appendChild(itemEl);
            });
        }

        // Mettre à jour les totaux textuels
        subtotalEl.innerText = `${subtotal.toFixed(2)} $`;
        
        // Mettre à jour le badge
        if (badgeCount) {
            badgeCount.innerText = totalItems;
        }
    }

    // Effectuer la commande (Checkout)
    function processCheckout() {
        const cart = getCart();
        if (cart.length === 0) return;

        // Récupérer le client actuellement connecté
        const defaultUser = {
            name: "Jessica Dupont",
            email: "jessica.dupont@ecole.fr",
            role: "client"
        };
        const activeUser = JSON.parse(localStorage.getItem('jess_shop_user')) || defaultUser;

        // Créer l'objet commande
        const orderId = "#" + Math.floor(1000 + Math.random() * 9000);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const currentDate = new Date().toLocaleDateString('fr-FR', options);
        
        // Calcul du total
        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        const newOrder = {
            id: orderId,
            date: currentDate,
            total: total,
            status: "En attente",
            customerName: activeUser.name,
            customerEmail: activeUser.email,
            shippingAddress: activeUser.address || "45 Rue des Lilas, Paris, 75011",
            items: cart,
            statusHistory: [
                {
                    status: "En attente",
                    date: new Date().toLocaleDateString('fr-FR', options) + " à " + new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'}),
                    note: "Commande passée par le client. En attente de validation."
                }
            ]
        };

        // Sauvegarder dans la liste des commandes globale
        let orders = [];
        try {
            orders = JSON.parse(localStorage.getItem('jess_shop_orders')) || [];
        } catch {
            orders = [];
        }
        orders.unshift(newOrder); // Placer au début de la liste
        localStorage.setItem('jess_shop_orders', JSON.stringify(orders));

        // Vider le panier
        localStorage.removeItem('jess_shop_cart');
        renderCart();
        toggleCartDrawer();

        // Afficher un message de confirmation et rediriger
        if (window.showToast) {
            window.showToast("Commande validée avec succès ! Redirection...", "fa-shopping-bag");
            setTimeout(() => {
                window.location.href = "profil.html";
            }, 1000);
        } else {
            alert(`Commande ${orderId} validée avec succès !`);
            window.location.href = "profil.html";
        }
    }

    // 5. ENREGISTREMENT DANS L'ESPACE GLOBAL
    window.cart = {
        addItem: addToCart,
        toggle: toggleCartDrawer,
        updateQty: updateQuantity,
        remove: removeFromCart,
        get: getCart,
        render: renderCart
    };

    // 6. INITIALISATION AUTOMATIQUE SUR CHARGEMENT DE LA PAGE
    window.addEventListener('DOMContentLoaded', () => {
        initCartDom();
        renderCart();
    });

})();
