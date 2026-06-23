console.log("SERVER FILE IS RUNNING");
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

//middlewares
app.use(cors());
app.use(express.json());

mongoose
.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('MongoDB connected');
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});

//routes
app.use('/tasks', require('./routes/tasks'));

//test route
app.get('/', (req,res) => {
    res.send('API is running');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});