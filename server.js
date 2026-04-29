const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config()

const app = express();

app.use(cors( {
  origin: "*"
}));
app.use(express.json());
app.use(bodyParser.json());


// Routes
//app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoute"));
app.use("/api/cart", require("./routes/cartRoute"));
app.use("/api/orders", require("./routes/orderRoute"));
app.use("/api/wishlist", require("./routes/wishlistRoute"));



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});