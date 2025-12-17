require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Koneksi ke MongoDB Atlas Berhasil!"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("API berjalan!");
});

// =============================
// 🔥 TAMBAHKAN ROUTES DI SINI
// =============================
app.use("/api/v1/products", require("./routes/productRoutes"));
app.use("/api/v1/auth", require("./routes/authRoutes"));
// =============================

app.listen(process.env.PORT, () => {
    console.log(`Server berjalan di http://localhost:${process.env.PORT}`);
});
