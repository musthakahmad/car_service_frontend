function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const icon = type === 'success' 
        ? '<i class="fa-solid fa-check-circle" style="color: #4ade80;"></i>'
        : '<i class="fa-solid fa-circle-exclamation" style="color: var(--primary);"></i>';
        
    toast.innerHTML = icon + '<span>' + message + '</span>';
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
