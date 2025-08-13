// Main JavaScript file for Military Equipment Comparison website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize UI
    initUI();
    
    // Load data
    loadCountryData();
    loadWeaponData();
    
    // Setup event listeners
    setupEventListeners();
});

function initUI() {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Initialize tooltips
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        // Tooltip implementation would go here
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

function loadCountryData() {
    // Country data is loaded from country-data.js
    if (typeof countryData !== 'undefined') {
        renderCountryCards(countryData);
    }
}

function loadWeaponData() {
    // Weapon data is loaded from weapon-data.js
    if (typeof weaponData !== 'undefined') {
        renderWeaponComparisons();
    }
}

function renderCountryCards(countries) {
    const container = document.querySelector('.country-cards');
    if (!container) return;
    
    container.innerHTML = '';
    
    countries.forEach(country => {
        const card = document.createElement('div');
        card.className = 'country-card neumorphic-card';
        
        const powerPercentage = Math.min(100, Math.max(0, (1 - country.power/0.20) * 100));
        
        card.innerHTML = `
            <div class="country-rank">#${country.rank}</div>
            <div class="country-flag">${country.flag}</div>
            <h3 class="country-name">${country.name}</h3>
            <div class="power-index">
                <span class="label">Power Index:</span>
                <span class="value">${country.power}</span>
                <div class="power-bar">
                    <div class="power-fill" style="width: ${powerPercentage}%"></div>
                </div>
            </div>
            <div class="equipment-overview grid grid-cols-3 gap-2 mt-4">
                <div class="equipment-stat">
                    <div class="stat-icon"><i data-lucide="plane" class="w-4 h-4"></i></div>
                    <div class="stat-value">${country.fighters}</div>
                    <div class="stat-label">Fighters</div>
                </div>
                <div class="equipment-stat">
                    <div class="stat-icon"><i data-lucide="truck" class="w-4 h-4"></i></div>
                    <div class="stat-value">${country.tanks}</div>
                    <div class="stat-label">Tanks</div>
                </div>
                <div class="equipment-stat">
                    <div class="stat-icon"><i data-lucide="anchor" class="w-4 h-4"></i></div>
                    <div class="stat-value">${country.carriers}</div>
                    <div class="stat-label">Carriers</div>
                </div>
            </div>
            <button class="neumorphic-button full-width mt-4" data-country="${country.name.toLowerCase()}">View Details</button>
        `;
        
        container.appendChild(card);
    });
    
    // Re-initialize Lucide icons for dynamically added content
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function renderWeaponComparisons() {
    // This would render the weapon comparison section based on loaded data
    // Implementation would depend on the structure of weaponData
}

function setupEventListeners() {
    // Category tab buttons
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active tab
            document.querySelectorAll('.category-tab').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // Update displayed equipment
            updateEquipmentDisplay(category);
        });
    });
    
    // Modal functionality
    const modal = document.getElementById('equipment-modal');
    if (modal) {
        // Open modal buttons
        document.querySelectorAll('.view-btn, button[data-equipment]').forEach(btn => {
            btn.addEventListener('click', function() {
                const equipmentId = this.getAttribute('data-equipment') || 'default';
                openEquipmentModal(equipmentId);
            });
        });
        
        // Close modal button
        document.querySelector('.modal-close')?.addEventListener('click', function() {
            closeEquipmentModal();
        });
        
        // Close modal when clicking overlay
        document.querySelector('.modal-overlay')?.addEventListener('click', function() {
            closeEquipmentModal();
        });
    }
    
    // Image thumbnails in equipment modal
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const mainImage = document.querySelector('.main-image img');
            if (mainImage) {
                const thumbImg = this.querySelector('img');
                mainImage.src = thumbImg.src;
                mainImage.alt = thumbImg.alt;
                
                // Update active thumbnail
                document.querySelectorAll('.thumbnail').forEach(t => {
                    t.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Prevent zooming
    window.addEventListener("wheel", (e)=> {
        const isPinching = e.ctrlKey;
        if(isPinching) e.preventDefault();
    }, { passive: false });
}

function updateEquipmentDisplay(category) {
    // This would update the equipment display based on selected category
    console.log(`Updating equipment display for category: ${category}`);
    
    // This would be implemented based on the structure of weaponData
}

function openEquipmentModal(equipmentId) {
    const modal = document.getElementById('equipment-modal');
    if (modal) {
        // Update modal content based on equipmentId
        // This would be implemented based on the structure of weaponData
        
        modal.classList.remove('hidden');
    }
}

function closeEquipmentModal() {
    const modal = document.getElementById('equipment-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Additional utility functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function calculateRating(value, max) {
    return Math.min(100, Math.max(0, (value / max) * 100));
}
