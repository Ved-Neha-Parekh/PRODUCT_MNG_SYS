import { Router } from "express";
import { deleteProduct, getAddProduct, getEditProduct, postAddProduct, postEditProduct } from "../controllers/product.controller.js";
import { ensureAuthenticated } from "../configs/auth.js";
import upload from "../configs/upload.js";

const productRoute = Router();

productRoute.get("/add",getAddProduct);
productRoute.post("/add",ensureAuthenticated,upload,postAddProduct);

productRoute.get("/delete/:id",ensureAuthenticated,deleteProduct);

productRoute.get("/edit/:id",ensureAuthenticated,getEditProduct);
productRoute.post("/edit/:id",ensureAuthenticated,postEditProduct);
export default productRoute;