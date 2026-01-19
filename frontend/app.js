const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/submit', async (req, res) => {
    try {
        // 'backend' matches the service name in docker-compose.yml
        const response = await axios.post('http://backend:5000/process', req.body);
        res.send(`Backend Response: ${JSON.stringify(response.data)}`);
    } catch (error) {
        res.status(500).send('Error connecting to backend');
    }
});

app.listen(3000, () => console.log('Frontend running on port 3000'));