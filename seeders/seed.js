require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const ApiKey = require('../models/ApiKey');
const User = require('../models/User');

async function seed(){
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany();
    await ApiKey.deleteMany();
    await User.deleteMany();

    await ApiKey.create([
        { key: "PRACTICUM_API_KEY_A_1234567890", status: true },
        { key: "PRACTICUM_API_KEY_B_0987654321", status: true }
    ]);

    await User.create([
        { username: "admin", password: "password123", role: "admin" },
        { username: "userbiasa", password: "userpass", role: "user" }
    ]);

    console.log("Seeder berhasil!");
    process.exit();
}

seed();
