import express from 'express';
import router from './routes/index.js';
const app = express();

// Running server


const port = 3000;

// Add HTTP routes

app.use(express.json()); // Let express we're using JSON


// Routes
app.use(router);

// Defining port
app.listen(process.env.PORT || port);
console.log(`Server running at http://localhost:${process.env.PORT || port}`);