import express from 'express';
import ProductController from '../controller/product.controller';
import AdminMiddleware from '../middleware/Admin.middleware';
import upload from '../middleware/multerMiddleware';
import verifyToken from '../middleware/user.middleware';
const router = express.Router();

router.route("/post-product").post(verifyToken, AdminMiddleware, upload.array("productImages", 4), ProductController.addProduct)
router.route("/update-product/:id").put(verifyToken, AdminMiddleware, upload.none(), ProductController.updateOneProduct)
router.route("/delete-product/:id").delete(verifyToken, AdminMiddleware, ProductController.deleteOneProduct)    
router.route("/filter-product").get(ProductController.applyFilter)

export default router;
