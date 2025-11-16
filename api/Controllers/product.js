import { Products } from "../Models/Product.js";

//add product
export const addProduct = async (req, res) => {
  const { tittle, description, price, category, qty, imgSrc} = req.body;
  try {
    let product = await Products.create({
      tittle,
      description,
      price,
      category,
      qty,
      imgSrc,
    });
    res.json({ message: "Product added successfully", product });
  } catch (error) {
    res.json(error.message);
  }
};

//get products
export const getProducts = async (req, res) => {
  try {
    const products = await Products.find().sort({ createdAt: -1 });
    res.json({ message: "All products", products });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//find product by id
export const getProductsById = async(req,res)=>{
  const id = req.params.id;
  let product = await Products.findById(id)
  if(!product) return res.json({message:"Invaild Id"})
  res.json({message:"Specific Products", product})
}
//update product by id
export const updateProductById = async(req,res)=>{
  const id = req.params.id;
  let product = await Products.findByIdAndUpdate(id,req.body,{new:true})
  if(!product) return res.json({message:"Invalid id"})
  res.json({message:"Product  has been Updated",product})
}

//delete product by id
export const deleteProductById = async(req,res)=>{
  const id = req.params.id;
  const product = await Products.findByIdAndDelete(id)
  if(!product) return res.json({message:"Invalid Id"})
  res.json({message:"Item has been Deleted", product})

}