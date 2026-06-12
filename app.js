/* ============================
   CHINELLATO CONSTRUCCIONES — JS Logic
   ============================ */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- Stock Data ---
    const stockItems = [
        {
            id: 1,
            name: 'Chapa Acanalada Cincalum C25',
            category: 'chapas',
            description: 'Chapa acanalada de acero revestido. Espesor Calibre 25. Ancho útil 1 metro.',
            status: 'instock',
            statusText: 'Stock Alto',
            icon: 'fa-solid fa-layer-group'
        },
        {
            id: 2,
            name: 'Chapa Trapezoidal Color T101',
            category: 'chapas',
            description: 'Chapa prepintada negra/roja/verde. Perfil trapezoidal. Ideal techos residenciales.',
            status: 'instock',
            statusText: 'Stock Disponible',
            icon: 'fa-solid fa-layer-group'
        },
        {
            id: 3,
            name: 'Perfil C Galvanizado 100x50x15x2',
            category: 'perfiles',
            description: 'Perfil estructural tipo C. Largo estándar 6 metros. Alta resistencia.',
            status: 'low',
            statusText: 'Poco Stock',
            icon: 'fa-solid fa-ruler-combined'
        },
        {
            id: 4,
            name: 'Perfil C Negro 120x50x15x2',
            category: 'perfiles',
            description: 'Perfil estructural de chapa negra. Ideal para soldadura de pórticos.',
            status: 'instock',
            statusText: 'Stock Alto',
            icon: 'fa-solid fa-ruler-combined'
        },
        {
            id: 5,
            name: 'Tubo Estructural 40x40x1.6',
            category: 'tubos',
            description: 'Caño cuadrado de acero. Tira de 6 metros.',
            status: 'instock',
            statusText: 'Stock Disponible',
            icon: 'fa-solid fa-square'
        },
        {
            id: 6,
            name: 'Aislante Térmico Doble Aluminio 10mm',
            category: 'aislantes',
            description: 'Rollo de 1x20 metros. Espuma de polietileno con foil de aluminio doble cara.',
            status: 'instock',
            statusText: 'Stock Disponible',
            icon: 'fa-solid fa-temperature-arrow-down'
        }
    ];

    // --- Render Stock Items ---
    const stockGrid = document.getElementById('stock-grid');
    
    function renderStock(filter) {
        stockGrid.innerHTML = '';
        
        const filteredItems = filter === 'all' 
            ? stockItems 
            : stockItems.filter(item => item.category === filter);
            
        filteredItems.forEach(item => {
            const statusClass = item.status === 'instock' ? 'status-instock' : 'status-low';
            
            const itemHTML = `
                <div class="stock-item">
                    <div class="stock-img-placeholder">
                        <i class="${item.icon}"></i>
                    </div>
                    <div class="stock-info">
                        <span class="stock-status ${statusClass}">${item.statusText}</span>
                        <h4>${item.name}</h4>
                        <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 1rem;">${item.description}</p>
                        
                        <div class="stock-action">
                            <span style="font-weight: 500; font-family: 'Oswald', sans-serif;">Consultar precio</span>
                            <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem;" onclick="prefillOrder('${item.name}')">Pedir</button>
                        </div>
                    </div>
                </div>
            `;
            stockGrid.innerHTML += itemHTML;
        });
    }

    // Initial render
    renderStock('all');

    // --- Stock Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            // Filter grid
            const filterValue = e.target.getAttribute('data-filter');
            renderStock(filterValue);
        });
    });

    // --- Order Form Handling to WhatsApp ---
    const form = document.getElementById('quote-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const type = document.getElementById('type');
        const typeText = type.options[type.selectedIndex].text;
        const details = document.getElementById('details').value;
        
        let msg = `Hola Chinellato Construcciones, mi nombre es *${name}*.\n`;
        msg += `Me contacto para: *${typeText}*.\n\n`;
        
        if (details.trim() !== '') {
            msg += `*Detalles:*\n${details}\n\n`;
        }
        
        msg += `Mi teléfono es: ${phone}\nEspero su respuesta, gracias!`;
        
        // Reemplazar con el número real de la empresa
        const whatsappNumber = "5493466000000"; // Placeholder
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
        
        window.open(whatsappURL, '_blank');
    });

});

// Function to handle "Pedir" button from stock items
function prefillOrder(itemName) {
    document.getElementById('type').value = 'materiales';
    
    const detailsField = document.getElementById('details');
    const currentVal = detailsField.value;
    
    if (currentVal.trim() === '') {
        detailsField.value = `Quiero pedir cotización y disponibilidad por: ${itemName}`;
    } else {
        detailsField.value = `${currentVal}\nTambién por: ${itemName}`;
    }
    
    // Scroll to form
    document.getElementById('pedido').scrollIntoView({ behavior: 'smooth' });
}
