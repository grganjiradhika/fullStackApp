const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const productRoutes = require("./routes/productRoutes");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
        console.log("Database:", process.env.MONGO_DB_NAME);
    } catch (error) {
        console.error("Database connection error:", error.message);
        process.exit(1);
    }
}
connectDB();
app.use("/api/products", productRoutes);

app.get('/api/test', (req, res) => {
    //console.log("heloo from backend");
    res.json({
        message: "hello from backend"
    });
});



app.listen(PORT, () => {
    console.log(`Server is running on the port ${PORT}`);
});
