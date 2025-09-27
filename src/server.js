const express = require("express");
const initDb = require("./database/db");
const Product = require("./models/productModel");
const User = require("./models/userModel");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const cors = require("cors");
const app = express();
app.use(express.json());

async function start() {
  const db = await initDb();
  Product.initDb(db);
  User.initDb(db);

  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );

  app.use("/products", productRoutes);
  app.use("/users", userRoutes);

  app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
}

start();
