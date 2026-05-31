const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect('mongodb://localhost:27017/groceryDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Routes (Aa rite tamara API routes hovanu che)
app.use('/api/items', require('./routes/itemRoutes')); 

app.listen(5000, () => console.log('Server running on port 5000'));