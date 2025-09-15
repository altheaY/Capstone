// Borrowed Assets functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeBorrowedAssets();
    addEventListeners();
});

function initializeBorrowedAssets() {
    // Check for overdue assets and highlight them
    checkOverdueAssets();
    
    // Update status badges
    updateStatusBadges();
}

function checkOverdueAssets() {
    const overdueRows = document.querySelectorAll('.status-overdue');
    overdueRows.forEach(row => {
        const parentRow = row.closest('tr');
        if (parentRow) {
            parentRow.style.backgroundColor = '#ffebee';
        }
    });
}

function updateStatusBadges() {
    const statusBadges = document.querySelectorAll('.status-badge');
    statusBadges.forEach(badge => {
        if (badge.textContent === 'Overdue') {
            badge.style.animation = 'pulse 2s infinite';
        }
    });
}

function addEventListeners() {
    // Mark Returned buttons
    const returnButtons = document.querySelectorAll('.btn-success');
    returnButtons.forEach(btn => {
        if (btn.textContent.includes('Mark Returned')) {
            btn.addEventListener('click', function() {
                markAsReturned(this);
            });
        }
    });
    
    // Extend buttons
    const extendButtons = document.querySelectorAll('.btn-warning');
    extendButtons.forEach(btn => {
        if (btn.textContent.includes('Extend')) {
            btn.addEventListener('click', function() {
                extendBorrowPeriod(this);
            });
        }
    });
    
    // Send Reminder buttons
    const reminderButtons = document.querySelectorAll('.btn-danger');
    reminderButtons.forEach(btn => {
        if (btn.textContent.includes('Send Reminder')) {
            btn.addEventListener('click', function() {
                sendReminder(this);
            });
        }
    });
}

function markAsReturned(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    
    if (confirm(`Mark ${assetName} as returned?`)) {
        // Simulate API call
        setTimeout(() => {
            row.style.opacity = '0.5';
            button.textContent = 'Returned';
            button.disabled = true;
            button.className = 'btn btn-secondary';
            
            showNotification(`${assetName} marked as returned successfully!`, 'success');
        }, 500);
    }
}

function extendBorrowPeriod(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    const currentDueDate = row.cells[4].textContent;
    
    const newDate = prompt(`Extend due date for ${assetName}\nCurrent due date: ${currentDueDate}\nEnter new due date (MM/DD/YYYY):`);
    
    if (newDate && isValidDate(newDate)) {
        // Simulate API call
        setTimeout(() => {
            row.cells[4].textContent = newDate;
            const statusBadge = row.querySelector('.status-badge');
            statusBadge.textContent = 'Extended';
            statusBadge.className = 'status-badge status-borrowed';
            
            showNotification(`Due date extended for ${assetName}`, 'success');
        }, 500);
    }
}

function sendReminder(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    const borrower = row.cells[1].textContent;
    
    if (confirm(`Send overdue reminder to ${borrower} for ${assetName}?`)) {
        // Simulate API call
        setTimeout(() => {
            button.textContent = 'Reminder Sent';
            button.disabled = true;
            button.className = 'btn btn-secondary';
            
            showNotification(`Reminder sent to ${borrower}`, 'success');
        }, 500);
    }
}

function isValidDate(dateString) {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    return regex.test(dateString);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#2e7d32';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#d32f2f';
    } else {
        notification.style.backgroundColor = '#1976d2';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.5; }
        100% { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);
