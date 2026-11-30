const express = require('express');

const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Hotel Management System');
});

// Server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});