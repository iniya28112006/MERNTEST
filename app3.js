//SECTION D: 
//Bonus 1: Rate Limiting (5 Marks)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: (req) => req.user ? 100 : 20
});

//Bonus 2: Image Upload with Multer (5 Marks)
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

app.post("/products", upload.single("image"), (req, res) => {
  res.json({ imagePath: req.file.path });
});