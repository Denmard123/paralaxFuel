const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(bodyParser.json());
app.use(express.static('public')); 

// Memastikan file database ada saat server mulai
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ s1:{}, projects:[], s3:{} }));
}

// Route Utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint Ambil Data
app.get('/api/content', (req, res) => {
    fs.readFile(DB_FILE, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "Error membaca database" });
        res.json(JSON.parse(data || "{}"));
    });
});

// Endpoint Simpan Data
app.post('/api/content', (req, res) => {
    const newData = JSON.stringify(req.body, null, 2);
    fs.writeFile(DB_FILE, newData, (err) => {
        if (err) return res.status(500).json({ error: "Error menyimpan data" });
        res.json({ message: "Data berhasil disimpan!" });
    });
});

app.listen(PORT, () => {
    console.log(`lanidng page http://localhost:${PORT}`);
    console.log(`Admin panel http://localhost:${PORT}/admin.html`);
});