const products = [
    {id:1,name:'Auriculares Pro X',price:15.000,image:'auriculares.jpg'},
    {id:2,name:'Smartwatch Z',price:999.000,image:'z.jpg'},
    {id:3,name:'Laptop Slim 14"',price:699.000,image:'laptop.jpg'}
];

// Variable para el carrito
let cart = []; // Ahora guardará objetos con cantidad

/**
 * Renderiza los productos en la cuadrícula
 */
function renderProducts(list){
    const grid = document.getElementById('productGrid');
    grid.innerHTML = ''; // Limpiamos la grilla
    list.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <h4>${p.name}</h4>
            <div class="price">$${p.price}</div>
            <button class="btn add" onclick="addToCart(${p.id})">Agregar al carrito</button>
        `;
        grid.appendChild(div);
    });
}

/**
 * Agrega un producto al carrito
 */
function addToCart(id){
    // 1. Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        // Si ya está, solo aumentamos la cantidad
        existingItem.quantity++;
    } else {
        // Si no está, lo buscamos en la lista de productos
        const product = products.find(p => p.id === id);
        if (product) {
            // ...y lo agregamos al carrito con cantidad 1
            cart.push({ ...product, quantity: 1 });
        }
    }
    
    // Actualizamos la vista del carrito
    updateCartDisplay();
}

/**
 * Función para quitar (o reducir) un item del carrito
 */
function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity--;
        
        // Si la cantidad llega a 0, lo eliminamos del array
        if (cart[itemIndex].quantity === 0) {
            cart.splice(itemIndex, 1);
        }
    }
    
    updateCartDisplay();
}

/**
 * Actualiza la visualización del carrito y el total
 */
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount'); // (El contador del nav)
    
    cartItemsContainer.innerHTML = ''; // Limpiamos el carrito visual
    let total = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            totalItems += item.quantity;
            
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <span>${item.name} (x${item.quantity})</span>
                <span>$${itemTotal.toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})" title="Quitar 1">Quitar</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    // Actualizamos los totales
    cartTotalEl.textContent = total.toFixed(2);
    if (cartCountEl) { // Verificamos si el contador existe
        cartCountEl.textContent = totalItems;
    }
}

// --- LÓGICA DEL MODAL Y CHECKOUT ---

// Seleccionamos los elementos del DOM (hacemos esto después de que el DOM cargue)
// Es mejor poner el script al final del <body> o usar 'DOMContentLoaded'
document.addEventListener('DOMContentLoaded', () => {

    const checkoutBtn = document.getElementById('checkoutBtn');
    const modal = document.getElementById('checkoutModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalTotalEl = document.getElementById('modalTotal');
    const modalOverlay = document.querySelector('.modal-overlay');

    // 1. Al hacer clic en "Finalizar Compra"
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
            return; // No hacemos nada si no hay productos
        }
        
        // Calculamos el total (podríamos tomarlo del DOM, pero es más seguro recalcular)
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Mostramos el total en el modal
        modalTotalEl.textContent = total.toFixed(2);
        
        // Mostramos el modal
        modal.style.display = 'flex';
    });

    // 2. Al hacer clic en "Cerrar" en el modal
    closeModalBtn.addEventListener('click', () => {
        // Ocultamos el modal
        modal.style.display = 'none';
        
        // Vaciamos el carrito
        cart = [];
        
        // Actualizamos la vista del carrito (para que muestre "vacío")
        updateCartDisplay();
    });
    
    // 3. (Opcional) Cerrar si se hace clic fuera del contenido del modal
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            closeModalBtn.click(); // Simulamos clic en el botón cerrar
        }
    });

});


// --- CÓDIGO ORIGINAL QUE MANTENEMOS ---

// Renderizado inicial
renderProducts(products);

// Año (si lo usas en el footer)
const yearEl = document.getElementById('year2');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Buscador
const searchInput = document.getElementById('searchInput');
if(searchInput) {
    searchInput.addEventListener('input', function(){
        const q = this.value.toLowerCase();
        renderProducts(products.filter(p => p.name.toLowerCase().includes(q)));
    });
}