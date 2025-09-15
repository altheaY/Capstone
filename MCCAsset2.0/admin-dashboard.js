// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    initializeSearch();
    initializeFilters();
    initializeButtons();
});

// Dashboard Navigation
function initializeDashboard() {
    const menuItems = document.querySelectorAll('.menu-item');
    const contentSections = document.querySelectorAll('.content-section');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Handle navigation to transaction history page
            if (targetSection === 'transaction-history') {
                window.location.href = 'transaction-history.html';
                return;
            }
            
            // Remove active class from all menu items and sections
            menuItems.forEach(menu => menu.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked menu item and corresponding section
            this.classList.add('active');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterTable(searchTerm);
        });
    }
}

// Filter Functionality
function initializeFilters() {
    const departmentFilter = document.getElementById('departmentFilter');
    const statusFilter = document.getElementById('statusFilter');

    if (departmentFilter) {
        departmentFilter.addEventListener('change', function() {
            applyFilters();
        });
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            applyFilters();
        });
    }
}

// Button Event Handlers
function initializeButtons() {
    // View buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-view')) {
            handleViewAsset(e.target);
        }
        
        if (e.target.classList.contains('btn-edit')) {
            handleEditAsset(e.target);
        }
        
        if (e.target.classList.contains('btn-delete')) {
            handleDeleteAsset(e.target);
        }
        
        // Borrow request actions
        if (e.target.textContent === 'Approve') {
            handleApproveRequest(e.target);
        }
        
        if (e.target.textContent === 'Reject') {
            handleRejectRequest(e.target);
        }
        
        // Borrowed asset actions
        if (e.target.textContent === 'Mark Returned') {
            handleMarkReturned(e.target);
        }
        
        if (e.target.textContent === 'Send Reminder') {
            handleSendReminder(e.target);
        }
        
        // Maintenance actions
        if (e.target.textContent === 'Mark Complete') {
            handleMarkComplete(e.target);
        }
        
        // Report generation
        if (e.target.textContent === 'Generate Report') {
            handleGenerateReport(e.target);
        }
        
        // Logout
        if (e.target.classList.contains('logout-btn') || e.target.closest('.logout-btn')) {
            handleLogout();
        }
    });
}

// Table Filtering
function filterTable(searchTerm) {
    const tables = document.querySelectorAll('.assets-table tbody tr');
    
    tables.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function applyFilters() {
    const departmentFilter = document.getElementById('departmentFilter');
    const statusFilter = document.getElementById('statusFilter');
    const searchInput = document.getElementById('searchInput');
    
    const departmentValue = departmentFilter ? departmentFilter.value.toLowerCase() : '';
    const statusValue = statusFilter ? statusFilter.value.toLowerCase() : '';
    const searchValue = searchInput ? searchInput.value.toLowerCase() : '';
    
    const tables = document.querySelectorAll('.assets-table tbody tr');
    
    tables.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 4) {
            const department = cells[2].textContent.toLowerCase();
            const status = cells[3].textContent.toLowerCase();
            const allText = row.textContent.toLowerCase();
            
            const matchesDepartment = !departmentValue || department.includes(departmentValue);
            const matchesStatus = !statusValue || status.includes(statusValue);
            const matchesSearch = !searchValue || allText.includes(searchValue);
            
            if (matchesDepartment && matchesStatus && matchesSearch) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

// Asset Management Functions
function handleViewAsset(button) {
    const row = button.closest('tr');
    const serialNumber = row.cells[0].textContent;
    const assetName = row.cells[1].textContent;
    
    showModal('Asset Details', `
        <div class="asset-details">
            <h4>${assetName}</h4>
            <p><strong>Serial Number:</strong> ${serialNumber}</p>
            <p><strong>Department:</strong> ${row.cells[2].textContent}</p>
            <p><strong>Status:</strong> ${row.cells[3].textContent}</p>
            <p><strong>Last Updated:</strong> ${new Date().toLocaleDateString()}</p>
        </div>
    `);
}

function handleEditAsset(button) {
    const row = button.closest('tr');
    const serialNumber = row.cells[0].textContent;
    const assetName = row.cells[1].textContent;
    
    showModal('Edit Asset', `
        <form class="edit-form">
            <div class="form-group">
                <label>Asset Name:</label>
                <input type="text" value="${assetName}" class="form-control">
            </div>
            <div class="form-group">
                <label>Serial Number:</label>
                <input type="text" value="${serialNumber}" class="form-control" readonly>
            </div>
            <div class="form-group">
                <label>Department:</label>
                <select class="form-control">
                    <option>School of Technology</option>
                    <option>School of Education</option>
                    <option>School of Business</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-primary" onclick="saveAsset()">Save Changes</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
            </div>
        </form>
    `);
}

function handleDeleteAsset(button) {
    const row = button.closest('tr');
    const assetName = row.cells[1].textContent;
    
    if (confirm(`Are you sure you want to delete ${assetName}? This action cannot be undone.`)) {
        row.remove();
        showNotification('Asset deleted successfully', 'success');
    }
}

// Borrow Request Functions
function handleApproveRequest(button) {
    const card = button.closest('.request-card');
    const statusBadge = card.querySelector('.request-status');
    
    statusBadge.textContent = 'Approved';
    statusBadge.className = 'request-status approved';
    
    button.style.display = 'none';
    button.nextElementSibling.style.display = 'none';
    
    showNotification('Request approved successfully', 'success');
}

function handleRejectRequest(button) {
    const card = button.closest('.request-card');
    
    if (confirm('Are you sure you want to reject this request?')) {
        card.remove();
        showNotification('Request rejected', 'warning');
    }
}

// Borrowed Asset Functions
function handleMarkReturned(button) {
    const row = button.closest('tr');
    
    if (confirm('Mark this asset as returned?')) {
        row.remove();
        showNotification('Asset marked as returned', 'success');
    }
}

function handleSendReminder(button) {
    showNotification('Reminder sent to borrower', 'info');
}

// Maintenance Functions
function handleMarkComplete(button) {
    const card = button.closest('.maintenance-card');
    
    if (confirm('Mark maintenance as complete?')) {
        card.remove();
        showNotification('Maintenance marked as complete', 'success');
    }
}

// Report Functions
function handleGenerateReport(button) {
    const reportCard = button.closest('.report-card');
    const reportTitle = reportCard.querySelector('h4').textContent;
    
    showNotification(`Generating ${reportTitle}...`, 'info');
    
    // Simulate report generation
    setTimeout(() => {
        showNotification(`${reportTitle} generated successfully`, 'success');
    }, 2000);
}

// Utility Functions
function showModal(title, content) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('customModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'customModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title"></h3>
                    <span class="close" onclick="closeModal()">&times;</span>
                </div>
                <div class="modal-body"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    modal.querySelector('.modal-title').textContent = title;
    modal.querySelector('.modal-body').innerHTML = content;
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('customModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    // Create notification container if it doesn't exist
    let container = document.getElementById('notificationContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add to container
    container.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
    
    // Manual close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

function saveAsset() {
    showNotification('Asset updated successfully', 'success');
    closeModal();
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'index.html';
    }
}

// Add modal and notification styles dynamically
const styles = `
    .modal {
        display: none;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
    }
    
    .modal-content {
        background-color: white;
        margin: 5% auto;
        padding: 0;
        border-radius: 10px;
        width: 90%;
        max-width: 500px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .modal-title {
        margin: 0;
        color: #1a2a6c;
    }
    
    .close {
        font-size: 24px;
        cursor: pointer;
        color: #999;
    }
    
    .close:hover {
        color: #333;
    }
    
    .modal-body {
        padding: 20px;
    }
    
    .form-group {
        margin-bottom: 15px;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 600;
        color: #333;
    }
    
    .form-control {
        width: 100%;
        padding: 10px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
    }
    
    .form-control:focus {
        border-color: #1a2a6c;
        outline: none;
    }
    
    .form-actions {
        margin-top: 20px;
        display: flex;
        gap: 10px;
        justify-content: flex-end;
    }
    
    .btn-secondary {
        background: #6c757d;
        color: white;
    }
    
    .btn-secondary:hover {
        background: #5a6268;
    }
    
    .notification-container {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1001;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .notification {
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-width: 300px;
        animation: slideIn 0.3s ease;
    }
    
    .notification-success {
        background: #28a745;
    }
    
    .notification-warning {
        background: #ffc107;
        color: #212529;
    }
    
    .notification-info {
        background: #17a2b8;
    }
    
    .notification-error {
        background: #dc3545;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: inherit;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .asset-details h4 {
        color: #1a2a6c;
        margin-bottom: 15px;
    }
    
    .asset-details p {
        margin-bottom: 8px;
        font-size: 14px;
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);
