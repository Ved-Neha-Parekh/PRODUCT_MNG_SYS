import Product from "../models/product.model.js";

export const getDashboard = async(req,res) => {
    try {
        const products = await Product.find();
        const totalProducts = await Product.countDocuments();

        res.render("pages/dashboard",{
            user:req.user,
            products,
            totalProducts,
        })
    } catch (error) {
        console.error(err);
        res.render('dashboard/index', {
            user: req.user,
            products: [],
            totalProducts: 0
        });
    }
}