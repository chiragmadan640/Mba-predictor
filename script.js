document.getElementById("predictForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let score = document.getElementById("score").value;

    let result = "";

    if (score >= 90) {
        result = "IIM Ahmedabad, IIM Bangalore";
    } else if (score >= 75) {
        result = "IMT Ghaziabad, XIMB";
    } else {
        result = "Tier 2 Colleges";
    }

    document.getElementById("result").innerHTML = "Recommended Colleges: " + result;

    // 🔥 Send data to backend
    await fetch("http://localhost:3000/save-lead", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, score })
    });
});