import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRouter from './Routes/user.js';
import productRouter from './Routes/product.js'
import cartRouter from './Routes/cart.js'
import addressRouter from './Routes/address.js'
import cors from 'cors'
// import bodyParser from 'body-parser';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Auth", "Authorization"]
}));


// Test route
app.get('/', (req, res) => {
  res.json({ message: "this is a home route" });
});

// User routes
app.use('/api/user', userRouter);
//product routes
app.use('/api/product',productRouter)
//cart routes
app.use('/api/cart',cartRouter)
//address routes
app.use('/api/address',addressRouter)

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  dbName: "ecommerce_project"
})
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch((err) => console.error("❌ MongoDB Error:", err));

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server is running on port ${process.env.PORT}`);
});
