// Aether Finance - Components Loader

document.addEventListener('DOMContentLoaded', function() {
    // Load Navigation Component
    loadNavigation();
    
    // Load Overview Component
    loadOverview();
    
    // Load Modals Component
    loadModals();
});

function loadNavigation() {
    const navigationContainer = document.getElementById('navigation-container');
    if (navigationContainer) {
        fetch('components/navigation.html')
            .then(response => response.text())
            .then(html => {
                navigationContainer.innerHTML = html;
            })
            .catch(error => console.error('Error loading navigation:', error));
    }
}

function loadOverview() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        fetch('components/overview.html')
            .then(response => response.text())
            .then(html => {
                mainContent.innerHTML = html;
            })
            .catch(error => console.error('Error loading overview:', error));
    }
}

function loadModals() {
    const modalsContainer = document.getElementById('modals-container');
    if (modalsContainer) {
        fetch('components/modals.html')
            .then(response => response.text())
            .then(html => {
                modalsContainer.innerHTML = html;
            })
            .catch(error => console.error('Error loading modals:', error));
    }
}
