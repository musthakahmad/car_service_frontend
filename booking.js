document.getElementById("bookingForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        car: document.getElementById("car").value,
        date: document.getElementById("date").value
    };

    try {
        const res = await fetch(`${API_BASE_URL}/book`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        
        const result = await res.json();
        
        if(res.ok && result.success) {
            showToast("Booking Confirmed Successfully!", "success");
            document.getElementById("bookingForm").reset();
        } else {
            showToast("Failed to schedule booking.", "error");
        }
    } catch (err) {
        showToast("Network error. Is the server running?", "error");
    }
});