const express = require('express');
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
const qrcode = require('qrcode-terminal');

const app = express();
app.use(express.json());
app.use(express.static('public'));

let sock;
async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        browser: ["BLACK-NET-TECH", "Chrome", "1.0"]
    });
    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('connection.update', (update) => {
        const { qr, connection } = update;
        if (qr) qrcode.generate(qr, { small: true });
        if (connection === 'open') console.log("𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴 API CONNECTED ✅");
    });
}
startBot();

// REPORT API
app.post('/api/report', async (req, res) => {
    const { name, number, reason } = req.body;
    const adminNumber = "947XXXXXXXX@s.whatsapp.net"; // OYA GE NUMBER EKA

    const msg = `🚨 *𝐁ʟᴀ͟͠ᴋ 𝐍ᴇ͞ᴛ 𝐓ᴇ͜͡ᴄʜ⊒͎⃗🇦🇴 REPORT* 🚨\n\n*Name:* ${name}\n*Report Number:* ${number}\n*Reason:* ${reason}\n\n_Black Net Tech Report System_`;

    try {
        await sock.sendMessage(adminNumber, { text: msg });
        res.json({ success: true });
    } catch(e) { res.json({ success: false, error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));