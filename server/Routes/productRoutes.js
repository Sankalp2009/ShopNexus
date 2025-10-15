import express from "express";
import * as ProductController from "../Controller/productController.js";
import Protected from "../Middleware/Protected.js";
//This Way is destructured, we can also do it.
// const {getAllTours,getToursById,createTours,updateTours,deleteTours} = require('../controllers/toursController');
const router = express.Router(); //MiddleWare router

router
  .route("/")
  .get(ProductController.getAllProduct)
  .post(ProductController.createProduct, Protected);
router
  .route("/:id")
  .get(ProductController.getProductById, Protected)
  .put(ProductController.updateProduct, Protected)
  .patch(ProductController.updateProduct, Protected)
  .delete(ProductController.deleteProduct, Protected);

export default router;
