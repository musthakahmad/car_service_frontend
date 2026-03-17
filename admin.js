if(localStorage.getItem("admin") !== "true"){
    window.location = "admin-login.html";
}

function logout() {
    localStorage.removeItem("admin");
    window.location = "admin-login.html";
}

async function loadBookings(){
    try {
        const res = await fetch(`${API_BASE_URL}/bookings`);
        const data = await res.json();
        const list = document.getElementById("list");
        
        list.innerHTML = "";
        
        if (data.length === 0) {
            list.innerHTML = `
                <li style="justify-content: center; color: var(--text-muted); padding: 40px;">
                    No bookings found.
                </li>
            `;
            return;
        }

        data.forEach(b => {
            const li = document.createElement("li");
            
            let actionButtons = "";
            let statusBadge = `<span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; background: rgba(255,255,255,0.1); color: var(--text-muted);">${b.status || 'pending'}</span>`;
            
            if (b.status === "pending" || !b.status) {
                actionButtons = `
                    <div style="margin-top: 10px; display: flex; gap: 10px;">
                        <button onclick="updateStatus('${b.id}', 'accepted')" style="padding: 8px 15px; border: none; border-radius: 5px; background: #22c55e; color: white; cursor: pointer; font-weight: 600;">Agree</button>
                        <button onclick="updateStatus('${b.id}', 'rejected')" style="padding: 8px 15px; border: none; border-radius: 5px; background: #f59e0b; color: white; cursor: pointer; font-weight: 600;">Reject</button>
                    </div>
                `;
            } else if (b.status === "accepted") {
                statusBadge = `<span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; background: rgba(34, 197, 94, 0.2); color: #22c55e;">Accepted</span>`;
            } else if (b.status === "rejected") {
                statusBadge = `<span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; background: rgba(245, 158, 11, 0.2); color: #f59e0b;">Rejected</span>`;
            }
            
            // Re-assign innerHTML with the dynamic content
            li.innerHTML = `
                <div style="flex: 1;">
                    <h3 style="color: var(--text-light); margin-bottom: 5px; font-size: 18px;">
                        ${b.name} ${statusBadge}
                    </h3>
                    <p style="color: var(--text-muted); font-size: 14px;">
                        <i class="fa-solid fa-car"></i> ${b.car}
                    </p>
                    ${actionButtons}
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
                    <div style="color: var(--primary); font-weight: 600;">
                        <i class="fa-solid fa-calendar-day"></i> ${b.date}
                    </div>
                    <button onclick="deleteBooking('${b.id}')" style="padding: 8px; border: none; border-radius: 5px; background: var(--primary); color: white; cursor: pointer;" title="Delete Booking">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
            list.appendChild(li);
        });
        
        showToast("Bookings Refreshed", "success");
    } catch(err) {
        showToast("Network Error: Could not load bookings", "error");
    }
}

async function updateStatus(id, status) {
    try {
        const res = await fetch(`${API_BASE_URL}/bookings/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });
        const data = await res.json();
        if(data.success) {
            showToast(data.message, "success");
            loadBookings();
        } else {
            showToast(data.message, "error");
        }
    } catch(err) {
        showToast("Error updating booking status", "error");
    }
}

async function deleteBooking(id) {
    if(!confirm("Are you sure you want to delete this booking?")) return;
    
    try {
        const res = await fetch(`${API_BASE_URL}/bookings/${id}`, {
            method: 'DELETE'
        });
        const data = await res.json();
        if(data.success) {
            showToast(data.message, "success");
            loadBookings();
        } else {
            showToast(data.message, "error");
        }
    } catch(err) {
        showToast("Error deleting booking", "error");
    }
}

// Load automatically on page load
window.onload = loadBookings;