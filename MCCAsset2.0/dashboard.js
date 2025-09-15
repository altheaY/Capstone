// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Add event listeners
    addEventListeners();
});

function initializeDashboard() {
    // Update stats with animation
    animateStats();
    
    // Load recent activities
    loadRecentActivities();
    
    // Load pending requests
    loadPendingRequests();
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent.replace(',', ''));
        let currentValue = 0;
        const increment = finalValue / 50;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                stat.textContent = finalValue.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(currentValue).toLocaleString();
            }
        }, 30);
    });
}

function loadRecentActivities() {
    // Simulate loading recent activities
    console.log('Loading recent activities...');
}

function loadPendingRequests() {
    // Simulate loading pending requests
    console.log('Loading pending requests...');
}

function addEventListeners() {
    // Review button functionality
    const reviewButtons = document.querySelectorAll('.btn-primary');
    reviewButtons.forEach(btn => {
        if (btn.textContent.includes('Review')) {
            btn.addEventListener('click', function() {
                window.location.href = 'borrow-application.html';
            });
        }
    });
    
    // Assign button functionality
    const assignButtons = document.querySelectorAll('.btn-warning');
    assignButtons.forEach(btn => {
        if (btn.textContent.includes('Assign')) {
            btn.addEventListener('click', function() {
                window.location.href = 'maintenance.html';
            });
        }
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
