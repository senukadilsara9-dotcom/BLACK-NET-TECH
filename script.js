async function sendReport() {
    const data = {
        name: document.getElementById('name').value,
        number: document.getElementById('number').value,
        reason: document.getElementById('reason').value
    };
    if(!data.name || !data.number || !data.reason) return alert("Okoma fill karanna!");
    document.getElementById('msg').innerText = "Sending... ⏳";
    const res = await fetch('/api/report', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });
    const result = await res.json();
    document.getElementById('msg').innerText = result.success ? "Report Sent ✅" : "Error ❌ " + result.error;
}