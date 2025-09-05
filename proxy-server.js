const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());

app.get('/maps/api/place/autocomplete/json', async (req, res) => {
  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?${new URLSearchParams(req.query)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/maps/api/place/details/json', async (req, res) => {
  const url = `https://maps.googleapis.com/maps/api/place/details/json?${new URLSearchParams(req.query)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Proxy server listening at http://localhost:${port}`);
});
