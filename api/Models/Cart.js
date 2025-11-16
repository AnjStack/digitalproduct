import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Products",  // ✅ Yeh Product model se link karega
    required: true,
  },
  tittle: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,

  },
  qty: {
    type: Number,
    required: true,
  },
  imgSrc: {
    type: String,
    required: true,
  },
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
 
  items: [cartItemSchema]  

});


export const Cart = mongoose.model("Cart", cartSchema);
