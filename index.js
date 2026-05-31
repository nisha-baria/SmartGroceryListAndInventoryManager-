const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const GroceryItem = require('./models/GroceryItem');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb+srv://nisha:nisha123@cluster0.9yiiihg.mongodb.net/?appName=Cluster0');

app.get('/api/grocery', async (req, res) => {
    const items = await GroceryItem.find();
    res.json(items);
});

app.post('/api/grocery', async (req, res) => {
    const newItem = new GroceryItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
});

app.put('/api/grocery/:id', async (req, res) => {
    const updatedItem = await GroceryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedItem);
});

app.delete('/api/grocery/:id', async (req, res) => {
    await GroceryItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log('Server running on port 5000'));