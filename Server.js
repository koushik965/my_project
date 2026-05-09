const mongoose = require('mongoose');
const express = require('express');
const app  = express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/mydatabase').then(()=>{
    console.log("Mongo Db is Connected successfully");
}).catch((err) =>{
    console.log(err);
})

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const User = mongoose.model('User', userSchema);

app.post('/users', async (req, res) =>{
    try {
        const user = await User.create(req.body);
        res.status(201).send(user);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
})

app.get('/users', async (req, res) =>{
    try {
        const user = await User.find();
        res.send(user);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
})

app.put('/users/:id', async (req,res) =>{
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new : true}
    )
    res.send(updatedUser);
})

app.delete('/users/:id', async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).send({ error: 'User not found' });
        res.send('User Deleted Successfully');
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
})


app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})