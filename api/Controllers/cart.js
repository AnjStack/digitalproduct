import { Cart } from "../Models/Cart.js";

//add to cart
export const addToCart = async (req, res) => {
  const { productId, tittle, price, imgSrc, qty } = req.body;

  const userId = req.user;

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }
  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() == productId
  );
  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
    cart.items[itemIndex].price += price * qty;
  } else {
    cart.items.push({ productId, tittle, price, imgSrc, qty });
  }

  await cart.save();
  res.json({ message: "Item added to cart", cart });
};
// get user cart
export const userCart = async(req,res)=>{
    const userId = req.user;

    let cart = await Cart.findOne({userId})
    if(!cart) return res.json({message:"Cart not Found"})

      res.json({message:"User cart",cart})
}
//remove product from cart
export const removeProductFromCart = async (req, res) => {
  const productId = req.params.productId;
  const userId = req.user;

  let cart = await Cart.findOne({ userId });

  if (!cart) return res.json({ message: "Cart not found" });

  cart.items = cart.items.filter(
    (item) => item.productId.toString() !== productId
  );

  await cart.save(); 

  res.json({ message: "Product removed from cart", cart });
};
//clear cart
export const clearCart = async(req,res)=>{
  const userId = req.user;
  const cart = await Cart.findOne({userId});
  if(!cart){
    cart = new Cart ({items:[]})
  }else{
    cart.items = [];
  }
   
  await cart.save()
  res.json({message:"cart cleared"})
  
};

//descrease product from cart
export const decreaseCart = async (req, res) => {

  const { productId,qty, price, tittle, imgSrc, category } = req.body;

  const userId = req.user;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [] }); 
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    // ✅ item already in cart, so decrease qty and price
    cart.items[itemIndex].qty -= qty;
    cart.items[itemIndex].price -= price * qty;

    // ✅ remove if qty becomes 0 or less
    if (cart.items[itemIndex].qty <= 0) {
      cart.items.splice(itemIndex, 1);
    }
  } else {
    // ✅ if item not found, add new
    cart.items.push({ productId, tittle, price, imgSrc, category, qty });
  }

  await cart.save();
  res.json({ message: "Item updated in cart", cart });
};
