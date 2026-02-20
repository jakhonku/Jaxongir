const express = require('express');
const cors = require('cors');
const path = require('path');
const maqoms = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoints
app.get('/api/maqoms', (req, res) => {
    res.json(maqoms);
});

app.get('/api/maqoms/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const maqom = maqoms.find(m => m.id === id);
    if (maqom) {
        res.json(maqom);
    } else {
        res.status(404).json({ message: "Maqom not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
