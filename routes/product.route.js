const express = require("express");
const Product = require("../models/product.model");
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

//Get All Products
router.get("/", getProducts);
//Get a Product by it's id
router.get("/:id", getProduct);
//Create a Product
router.post("/", createProduct);
//Update a product by it's id
router.put("/:id", updateProduct);
//Delete a product by it's id
router.delete("/:id", deleteProduct);

module.exports = router;
