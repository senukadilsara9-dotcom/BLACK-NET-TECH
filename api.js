const express = require('express');
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');

const app = express();
app.use(express.json());

let sock = null;

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        browser: ["BLACK-NET-TECH", "Chrome", "1.0"]
    });
    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            console.log("Disconnected, Reconnecting...");
            startBot();
        }
        if (connection === 'open') {
            console.log("𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴 API CONNECTED ✅");
        }
    });
}
startBot();

// --- SITE EKA ---
app.get('/', (req, res) => {
res.send(`<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴 - REPORT</title>
<style>
body{background:#000;color:#fff;font-family:Arial;text-align:center;margin:0}
.box{background:#0a0a0a;padding:25px;width:90%;max-width:400px;margin:30px auto;border:2px solid red;border-radius:20px;box-shadow:0 0 20px red}
h1{font-size:20px;color:red}
.sub{color:#aaa;font-size:12px;letter-spacing:2px}
input,textarea{width:90%;padding:13px;margin:8px;background:#1a1a1a;color:#fff;border:1px solid #333;border-radius:10px;font-size:15px}
button{background:red;color:#fff;padding:14px 30px;border:none;border-radius:10px;font-weight:bold;width:95%;margin-top:10px;cursor:pointer;font-size:16px}
#msg{color:#0f0;margin-top:10px}
</style>
</head>
<body>
<div class="box">
<h1>𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴</h1>
<p class="sub">OFFICIAL REPORT SYSTEM</p>
<input id="name" placeholder="👤 Oya ge Name">
<input id="number" placeholder="📱 Report karana Number eka">
<textarea id="reason" placeholder="📝 Reason eka..."></textarea>
<button onclick="sendReport()">🚨 SEND REPORT</button>
<p id="msg"></p>
<p style="color:#666;font-size:12px">© 2026 BLACK NET TECH</p>
</div>
<script>
async function sendReport(){
 const data={name:document.getElementById('name').value, number:document.getElementById('number').value, reason:document.getElementById('reason').value};
 if(!data.name||!data.number||!data.reason) return alert("Okoma fill karanna!");
 document.getElementById('msg').innerText="Sending... ⏳";
 try{
  const res=await fetch('/api/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const r=await res.json();
  document.getElementById('msg').innerText=r.success?"Report Sent ✅":"Error ❌ "+(r.error||"");
 }catch(e){ document.getElementById('msg').innerText="Server Error ❌"; }
}
</script>
</body>
</html>`);
});

// --- REPORT API ---
app.post('/api/report', async (req, res) => {
    const { name, number, reason } = req.body;
    // METHANA OYA GE NUMBER EKA DANNA - 94 n patan ganna, @s.whatsapp.net ain karanna epa
    const adminNumber = "947XXXXXXXX@s.whatsapp.net";

    const msg = `🚨 *𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴 REPORT* 🚨\n\n*Name:* ${name}\n*Report Number:* ${number}\n*Reason:* ${reason}\n\n_Black Net Tech Report System_`;

    if (!sock) return res.json({ success: false, error: "Bot not connected yet" });
    try {
        await sock.sendMessage(adminNumber, { text: msg });
        console.log("Report Sent:", req.body);
        res.json({ success: true });
    } catch(e) {
        console.log("Report Error:", e.message);
        res.json({ success: false, error: e.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));
