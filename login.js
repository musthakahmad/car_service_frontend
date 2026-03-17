document.getElementById("loginForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const data = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    try {
        const res = await fetch(`${API_BASE_URL}/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if(result.success){
            localStorage.setItem("admin","true");
            showToast("Login Successful. Redirecting...", "success");
            setTimeout(() => {
                window.location = "admin.html";
            }, 1000);
        } else {
            showToast("Invalid Credentials. Access Denied.", "error");
        }
    } catch(err) {
        showToast("Network Error. Cannot connect to server.", "error");
    }
});