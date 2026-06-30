const express = require('express');
const app = express();

// Running server
app.get('/', (req, res) => {
    res.send('server running');
});

const port = 3000;

// Add HTTP routes

app.use(express.json()); // Let express we're using JSON




// Defining port
app.listen(process.env.port || port);
console.log('Web service is lsitening at port ' + (process.env.port || port));