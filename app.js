//Question 1:
//Category Schema:
const mongoose = require("mongoose");

let categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

let categoryModel = mongoose.model("categories", categorySchema);
module.exports = categoryModel;

//CRUD APIs:
// POST /categories
app.post("/categories", async (req, res) => {
  const category = await categoryModel.create(req.body);
  res.status(201).json(category);
});

// GET /categories
app.get("/categories", async (req, res) => {
  const categories = await categoryModel.find();
  res.json(categories);
});

// GET /categories/:id
app.get("/categories/:id", async (req, res) => {
  const category = await categoryModel.findById(req.params.id);
  res.json(category);
});

// PUT /categories/:id
app.put("/categories/:id", async (req, res) => {
  const updated = await categoryModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE /categories/:id
app.delete("/categories/:id", async (req, res) => {
  await categoryModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
});

//Question 2: 
//Part A: 

app.post("/forgot-password", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const otp = Math.floor(100000 + Math.random() * 900000);
  user.otp = otp;
  await user.save();
  res.json({ message: "OTP sent successfully" });
});

//Part B: Reset Password (4 Marks)

app.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const user = await User.findOne({ email, otp });

  if (!user) return res.status(400).json({ message: "Invalid OTP" });

  user.password = await bcrypt.hash(newPassword, 10);
  user.otp = null;
  await user.save();

  res.json({ message: "Password reset successful" });
});

//Question 3: JWT Authentication Middleware (7 Marks)

const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token missing" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
};
app.delete("/deleteproduct", authenticateToken, deleteProduct);

//Question 4: Advanced API Features (10 Marks)
//Part A: Pagination (5 Marks)

app.get("/products", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const products = await Product.find().skip(skip).limit(limit);
  const totalProducts = await Product.countDocuments();

  res.json({
    products,
    currentPage: page,
    totalPages: Math.ceil(totalProducts / limit),
    totalProducts
  });
});

//Part B: Search & Filter (5 Marks)

app.get("/products/search", async (req, res) => {
  const { query, minPrice, maxPrice } = req.query;

  const filter = {
    title: { $regex: query, $options: "i" },
    price: { $gte: minPrice || 0, $lte: maxPrice || Infinity }
  };

  const products = await Product.find(filter);
  res.json(products);
});








